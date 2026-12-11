export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
  backend: "upstash-redis" | "memory";
}

export interface CachedAskEntry {
  text: string;
  trace: Record<string, unknown>;
}

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();
const memoryCache = new Map<string, { value: CachedAskEntry; expiresAt: number }>();

function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) return null;
  return { url, token };
}

async function upstashCommand<T = unknown>(
  args: (string | number)[]
): Promise<T | null> {
  const cfg = getUpstashConfig();
  if (!cfg) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1800);

  try {
    const res = await fetch(cfg.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify(args),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: T };
    return json.result ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local-client";
}

/**
 * Sliding/fixed-window rate limiter backed by Upstash Redis REST API
 * with automatic in-memory fallback when Redis env vars are not set.
 */
export async function checkRateLimit(
  namespace: string,
  identifier: string,
  limit: number,
  windowSec: number
): Promise<RateLimitResult> {
  const key = `rl:${namespace}:${identifier}`;
  const cfg = getUpstashConfig();

  if (cfg) {
    const count = await upstashCommand<number>(["INCR", key]);
    if (typeof count === "number") {
      if (count === 1) {
        await upstashCommand(["EXPIRE", key, windowSec]);
      }
      const ttl = await upstashCommand<number>(["TTL", key]);
      return {
        allowed: count <= limit,
        remaining: Math.max(0, limit - count),
        retryAfterSec: count <= limit ? 0 : Math.max(1, ttl ?? windowSec),
        backend: "upstash-redis",
      };
    }
  }

  const now = Date.now();
  const existing = memoryBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryBuckets.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfterSec: 0,
      backend: "memory",
    };
  }

  existing.count += 1;
  const allowed = existing.count <= limit;
  const retryAfterSec = allowed
    ? 0
    : Math.max(1, Math.ceil((existing.resetAt - now) / 1000));

  return {
    allowed,
    remaining: Math.max(0, limit - existing.count),
    retryAfterSec,
    backend: "memory",
  };
}

export function normalizeCacheKey(question: string): string {
  return `ask:v2:${question.trim().toLowerCase().replace(/\s+/g, " ")}`;
}

export async function getCachedAskResponse(
  question: string
): Promise<{ entry: CachedAskEntry; backend: "upstash-redis" | "memory" } | null> {
  const key = normalizeCacheKey(question);
  const cfg = getUpstashConfig();

  if (cfg) {
    const raw = await upstashCommand<string | null>(["GET", key]);
    if (raw) {
      try {
        return {
          entry: JSON.parse(raw) as CachedAskEntry,
          backend: "upstash-redis",
        };
      } catch {
        // ignore corrupt entry
      }
    }
  }

  const local = memoryCache.get(key);
  if (local && local.expiresAt > Date.now()) {
    return { entry: local.value, backend: "memory" };
  }
  if (local) memoryCache.delete(key);

  return null;
}

export async function setCachedAskResponse(
  question: string,
  entry: CachedAskEntry,
  ttlSec = 1800
): Promise<void> {
  const key = normalizeCacheKey(question);
  const cfg = getUpstashConfig();

  if (cfg) {
    await upstashCommand([
      "SET",
      key,
      JSON.stringify(entry),
      "EX",
      ttlSec,
    ]);
  }

  if (memoryCache.size > 150) {
    const firstKey = memoryCache.keys().next().value;
    if (firstKey) memoryCache.delete(firstKey);
  }
  memoryCache.set(key, {
    value: entry,
    expiresAt: Date.now() + ttlSec * 1000,
  });
}
