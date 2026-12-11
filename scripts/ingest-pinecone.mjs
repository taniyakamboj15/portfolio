/**
 * One-command Pinecone vector ingestion script for Taniya's Portfolio RAG.
 * Reads .env.local, fetches ALL non-fork GitHub repos + READMEs for taniyakamboj15,
 * generates 1536-dim embeddings (Gemini or OpenAI), and upserts into Pinecone "portfolio-kb".
 *
 * Usage: npm run ingest:rag
 */
import fs from "node:fs";
import path from "node:path";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const CHUNKS = [
  {
    id: "exp-75way",
    namespace: "experience",
    title:
      "Associate Software Engineer — 75way Technologies Pvt Ltd (Jan 2026 – Present)",
    content:
      "Built a node-based workflow builder with React Flow supporting 50+ node types for visual workflow creation. Reduced unnecessary re-renders in React dashboards by 30% using React.memo, useMemo, and useCallback. Developed REST APIs in Node.js/Express and FastAPI powering real-time dashboard features and automation workflows. Designed n8n workflows and Google Calendar/Drive integrations to sync appointments and automate data exchange with the web app. Optimized MongoDB/PostgreSQL queries and indexes, cutting query time by 10%; contributed to code reviews and CI/CD pipelines.",
  },
  {
    id: "exp-prasunet",
    namespace: "experience",
    title: "Full Stack Developer Intern — PRASUNET (Mar 2025 – Apr 2025)",
    content:
      "Built an adaptive-learning LMS on the MERN stack with React interfaces and REST APIs for users, courses, and real-time progress tracking across 5+ subject modules.",
  },
  {
    id: "proj-novaops",
    namespace: "projects",
    title:
      "NovaOps AI Platform (Python, FastAPI, LangChain, Pinecone, RAG, React, n8n)",
    content:
      "Built a multi-agent automation platform with 4 specialized agents (Support, Sales, HR, Ops) using RAG, embeddings, and Pinecone vector search. Implemented tool-calling agents (LangChain) for live order lookup and task execution; used per-agent Pinecone namespaces to isolate department knowledge. Added a conversation analytics dashboard, LLM-based document summarization module, and n8n workflows for lead escalation and CRM sync.",
  },
  {
    id: "proj-devtinder",
    namespace: "projects",
    title: "DevTinder (MERN, TypeScript, Socket.IO, Redis, AWS, Razorpay)",
    content:
      "Built a developer matchmaking platform with JWT authentication, RBAC across API routes, and real-time chat using Socket.IO. Integrated Razorpay payments, deployed the backend on AWS, and improved API performance with Redis caching.",
  },
  {
    id: "proj-algoarena",
    namespace: "projects",
    title: "AlgoArena (MERN, Redis, Socket.IO, Firebase, AWS Lambda, Docker)",
    content:
      "Built a competitive programming platform with a real-time leaderboard using Redis and Socket.IO. Built a multi-language code execution engine using AWS Lambda and Docker. Implemented graph-based friend recommendations and added rate limiting (express-rate-limit) to protect auth endpoints.",
  },
  {
    id: "skills-matrix",
    namespace: "skills",
    title: "Technical Skills Matrix",
    content:
      "Languages: JavaScript, TypeScript, Python. Frontend: React.js, Next.js, React Flow, Tailwind CSS, HTML5, CSS3. Backend: Node.js, Express.js, FastAPI, REST APIs, WebSockets, Socket.IO, JWT, RBAC. Databases: MongoDB, PostgreSQL, Redis. Cloud & DevOps: AWS (EC2, Lambda, S3), Docker, GitHub Actions (CI/CD), Linux, Firebase. GenAI & LLM Engineering: OpenAI & Claude APIs, LangChain, RAG, Embeddings, Pinecone, Tool Calling, Multi-Agent Workflows. Automation: n8n, Google APIs, Third-Party API Integration. Testing & Tools: Jest, React Testing Library, Git, GitHub, Postman, Swagger/OpenAPI.",
  },
  {
    id: "edu-profile",
    namespace: "profile",
    title: "Education, Location & Links",
    content:
      "Taniya Kamboj is based in Chandigarh, India. Education: MCA at Graphic Era Deemed to be University (2024–2026, CGPA 7.72/10) and BCA at Graphic Era Deemed to be University (2021–2024, CGPA 8.55/10). Email: taniyakamboj184@gmail.com. GitHub: https://github.com/taniyakamboj15. LinkedIn: https://www.linkedin.com/in/dev-taniyakamboj/.",
  },
];

async function runInBatches(items, batchSize, fn) {
  const results = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchOut = await Promise.all(batch.map(fn));
    results.push(...batchOut);
  }
  return results;
}

const KNOWN_REPOS_FALLBACK = [
  { name: "AlgoArena", language: "JavaScript" },
  { name: "authSys-Backend", language: "TypeScript" },
  { name: "authSys-frontend", language: "TypeScript" },
  { name: "authSystem", language: "TypeScript" },
  { name: "backendCarRent", language: "Python" },
  { name: "blog-app", language: "TypeScript" },
  { name: "carRental-Backend", language: "Python" },
  { name: "carRental-frontend", language: "TypeScript" },
  { name: "clerk-backend", language: "TypeScript" },
  { name: "clerk-frontend", language: "TypeScript" },
  { name: "clonerepo", language: null },
  { name: "concert_frontend", language: "JavaScript" },
  { name: "concert_show", language: "JavaScript" },
  { name: "currency_converter", language: "JavaScript" },
  { name: "devDrop-backend", language: "TypeScript" },
  { name: "devDrop-frontend", language: "TypeScript" },
  { name: "devScribe-backend", language: "TypeScript" },
  { name: "devScribe-frontend", language: "TypeScript" },
  { name: "devtinder", language: "JavaScript" },
  { name: "devTinder-backend", language: "JavaScript" },
  { name: "eventSpehere-backend", language: "TypeScript" },
  { name: "eventSpehere-frontend", language: "TypeScript" },
  { name: "expense-backend", language: "TypeScript" },
  { name: "E_commerce", language: "JavaScript" },
  { name: "face_recoginition_based_attendance_system", language: "Python" },
  { name: "fastAPI-practise", language: "Python" },
  { name: "gitpractice", language: "HTML" },
  { name: "hirePing-backend", language: "TypeScript" },
  { name: "hirePing-frontend", language: "TypeScript" },
  { name: "hirPing-frontend", language: null },
  { name: "jobpilot-frontend", language: "TypeScript" },
  { name: "jobpilot_backend", language: "TypeScript" },
  { name: "kanban-frontends", language: "TypeScript" },
  { name: "kanbanBoard", language: "TypeScript" },
  { name: "kanbanboard-backend", language: "TypeScript" },
  { name: "kanbanboard-frontend", language: "TypeScript" },
  { name: "LostAndFound-backend", language: "TypeScript" },
  { name: "LostAndFound-frontend", language: "TypeScript" },
  { name: "movie-frontend", language: "TypeScript" },
  { name: "my_portfolio", language: "JavaScript" },
  { name: "netflix-gpt", language: "JavaScript" },
  { name: "novaops", language: "Python" },
  { name: "personalized-lms-backend", language: "JavaScript" },
  { name: "personalized-lms-frontend", language: "JavaScript" },
  { name: "practice", language: "HTML" },
  { name: "reactTask", language: "TypeScript" },
  { name: "SmartTask-Backend", language: "TypeScript" },
  { name: "SmartTask-frontend", language: "TypeScript" },
  { name: "softsell", language: "JavaScript" },
  { name: "swiggy-clone", language: "JavaScript" },
  { name: "taniyakamboj15", language: null },
  { name: "taskify_backend", language: "JavaScript" },
  { name: "taskify_frontend", language: "JavaScript" },
  { name: "Tic-Tac-Toe", language: "JavaScript" },
  { name: "TicTacToe", language: "JavaScript" },
  { name: "user-management", language: "JavaScript" },
];

async function fetchAllGitHubChunks() {
  const handle = "taniyakamboj15";
  const ghHeaders = {
    Accept: "application/vnd.github+json",
    "User-Agent": "taniya-portfolio-ingest",
  };
  if (process.env.GITHUB_TOKEN?.trim()) {
    ghHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    let repos = [];
    const res = await fetch(
      `https://api.github.com/users/${handle}/repos?sort=updated&per_page=100`,
      { headers: ghHeaders }
    );
    if (res.ok) {
      repos = (await res.json()).filter((r) => !r.fork);
    } else {
      console.warn(
        `GitHub API returned ${res.status}; using verified fallback repo list + raw CDN READMEs.`
      );
      repos = KNOWN_REPOS_FALLBACK.map((r) => ({
        name: r.name,
        language: r.language,
        html_url: `https://github.com/${handle}/${r.name}`,
        default_branch: "main",
        description: null,
        topics: [],
        updated_at: "",
      }));
    }

    const summaryChunk = {
      id: "github-profile-repos",
      namespace: "github",
      title: `GitHub Repositories (@${handle} — ${repos.length} public repos)`,
      content: `Taniya Kamboj maintains ${repos.length} public repositories on GitHub (https://github.com/${handle}) across TypeScript, Python, and JavaScript: ${repos
        .map((r) => `${r.name} (${r.language || "Code"})`)
        .join(", ")}.`,
    };

    const repoChunks = await runInBatches(repos, 8, async (repo) => {
      let readmeText = "";
      const branches = Array.from(
        new Set([repo.default_branch || "main", "main", "master"])
      );
      try {
        // Fetch raw README directly from CDN so we don't burn GitHub API quota
        let rmRes = null;
        for (const br of branches) {
          for (const fname of ["README.md", "readme.md"]) {
            const candidate = await fetch(
              `https://raw.githubusercontent.com/${handle}/${repo.name}/${br}/${fname}`
            );
            if (candidate.ok) {
              rmRes = candidate;
              break;
            }
          }
          if (rmRes) break;
        }
        if (rmRes && rmRes.ok) {
          const cleaned = (await rmRes.text())
            .replace(/[\u0000-\u001F\u007F]/g, " ")
            .replace(/[#*`>\[\]()]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
          const safe = Array.from(cleaned).slice(0, 750).join("");
          readmeText =
            typeof safe.toWellFormed === "function"
              ? safe.toWellFormed()
              : safe.replace(/[\uD800-\uDFFF]/g, "");
        }
      } catch {
        // README optional
      }

      const topics =
        Array.isArray(repo.topics) && repo.topics.length > 0
          ? `Topics: ${repo.topics.join(", ")}. `
          : "";

      return {
        id: `github-repo-${repo.name.toLowerCase().replace(/[^a-z0-9-_]/g, "-")}`,
        namespace: "github",
        title: `GitHub Repo: ${repo.name} (${repo.language || "Code"})`,
        content: `Repository URL: ${repo.html_url}. ${
          repo.updated_at ? `Updated: ${repo.updated_at.slice(0, 10)}. ` : ""
        }${topics}${
          repo.description ? `Description: ${repo.description}. ` : ""
        }${readmeText ? `README: ${readmeText}` : "Full-stack / coding project repository."}`,
      };
    });

    return [summaryChunk, ...repoChunks];
  } catch {
    return [];
  }
}

async function embed1536(text) {
  const openAiKey = process.env.OPENAI_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();

  if (openAiKey) {
    const res = await fetch("https://api.openai.com/v1/embeddings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openAiKey}`,
      },
      body: JSON.stringify({ model: "text-embedding-3-small", input: text }),
    });
    if (!res.ok) throw new Error(`OpenAI embedding failed: ${res.status}`);
    const json = await res.json();
    return json.data[0].embedding;
  }

  if (geminiKey) {
    const res = await fetch(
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
          taskType: "RETRIEVAL_DOCUMENT",
          outputDimensionality: 1536,
        }),
      }
    );
    if (!res.ok) {
      throw new Error(`Gemini embedding failed (${res.status}): ${await res.text()}`);
    }
    const json = await res.json();
    return json.embedding.values;
  }

  throw new Error(
    "Missing OPENAI_API_KEY or GEMINI_API_KEY in .env.local for embeddings."
  );
}

async function main() {
  const pineconeKey = process.env.PINECONE_API_KEY?.trim();
  const pineconeHost = process.env.PINECONE_INDEX_HOST?.trim();

  if (!pineconeKey || !pineconeHost) {
    throw new Error(
      "Set PINECONE_API_KEY and PINECONE_INDEX_HOST in .env.local first."
    );
  }

  const ghChunks = await fetchAllGitHubChunks();
  const allChunks = [...CHUNKS, ...ghChunks];

  console.log(
    `Embedding ${allChunks.length} chunks (${CHUNKS.length} resume + ${ghChunks.length} GitHub)...`
  );

  const vectors = await runInBatches(allChunks, 5, async (chunk) => {
    const values = await embed1536(`${chunk.title}\n${chunk.content}`);
    console.log(`  ✓ Embedded ${chunk.id}`);
    return {
      id: chunk.id,
      values,
      metadata: {
        namespace: chunk.namespace,
        title: chunk.title,
        content: chunk.content,
      },
    };
  });

  const host = pineconeHost.replace(/\/$/, "");
  const upsertRes = await fetch(`${host}/vectors/upsert`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Api-Key": pineconeKey,
    },
    body: JSON.stringify({
      vectors,
      namespace: "portfolio-kb",
    }),
  });

  if (upsertRes.ok) {
    const result = await upsertRes.json();
    console.log(
      `Success! Upserted ${result.upsertedCount ?? vectors.length} vectors into Pinecone namespace "portfolio-kb".`
    );
    return;
  }

  // Fallback for Pinecone 2026-07 Schema / Documents indexes (upsert in batches of 10)
  let totalUpserted = 0;
  for (let i = 0; i < vectors.length; i += 10) {
    const documents = vectors.slice(i, i + 10).map((v) => ({
      _id: v.id,
      embedding: v.values,
      namespace: v.metadata.namespace,
      title: v.metadata.title,
      content: v.metadata.content,
    }));

    const docRes = await fetch(
      `${host}/namespaces/portfolio-kb/documents/upsert`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Api-Key": pineconeKey,
          "X-Pinecone-Api-Version": "2026-07",
        },
        body: JSON.stringify({ documents }),
      }
    );

    if (!docRes.ok) {
      throw new Error(
        `Pinecone upsert failed (${docRes.status}): ${await docRes.text()}`
      );
    }
    totalUpserted += documents.length;
  }

  console.log(
    `Success! Upserted ${totalUpserted} documents (schema field "embedding") into Pinecone namespace "portfolio-kb".`
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
