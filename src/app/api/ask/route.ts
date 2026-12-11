import { PROFILE, PROFILE_LINKS } from "@/data/portfolio";
import {
  getFullResumeContextText,
  RetrievedChunk,
  retrievePortfolioContext,
} from "@/lib/portfolio-rag";
import {
  checkRateLimit,
  getCachedAskResponse,
  getClientIp,
  setCachedAskResponse,
} from "@/lib/redis-cache";
import { sanitizeInput } from "@/lib/sanitize";

export const runtime = "nodejs";

interface AskBody {
  question?: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  updatedAt: string;
}

export interface UiActionPayload {
  type: "open_project" | "open_resume" | "scroll_to" | "open_lead_form";
  target?: string;
  label: string;
}

export interface AgentTraceMeta {
  retrievalBackend: "pinecone" | "local-rag";
  chunks: { id: string; title: string; score: number }[];
  toolsExecuted: { name: string; status: string; detail: string }[];
  generator: "openai" | "gemini" | "claude" | "rag-synthesizer";
  cacheStatus: "hit" | "miss";
  cacheBackend: "upstash-redis" | "memory";
  rateLimitRemaining: number;
  latencyMs: number;
  uiActions: UiActionPayload[];
  repos?: GitHubRepoSummary[];
}

function encodeNdjson(obj: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`${JSON.stringify(obj)}\n`);
}

async function fetchLiveGitHubRepos(question: string): Promise<{
  repos: GitHubRepoSummary[];
  status: string;
}> {
  const handle =
    PROFILE_LINKS.github?.split("/").filter(Boolean).pop() || "taniyakamboj15";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(
      `https://api.github.com/users/${handle}/repos?sort=updated&per_page=100`,
      {
        signal: controller.signal,
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "taniya-portfolio-agent",
        },
        next: { revalidate: 120 },
      }
    );

    if (!res.ok) {
      return { repos: [], status: `HTTP ${res.status}` };
    }

    const raw = (await res.json()) as {
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      html_url: string;
      updated_at: string;
      fork?: boolean;
    }[];

    const nonForks = raw.filter((r) => !r.fork);
    const qLower = question.toLowerCase();
    const flagship = [
      "novaops",
      "algoarena",
      "devtinder",
      "personalized-lms-frontend",
      "jobpilot_backend",
      "hireping-backend",
    ];

    const ranked = [...nonForks].sort((a, b) => {
      const aMatch = qLower.includes(a.name.toLowerCase())
        ? 2
        : flagship.includes(a.name.toLowerCase())
          ? 1
          : 0;
      const bMatch = qLower.includes(b.name.toLowerCase())
        ? 2
        : flagship.includes(b.name.toLowerCase())
          ? 1
          : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.updated_at.localeCompare(a.updated_at);
    });

    const repos = ranked.slice(0, 6).map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      url: r.html_url,
      updatedAt: r.updated_at.slice(0, 10),
    }));

    return { repos, status: `200 OK (${nonForks.length} public repos)` };
  } catch {
    return { repos: [], status: "offline/timeout fallback" };
  } finally {
    clearTimeout(timer);
  }
}

function detectUiActions(question: string): UiActionPayload[] {
  const q = question.toLowerCase();
  const actions: UiActionPayload[] = [];

  if (q.includes("novaops")) {
    actions.push({
      type: "open_project",
      target: "novaops",
      label: "Open NovaOps Case Study",
    });
  } else if (q.includes("devtinder")) {
    actions.push({
      type: "open_project",
      target: "devtinder",
      label: "Open DevTinder Case Study",
    });
  } else if (q.includes("algoarena")) {
    actions.push({
      type: "open_project",
      target: "algoarena",
      label: "Open AlgoArena Case Study",
    });
  } else if (q.includes("hireping")) {
    actions.push({
      type: "open_project",
      target: "hireping",
      label: "Open HirePing Case Study",
    });
  } else if (q.includes("carrental") || q.includes("car rental")) {
    actions.push({
      type: "open_project",
      target: "carrental",
      label: "Open CarRental Case Study",
    });
  } else if (q.includes("eventsphere") || q.includes("eventspehere")) {
    actions.push({
      type: "open_project",
      target: "eventsphere",
      label: "Open EventSphere Case Study",
    });
  } else if (
    q.includes("getvocal") ||
    q.includes("75way") ||
    q.includes("react flow") ||
    q.includes("workflow builder")
  ) {
    actions.push({
      type: "open_project",
      target: "workflow-builder",
      label: "Open GetVocal.ai Case Study",
    });
  } else if (q.includes("kanban")) {
    actions.push({
      type: "open_project",
      target: "kanbanboard",
      label: "Open KanbanBoard Case Study",
    });
  }

  if (q.includes("resume") || q.includes("cv")) {
    actions.push({ type: "open_resume", label: "Open 1-Page Resume" });
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("tool")
  ) {
    actions.push({
      type: "scroll_to",
      target: "stack",
      label: "Jump to Skills Keyboard",
    });
  }

  if (
    q.includes("hire") ||
    q.includes("interview") ||
    q.includes("schedule") ||
    q.includes("connect") ||
    q.includes("message") ||
    q.includes("inquiry") ||
    q.includes("contact")
  ) {
    actions.push({
      type: "open_lead_form",
      label: "Send Inquiry / Message",
    });
  }

  return actions;
}

function synthesizeAnswer(
  question: string,
  chunks: RetrievedChunk[],
  repos: GitHubRepoSummary[]
): string {
  const q = question.toLowerCase();
  const parts: string[] = [];

  if (repos.length > 0) {
    const repoLines = repos
      .map(
        (r) =>
          `- **${r.name}** (\`${r.language || "Code"}\`) — ${r.url}`
      )
      .join("\n");
    parts.push(`**Live GitHub Repositories (@taniyakamboj15)**\n${repoLines}`);
  } else if (q.includes("github") || q.includes("repo")) {
    parts.push(
      `**GitHub Profile:** ${PROFILE_LINKS.github} (featured repos: NovaOps, DevTinder, AlgoArena).`
    );
  }

  for (const chunk of chunks.slice(0, 2)) {
    if (chunk.score < 0.15 && parts.length > 0) continue;
    const bullets = chunk.content
      .split(/(?<=\.)\s+/)
      .filter(Boolean)
      .slice(0, 4)
      .map((s) => `- ${s.trim()}`)
      .join("\n");
    parts.push(`**${chunk.title}**\n${bullets}`);
  }

  if (
    q.includes("hire") ||
    q.includes("interview") ||
    q.includes("schedule") ||
    q.includes("connect") ||
    q.includes("contact")
  ) {
    parts.push(
      `- Use the **Direct Inquiry / Message** card below or email **${PROFILE_LINKS.email}**.`
    );
  }

  if (parts.length === 0) {
    return `**${PROFILE.name} — Full-Stack & AI Engineer (${PROFILE.location})**\n- ${PROFILE.summary}`;
  }

  return parts.join("\n\n");
}

const SYSTEM_PROMPT_RULES = `You are Taniya Kamboj's portfolio AI assistant.
Respond in clean, crisp markdown tailored for engineering recruiters:
1. Start with one short bold headline summary line.
2. Follow with 2-4 concise bullet points ("- ...") highlighting concrete architectures, metrics (50+ React Flow nodes, 30% fewer re-renders, 10% faster queries), and tools.
3. Include inline code formatting (\`FastAPI\`, \`LangChain\`, \`Pinecone\`, \`n8n\`) for technologies and clickable full URLs when citing GitHub repos.
4. Rely ONLY on the retrieved context and tool outputs below. Never invent facts or mention a phone number.`;

export async function POST(req: Request) {
  const startTime = Date.now();

  try {
    const body = (await req.json()) as AskBody;
    const rawQuestion = typeof body.question === "string" ? body.question.trim() : "";
    if (rawQuestion.length > 500) {
      return new Response(
        JSON.stringify({ error: "Question must be 500 characters or fewer." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    const question = sanitizeInput(rawQuestion, 500);
    if (!question) {
      return new Response(JSON.stringify({ error: "Question is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // 1. Redis / Memory Rate Limiting (15 requests / 60s per IP)
    const ip = getClientIp(req);
    const rl = await checkRateLimit("ask", ip, 15, 60);
    if (!rl.allowed) {
      return new Response(
        JSON.stringify({
          error: `Rate limit reached (${rl.backend}). Please wait ${rl.retryAfterSec}s before asking again.`,
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "application/json",
            "Retry-After": String(rl.retryAfterSec),
          },
        }
      );
    }

    const qLower = question.toLowerCase();
    const isGitHubQuery =
      qLower.includes("github") ||
      qLower.includes("repo") ||
      qLower.includes("code") ||
      qLower.includes("commit") ||
      qLower.includes("open source");

    // 2. Check Response Cache (Redis / Memory)
    const cached = await getCachedAskResponse(question);
    if (cached && !isGitHubQuery) {
      const cachedTrace = {
        ...cached.entry.trace,
        cacheStatus: "hit",
        cacheBackend: cached.backend,
        rateLimitRemaining: rl.remaining,
        latencyMs: Date.now() - startTime,
      };

      const stream = new ReadableStream({
        async start(controller) {
          controller.enqueue(encodeNdjson({ type: "meta", trace: cachedTrace }));
          const tokens = cached.entry.text.split(/(\s+)/);
          for (let i = 0; i < tokens.length; i += 6) {
            controller.enqueue(
              encodeNdjson({
                type: "delta",
                text: tokens.slice(i, i + 6).join(""),
              })
            );
          }
          controller.enqueue(encodeNdjson({ type: "done" }));
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "application/x-ndjson; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          "X-RateLimit-Remaining": String(rl.remaining),
        },
      });
    }

    const toolsExecuted: AgentTraceMeta["toolsExecuted"] = [];

    // 3. RAG Retrieval (Pinecone or local fallback)
    const { chunks, backend } = await retrievePortfolioContext(question, 3);

    // 4. Conditional Tool Calling (Live GitHub API + UI Actions)
    let repos: GitHubRepoSummary[] = [];
    if (isGitHubQuery) {
      const gh = await fetchLiveGitHubRepos(question);
      repos = gh.repos;
      toolsExecuted.push({
        name: "fetch_github_repos",
        status: gh.status,
        detail: "api.github.com/users/taniyakamboj15/repos",
      });
    }

    const uiActions = detectUiActions(question);
    for (const act of uiActions) {
      toolsExecuted.push({
        name: `ui_${act.type}`,
        status: "ready",
        detail: act.target ?? act.label,
      });
    }

    const openAiKey = process.env.OPENAI_API_KEY?.trim();
    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
    const generator: AgentTraceMeta["generator"] = openAiKey
      ? "openai"
      : geminiKey
        ? "gemini"
        : anthropicKey
          ? "claude"
          : "rag-synthesizer";

    const traceMeta: AgentTraceMeta = {
      retrievalBackend: backend,
      chunks: chunks.map((c) => ({
        id: c.id,
        title: c.title,
        score: c.score,
      })),
      toolsExecuted,
      generator,
      cacheStatus: "miss",
      cacheBackend: rl.backend,
      rateLimitRemaining: rl.remaining,
      latencyMs: Date.now() - startTime,
      uiActions,
      repos,
    };

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue(encodeNdjson({ type: "meta", trace: traceMeta }));

        const contextBlock = [
          chunks.map((c) => `[${c.id} | ${c.title}]: ${c.content}`).join("\n"),
          repos.length > 0
            ? `Live GitHub Repos:\n${repos
                .map(
                  (r) =>
                    `- ${r.name} (${r.language ?? "N/A"}): ${r.url}${
                      r.description ? ` — ${r.description}` : ""
                    }`
                )
                .join("\n")}`
            : "",
          `Full Summary:\n${getFullResumeContextText()}`,
        ]
          .filter(Boolean)
          .join("\n\n");

        let fullText = "";

        // Real OpenAI token streaming when OPENAI_API_KEY is set
        if (openAiKey) {
          try {
            const llmRes = await fetch(
              "https://api.openai.com/v1/chat/completions",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${openAiKey}`,
                },
                body: JSON.stringify({
                  model: "gpt-4o-mini",
                  stream: true,
                  temperature: 0.25,
                  max_tokens: 460,
                  messages: [
                    {
                      role: "system",
                      content: `${SYSTEM_PROMPT_RULES}\n\n${contextBlock}`,
                    },
                    { role: "user", content: question },
                  ],
                }),
              }
            );

            if (llmRes.ok && llmRes.body) {
              const reader = llmRes.body.getReader();
              const decoder = new TextDecoder();
              let buffer = "";

              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? "";
                for (const line of lines) {
                  const trimmed = line.trim();
                  if (!trimmed.startsWith("data:")) continue;
                  const payload = trimmed.slice(5).trim();
                  if (payload === "[DONE]") continue;
                  try {
                    const parsed = JSON.parse(payload) as {
                      choices?: { delta?: { content?: string } }[];
                    };
                    const delta = parsed.choices?.[0]?.delta?.content;
                    if (delta) {
                      fullText += delta;
                      controller.enqueue(
                        encodeNdjson({ type: "delta", text: delta })
                      );
                    }
                  } catch {
                    // ignore partial sse JSON
                  }
                }
              }

              if (fullText.trim()) {
                await setCachedAskResponse(question, {
                  text: fullText,
                  trace: traceMeta as unknown as Record<string, unknown>,
                });
              }
              controller.enqueue(encodeNdjson({ type: "done" }));
              controller.close();
              return;
            }
          } catch {
            // Fall back cleanly
          }
        }

        // Real Gemini 2.5 Flash SSE streaming when GEMINI_API_KEY is set
        if (geminiKey) {
          try {
            const gemRes = await fetch(
              "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "x-goog-api-key": geminiKey,
                },
                body: JSON.stringify({
                  systemInstruction: {
                    parts: [
                      {
                        text: `${SYSTEM_PROMPT_RULES}\n\n${contextBlock}`,
                      },
                    ],
                  },
                  contents: [{ role: "user", parts: [{ text: question }] }],
                  generationConfig: {
                    temperature: 0.25,
                    maxOutputTokens: 460,
                  },
                }),
              }
            );

            if (gemRes.ok && gemRes.body) {
              const reader = gemRes.body.getReader();
              const decoder = new TextDecoder();
              let buffer = "";

              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? "";
                for (const line of lines) {
                  const trimmed = line.trim();
                  if (!trimmed.startsWith("data:")) continue;
                  const payload = trimmed.slice(5).trim();
                  try {
                    const parsed = JSON.parse(payload) as {
                      candidates?: {
                        content?: { parts?: { text?: string }[] };
                      }[];
                    };
                    const delta =
                      parsed.candidates?.[0]?.content?.parts?.[0]?.text;
                    if (delta) {
                      fullText += delta;
                      controller.enqueue(
                        encodeNdjson({ type: "delta", text: delta })
                      );
                    }
                  } catch {
                    // ignore partial sse JSON
                  }
                }
              }

              if (fullText.trim()) {
                await setCachedAskResponse(question, {
                  text: fullText,
                  trace: traceMeta as unknown as Record<string, unknown>,
                });
              }
              controller.enqueue(encodeNdjson({ type: "done" }));
              controller.close();
              return;
            }
          } catch {
            // Fall back cleanly
          }
        }

        // Real Claude fallback when ANTHROPIC_API_KEY is set
        if (anthropicKey) {
          try {
            const claudeRes = await fetch(
              "https://api.anthropic.com/v1/messages",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "x-api-key": anthropicKey,
                  "anthropic-version": "2023-06-01",
                },
                body: JSON.stringify({
                  model: "claude-3-5-haiku-latest",
                  max_tokens: 460,
                  system: `${SYSTEM_PROMPT_RULES}\n\n${contextBlock}`,
                  messages: [{ role: "user", content: question }],
                }),
              }
            );
            if (claudeRes.ok) {
              const json = (await claudeRes.json()) as {
                content?: { text?: string }[];
              };
              const text = json.content?.[0]?.text;
              if (text) {
                fullText = text;
                const words = text.split(/(\s+)/);
                for (let i = 0; i < words.length; i += 3) {
                  controller.enqueue(
                    encodeNdjson({
                      type: "delta",
                      text: words.slice(i, i + 3).join(""),
                    })
                  );
                  await new Promise((r) => setTimeout(r, 12));
                }
                await setCachedAskResponse(question, {
                  text: fullText,
                  trace: traceMeta as unknown as Record<string, unknown>,
                });
                controller.enqueue(encodeNdjson({ type: "done" }));
                controller.close();
                return;
              }
            }
          } catch {
            // Fall through
          }
        }

        // Local RAG Synthesizer
        const answer = synthesizeAnswer(question, chunks, repos);
        await setCachedAskResponse(question, {
          text: answer,
          trace: traceMeta as unknown as Record<string, unknown>,
        });
        const tokens = answer.split(/(\s+)/);
        for (let i = 0; i < tokens.length; i += 3) {
          controller.enqueue(
            encodeNdjson({
              type: "delta",
              text: tokens.slice(i, i + 3).join(""),
            })
          );
          await new Promise((r) => setTimeout(r, 12));
        }

        controller.enqueue(encodeNdjson({ type: "done" }));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-RateLimit-Remaining": String(rl.remaining),
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to process query." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
