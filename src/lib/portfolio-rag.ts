import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROFILE_LINKS,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export interface RagChunk {
  id: string;
  namespace: string;
  title: string;
  content: string;
  keywords: string[];
}

export interface RetrievedChunk {
  id: string;
  namespace: string;
  title: string;
  content: string;
  score: number;
}

export const PORTFOLIO_CHUNKS: RagChunk[] = [
  {
    id: "exp-75way",
    namespace: "experience",
    title:
      "Associate Software Engineer — 75way Technologies Pvt Ltd (Jan 2026 - Present) · Client: GetVocal.ai",
    content: [
      "Built responsive React.js/Next.js and Angular UI features in TypeScript with Tailwind CSS/SCSS, implementing Figma designs and integrating REST/GraphQL APIs with React Query for real-time dashboards.",
      "Engineered the visual workflow builder for client platform GetVocal.ai (https://www.getvocal.ai/) with React Flow supporting 50+ node types.",
      "Cut unnecessary re-renders by 30% (memoization) and improved load time with lazy loading, code splitting, and Webpack chunking; managed state with Redux and Zustand.",
      "Developed REST APIs in Python (FastAPI) and Node.js/Express powering real-time dashboards and automation workflows, plus n8n and Google Calendar/Drive API integrations.",
      "Wrote unit and integration tests (Jest, React Testing Library), reduced MongoDB/PostgreSQL query time by 10% through indexing, and contributed to CI/CD and Agile/Scrum.",
    ].join(" "),
    keywords: [
      "75way",
      "getvocal",
      "getvocal.ai",
      "angular",
      "scss",
      "figma",
      "redux",
      "zustand",
      "react query",
      "tanstack",
      "graphql",
      "webpack",
      "lazy loading",
      "code splitting",
      "agile",
      "scrum",
      "experience",
      "work",
      "job",
      "react flow",
      "50",
      "nodes",
      "workflow",
      "re-render",
      "memo",
      "30%",
      "fastapi",
      "express",
      "node",
      "n8n",
      "google",
      "calendar",
      "drive",
      "mongodb",
      "postgresql",
      "10%",
      "ci/cd",
    ],
  },
  {
    id: "exp-prasunet",
    namespace: "experience",
    title: "Full Stack Developer Intern — PRASUNET (Mar 2025 - Apr 2025)",
    content:
      "Built an adaptive-learning LMS on the MERN stack with React interfaces and REST APIs for users, courses, and real-time progress tracking across 5+ subject modules.",
    keywords: [
      "prasunet",
      "intern",
      "internship",
      "lms",
      "mern",
      "adaptive",
      "learning",
      "modules",
      "rest",
    ],
  },
  {
    id: "proj-novaops",
    namespace: "projects",
    title:
      "NovaOps AI Platform (Python, FastAPI, LangChain, Pinecone, RAG, React, n8n)",
    content:
      "Built a multi-agent automation platform with 4 specialized agents (Support, Sales, HR, Ops) using RAG, embeddings, and Pinecone vector search. Implemented tool-calling agents (LangChain) for live order lookup and task execution; used per-agent Pinecone namespaces to isolate department knowledge. Added a conversation analytics dashboard, LLM-based document summarization module, and n8n workflows for lead escalation and CRM sync.",
    keywords: [
      "novaops",
      "ai",
      "genai",
      "llm",
      "rag",
      "langchain",
      "pinecone",
      "vector",
      "embeddings",
      "multi-agent",
      "agent",
      "support",
      "sales",
      "hr",
      "ops",
      "tool calling",
      "namespace",
      "n8n",
      "crm",
      "fastapi",
      "python",
      "openai",
      "claude",
    ],
  },
  {
    id: "proj-devtinder",
    namespace: "projects",
    title: "DevTinder (MERN, TypeScript, Socket.IO, Redis, AWS, Razorpay)",
    content:
      "Built a developer matchmaking platform with JWT authentication, RBAC across API routes, and real-time chat using Socket.IO. Integrated Razorpay payments, deployed the backend on AWS, and improved API performance with Redis caching.",
    keywords: [
      "devtinder",
      "mern",
      "typescript",
      "socket.io",
      "websocket",
      "chat",
      "redis",
      "cache",
      "aws",
      "razorpay",
      "jwt",
      "rbac",
      "auth",
      "matchmaking",
    ],
  },
  {
    id: "proj-algoarena",
    namespace: "projects",
    title: "AlgoArena (MERN, Redis, Socket.IO, Firebase, AWS Lambda, Docker)",
    content:
      "Built a competitive programming platform with a real-time leaderboard using Redis and Socket.IO. Built a multi-language code execution engine using AWS Lambda and Docker. Implemented graph-based friend recommendations and added rate limiting (express-rate-limit) to protect auth endpoints.",
    keywords: [
      "algoarena",
      "competitive",
      "leaderboard",
      "redis",
      "socket.io",
      "firebase",
      "aws",
      "lambda",
      "docker",
      "code execution",
      "runner",
      "graph",
      "rate limit",
    ],
  },
  {
    id: "proj-hireping",
    namespace: "projects",
    title: "HirePing — Smart Job & Interview Alerts (TypeScript, Express, MongoDB, Web Push, RBAC)",
    content:
      "Built a role-based job portal & interview alert API (ADMIN, JOB_RECRUITER, JOB_SEEKER) with HttpOnly JWT cookies, Helmet, express-rate-limit, and VAPID Web Push notifications.",
    keywords: ["hireping", "job", "interview", "web push", "vapid", "rbac", "httponly", "helmet"],
  },
  {
    id: "proj-carrental",
    namespace: "projects",
    title: "CarRental — Async Fleet & Booking Engine (FastAPI, PostgreSQL, SQLModel, Celery, Redis)",
    content:
      "Built a FastAPI + PostgreSQL (SQLModel, Alembic) vehicle fleet booking backend with HttpOnly cookie auth, Celery + Redis async email/PDF workers, SlowAPI rate limiting, and React TypeScript frontend.",
    keywords: ["carrental", "car rental", "fastapi", "python", "sqlmodel", "alembic", "celery", "postgres", "slowapi"],
  },
  {
    id: "proj-eventsphere",
    namespace: "projects",
    title: "EventSphere — Community & RSVP Engine (TypeScript, Express, BullMQ, ClamAV, Swagger)",
    content:
      "Built a community event & RSVP backend using TypeScript, Express, MongoDB, BullMQ workers, ClamAV malware upload scanning, Cloudinary, and Swagger/OpenAPI documentation.",
    keywords: ["eventsphere", "eventspehere", "event", "rsvp", "bullmq", "clamav", "swagger", "cloudinary"],
  },
  {
    id: "proj-kanbanboard",
    namespace: "projects",
    title: "KanbanBoard — Collaborative Task Studio (React, TypeScript, @dnd-kit, Redux Toolkit, Express)",
    content:
      "Built a Trello-style collaborative Kanban board with @dnd-kit drag-and-drop, Redux Toolkit, React Hook Form, team role permissions, and Express + MongoDB APIs.",
    keywords: ["kanban", "kanbanboard", "dnd-kit", "drag", "redux", "trello", "task management"],
  },
  {
    id: "skills-matrix",
    namespace: "skills",
    title: "Technical Skills Matrix",
    content: SKILL_CATEGORIES.map(
      (c) => `${c.title}: ${c.items.map((i) => i.name).join(", ")}`
    ).join(" | "),
    keywords: [
      "skill",
      "skills",
      "stack",
      "tech",
      "tools",
      "languages",
      "javascript",
      "typescript",
      "python",
      "react",
      "next",
      "angular",
      "scss",
      "figma",
      "redux",
      "zustand",
      "graphql",
      "webpack",
      "tailwind",
      "node",
      "express",
      "fastapi",
      "mysql",
      "jest",
      "vitest",
      "supertest",
      "testing",
      "cors",
      "git",
      "github",
      "postman",
      "swagger",
      "docker",
      "linux",
      "firebase",
      "dsa",
      "system design",
      "microservices",
      "agile",
    ],
  },
  {
    id: "edu-profile",
    namespace: "profile",
    title: "Education, Location & Links",
    content: `Based in ${PROFILE.location}. ${EDUCATION.map(
      (e) => `${e.degree} at ${e.institution} (${e.period}, ${e.score})`
    ).join("; ")}. Email: ${PROFILE_LINKS.email}. GitHub: ${PROFILE_LINKS.github}. LinkedIn: ${PROFILE_LINKS.linkedin}.`,
    keywords: [
      "education",
      "mca",
      "bca",
      "graphic era",
      "university",
      "cgpa",
      "degree",
      "location",
      "chandigarh",
      "contact",
      "email",
      "github",
      "linkedin",
      "hire",
      "resume",
      "interview",
      "schedule",
    ],
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#/-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

/**
 * Generates a 1536-dimension embedding vector via OpenAI or Gemini (free tier).
 */
export async function generateEmbedding1536(
  text: string,
  taskType: "RETRIEVAL_QUERY" | "RETRIEVAL_DOCUMENT" = "RETRIEVAL_QUERY"
): Promise<number[] | null> {
  const openAiKey = process.env.OPENAI_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (openAiKey) {
    const embRes = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({
        model: "text-embedding-3-small",
        input: text,
      }),
    });

    if (embRes.ok) {
      const embJson = (await embRes.json()) as {
        data?: { embedding?: number[] }[];
      };
      if (embJson.data?.[0]?.embedding) {
        return embJson.data[0].embedding;
      }
    }
  }

  if (geminiKey) {
    const gemRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:embedContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiKey,
        },
        body: JSON.stringify({
          model: "models/gemini-embedding-001",
          content: { parts: [{ text }] },
          taskType,
          outputDimensionality: 1536,
        }),
      }
    );

    if (gemRes.ok) {
      const gemJson = (await gemRes.json()) as {
        embedding?: { values?: number[] };
      };
      if (gemJson.embedding?.values) {
        return gemJson.embedding.values;
      }
    }
  }

  return null;
}

/**
 * Queries Pinecone when PINECONE_API_KEY + PINECONE_INDEX_HOST + (OPENAI_API_KEY | GEMINI_API_KEY)
 * are configured; otherwise falls back to local scored chunk retrieval.
 */
export async function retrievePortfolioContext(
  query: string,
  topK = 3
): Promise<{ chunks: RetrievedChunk[]; backend: "pinecone" | "local-rag" }> {
  const pineconeKey = process.env.PINECONE_API_KEY?.trim();
  const pineconeHost = process.env.PINECONE_INDEX_HOST?.trim();

  if (pineconeKey && pineconeHost) {
    try {
      const vector = await generateEmbedding1536(query, "RETRIEVAL_QUERY");
      if (vector) {
        const host = pineconeHost.replace(/\/$/, "");
        const pcRes = await fetch(`${host}/query`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Api-Key": pineconeKey,
          },
          body: JSON.stringify({
            vector,
            topK,
            includeMetadata: true,
            namespace: "portfolio-kb",
          }),
        });

        if (pcRes.ok) {
          const pcJson = (await pcRes.json()) as {
            matches?: {
              id: string;
              score?: number;
              metadata?: {
                title?: string;
                content?: string;
                namespace?: string;
              };
            }[];
          };
          const matches = pcJson.matches ?? [];
          if (matches.length > 0) {
            return {
              backend: "pinecone",
              chunks: matches.map((m) => ({
                id: m.id,
                namespace: m.metadata?.namespace ?? "portfolio-kb",
                title: m.metadata?.title ?? m.id,
                content: m.metadata?.content ?? "",
                score: Number((m.score ?? 0.85).toFixed(2)),
              })),
            };
          }
        }

        // Fallback for Pinecone 2026-07 Schema / Documents indexes
        const docSearchRes = await fetch(
          `${host}/namespaces/portfolio-kb/documents/search`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Api-Key": pineconeKey,
              "X-Pinecone-Api-Version": "2026-07",
            },
            body: JSON.stringify({
              top_k: topK,
              score_by: [
                {
                  type: "dense_vector",
                  fields: ["embedding"],
                  values: vector,
                },
              ],
              include_fields: ["title", "content", "namespace"],
            }),
          }
        );

        if (docSearchRes.ok) {
          const docJson = (await docSearchRes.json()) as {
            matches?: {
              _id?: string;
              id?: string;
              _score?: number;
              score?: number;
              title?: string;
              content?: string;
              namespace?: string;
            }[];
          };
          const docMatches = docJson.matches ?? [];
          if (docMatches.length > 0) {
            return {
              backend: "pinecone",
              chunks: docMatches.map((m) => ({
                id: m._id ?? m.id ?? "chunk",
                namespace: m.namespace ?? "portfolio-kb",
                title: m.title ?? m._id ?? "chunk",
                content: m.content ?? "",
                score: Number((m._score ?? m.score ?? 0.85).toFixed(2)),
              })),
            };
          }
        }
      }
    } catch {
      // Fall through cleanly to local RAG
    }
  }

  const qLower = query.toLowerCase();
  const qTokens = tokenize(query);

  const scored = PORTFOLIO_CHUNKS.map((chunk) => {
    let score = 0;
    const bodyLower = `${chunk.title} ${chunk.content}`.toLowerCase();

    for (const kw of chunk.keywords) {
      if (qLower.includes(kw)) score += 3.2;
    }
    for (const tok of qTokens) {
      if (bodyLower.includes(tok)) score += 1.0;
    }

    const normalized = Math.min(0.98, Number((score / 12 + 0.18).toFixed(2)));
    return {
      id: chunk.id,
      namespace: chunk.namespace,
      title: chunk.title,
      content: chunk.content,
      score: score > 0 ? normalized : 0.12,
    };
  })
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return { chunks: scored, backend: "local-rag" };
}

export function getFullResumeContextText(): string {
  return [
    `Name: ${PROFILE.name} (${PROFILE.location})`,
    `Summary: ${PROFILE.summary}`,
    `Experience: ${EXPERIENCE.map(
      (e) =>
        `${e.role} at ${e.company} (${e.period}): ${e.highlights.map((h) => h.text).join(" ")}`
    ).join(" | ")}`,
    `Projects: ${PROJECTS.slice(0, 3)
      .map((p) => `${p.title} (${p.stack.join(", ")}): ${p.highlights.join(" ")}`)
      .join(" | ")}`,
    `Education: ${EDUCATION.map((ed) => `${ed.degree} — ${ed.institution} (${ed.period}, ${ed.score})`).join(" | ")}`,
    `Links: Email ${PROFILE_LINKS.email}, GitHub ${PROFILE_LINKS.github}, LinkedIn ${PROFILE_LINKS.linkedin}`,
  ].join("\n");
}
