export interface N8nLeadPayload {
  name: string;
  email: string;
  note: string;
  intent?: string;
  source: "portfolio-contact-form" | "portfolio-ai-agent";
}

export interface N8nForwardResult {
  delivered: boolean;
  message?: string;
}

/**
 * Forwards validated lead payloads to N8N_WEBHOOK_URL with an 8s timeout
 * and optional shared secret header so sleeping/offline hosts fall back cleanly.
 */
export async function forwardLeadToN8n(
  payload: N8nLeadPayload
): Promise<N8nForwardResult> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim();
  if (!webhookUrl) return { delivered: false };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    const secret = process.env.N8N_WEBHOOK_SECRET?.trim();
    if (secret) {
      headers["x-portfolio-secret"] = secret;
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!res.ok) return { delivered: false };

    try {
      const data = (await res.json()) as { ok?: boolean; message?: string };
      if (data.ok === false) return { delivered: false };
      return {
        delivered: true,
        message:
          data.message && !data.message.toLowerCase().includes("google sheets")
            ? data.message
            : "Message sent to Taniya! She'll get back to you soon.",
      };
    } catch {
      return {
        delivered: true,
        message: "Message sent to Taniya! She'll get back to you soon.",
      };
    }
  } catch {
    return { delivered: false };
  } finally {
    clearTimeout(timer);
  }
}
