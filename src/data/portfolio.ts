export interface ProfileLinks {
  email: string;
  linkedin: string | null;
  github: string | null;
  resumePdf: string | null;
}

/**
 * Paste your exact LinkedIn, GitHub, and repository URLs here anytime.
 */
export const PROFILE_LINKS: ProfileLinks = {
  email: "taniyakamboj184@gmail.com",
  linkedin: "https://www.linkedin.com/in/dev-taniyakamboj/",
  github: "https://github.com/taniyakamboj15",
  resumePdf: "",
};

export const PROFILE = {
  name: "Taniya Kamboj",
  initials: "TK",
  location: "Chandigarh, India",
  timezone: "Asia/Kolkata",
  headlineTop: "FULL-STACK",
  headlineBottom: "AI ENGINEER",
  scriptAccent: "I build intelligent workflows & scalable systems.",
  rolePills: [
    { label: "Full-Stack Developer", dot: "#e54826" },
    { label: "React Flow Builder", dot: "#fb923c" },
    { label: "GenAI & Multi-Agent RAG", dot: "#34d399" },
    { label: "n8n & API Automation", dot: "#38bdf8" },
  ],
  summary:
    "Full Stack Developer with 10+ months of experience at 75way Technologies, building real-time React dashboards, a React Flow workflow builder (50+ node types), and REST APIs with Node.js/Express and FastAPI. Built n8n-based automations, Google Calendar/Drive integrations, and a RAG-based multi-agent AI platform.",
  metrics: [
    {
      value: "10+",
      unit: "MOS",
      label: "PRODUCTION EXPERIENCE",
      detail: "75way Technologies & PRASUNET",
    },
    {
      value: "50+",
      unit: "NODES",
      label: "REACT FLOW BUILDER",
      detail: "Visual workflow orchestration",
    },
    {
      value: "30%",
      unit: "FASTER",
      label: "REACT RENDER CUT",
      detail: "Memoization & state tuning",
    },
  ],
};

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  status: string;
  stack: string[];
  highlights: {
    metric?: string;
    text: string;
  }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "75way",
    role: "Associate Software Engineer",
    company: "75way Technologies Pvt Ltd",
    period: "Jan 2026 - Present",
    status: "Current Role",
    stack: [
      "React.js",
      "React Flow",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
      "n8n",
      "Google APIs",
    ],
    highlights: [
      {
        metric: "50+ Node Types",
        text: "Built a node-based workflow builder with React Flow supporting 50+ node types for visual workflow creation.",
      },
      {
        metric: "30% Less Re-renders",
        text: "Reduced unnecessary re-renders in React dashboards by 30% using React.memo, useMemo, and useCallback.",
      },
      {
        text: "Developed REST APIs in Node.js/Express and FastAPI powering real-time dashboard features and automation workflows.",
      },
      {
        text: "Designed n8n workflows and Google Calendar/Drive integrations to sync appointments and automate data exchange with the web app.",
      },
      {
        metric: "10% Faster Queries",
        text: "Optimized MongoDB/PostgreSQL queries and indexes, cutting query time by 10%; contributed to code reviews and CI/CD pipelines.",
      },
    ],
  },
  {
    id: "prasunet",
    role: "Full Stack Developer Intern",
    company: "PRASUNET Internship Program - Tech Bharat Global Impact",
    period: "Mar 2025 - Apr 2025",
    status: "Internship",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    highlights: [
      {
        metric: "5+ Modules",
        text: "Built an adaptive-learning LMS on the MERN stack with React interfaces and REST APIs for users, courses, and real-time progress tracking across 5+ subject modules.",
      },
    ],
  },
];

export interface HowIWorkStep {
  num: string;
  phase: string;
  title: string;
  subtitle: string;
  bullets: string[];
  tags: string[];
}

export const HOW_I_WORK: HowIWorkStep[] = [
  {
    num: "01",
    phase: "Frontend & UI Systems",
    title: "End-to-end pages, modular components, and 50+ node builders.",
    subtitle: "React · Next.js · TypeScript · React Flow · Tailwind CSS",
    bullets: [
      "Architect complete responsive pages, reusable component hierarchies, and smooth client/server routing across Next.js App Router and React.",
      "Built a production React Flow workflow studio with 50+ typed node schemas, live state sync, and fluid canvas interaction.",
      "Eliminate UI bottlenecks through memoization (React.memo, useMemo, useCallback), cutting unnecessary re-renders by 30%.",
    ],
    tags: ["Pages & Components", "React Flow", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    num: "02",
    phase: "Backend, DBs & Security",
    title: "Scalable APIs, tuned databases, and defense-in-depth security.",
    subtitle: "Node.js · Express · FastAPI · PostgreSQL · MongoDB · Redis",
    bullets: [
      "Design RESTful and real-time Socket.IO / WebSocket services across Node.js/Express and Python FastAPI for low-latency telemetry.",
      "Model MongoDB and PostgreSQL schemas with targeted composite indexes (-10% query time) paired with Redis caching and rate limiting.",
      "Enforce strict API security: JWT authentication, RBAC route guards, payload sanitization, and hardened HTTP security headers.",
    ],
    tags: ["FastAPI & Express", "MongoDB & Postgres", "Redis", "JWT & RBAC", "API Security"],
  },
  {
    num: "03",
    phase: "GenAI & Multi-Agent RAG",
    title: "Namespace-isolated agents with grounded tool execution.",
    subtitle: "LangChain · Pinecone · OpenAI & Claude · Embeddings",
    bullets: [
      "Engineer multi-agent RAG architectures (Support, Sales, HR, Ops) with per-agent Pinecone namespaces to prevent context bleed.",
      "Wire LangChain tool-calling agents and streaming SSE/NDJSON endpoints for live lookups, document summarization, and analytics.",
      "Ground model responses strictly on retrieved vector context with low-temperature inference and deterministic fallback paths.",
    ],
    tags: ["LangChain", "Pinecone RAG", "Multi-Agent Systems", "Tool Calling", "Streaming LLMs"],
  },
  {
    num: "04",
    phase: "Testing, Automation & Cloud",
    title: "Verified test coverage, workflows, and production CI/CD.",
    subtitle: "Jest · React Testing Library · Postman · Docker · AWS · n8n",
    bullets: [
      "Author unit and component tests with Jest and React Testing Library, and validate API contracts end-to-end using Postman & OpenAPI.",
      "Automate Google Calendar/Drive syncs, CRM lead escalation, and external webhooks with deterministic workflows.",
      "Containerize workloads in Docker and deploy reliably to AWS (EC2, Lambda, S3) through automated GitHub Actions CI/CD pipelines.",
    ],
    tags: ["Jest & RTL", "OpenAPI & Postman", "Docker & AWS", "n8n", "CI/CD"],
  },
];

export interface ProjectItem {
  id: string;
  num: string;
  fileName: string;
  title: string;
  category: string;
  tagline: string;
  accentColor: string;
  previewBadge: string;
  previewNodes: string[];
  stack: string[];
  githubUrl: string | null;
  liveUrl?: string | null;
  highlights: string[];
  architectureSnippet: string;
  architectureNotes: { label: string; value: string }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "novaops",
    num: "01",
    fileName: "novaops.rag.ts",
    title: "NovaOps AI Platform",
    category: "GenAI · Multi-Agent RAG",
    tagline:
      "Multi-agent automation platform with 4 specialized agents (Support, Sales, HR, Ops), Pinecone namespaces, and n8n CRM sync.",
    accentColor: "#e54826",
    previewBadge: "4 Autonomous Agents · Isolated RAG",
    previewNodes: [
      "LangChain Router",
      "Pinecone Namespaces",
      "Live Order Lookup",
      "n8n CRM Escalation",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangChain",
      "Pinecone",
      "RAG",
      "React",
      "n8n",
    ],
    githubUrl: "https://github.com/taniyakamboj15/novaops",
    highlights: [
      "Built a multi-agent automation platform with 4 specialized agents (Support, Sales, HR, Ops) using RAG, embeddings, and Pinecone vector search.",
      "Implemented tool-calling agents (LangChain) for live order lookup and task execution; used per-agent Pinecone namespaces to isolate department knowledge.",
      "Added a conversation analytics dashboard and an LLM-based document summarization module; integrated n8n workflows for lead escalation and CRM sync.",
    ],
    architectureNotes: [
      { label: "Agents", value: "Support · Sales · HR · Ops" },
      { label: "Vector Store", value: "Pinecone (per-agent namespaces)" },
      { label: "Orchestration", value: "LangChain Tool Calling + n8n" },
      { label: "API Layer", value: "FastAPI + React Analytics UI" },
    ],
    architectureSnippet: `// novaops.rag.ts — Multi-Agent Namespace & Tool Router
type AgentDomain = "support" | "sales" | "hr" | "ops";

export async function routeAgentQuery(domain: AgentDomain, query: string) {
  const namespace = \`novaops-\${domain}-kb\`;
  const context = await pineconeIndex.namespace(namespace).query({
    vector: await embedQuery(query),
    topK: 6,
    includeMetadata: true,
  });

  const agent = createLangChainToolAgent({
    tools: [liveOrderLookupTool, taskExecutionTool, docSummarizerTool],
    onEscalation: (lead) => triggerN8nWebhook("crm-lead-sync", lead),
  });

  return agent.invoke({ input: query, context });
}`,
  },
  {
    id: "devtinder",
    num: "02",
    fileName: "devtinder.api.ts",
    title: "DevTinder",
    category: "Full-Stack · Real-Time SaaS",
    tagline:
      "Developer matchmaking platform with JWT + RBAC security, Socket.IO real-time chat, Redis caching, AWS deployment, and Razorpay.",
    accentColor: "#f59e0b",
    previewBadge: "Real-Time Matchmaking · RBAC",
    previewNodes: [
      "JWT + RBAC Guard",
      "Redis Feed Cache",
      "Socket.IO Chat",
      "Razorpay + AWS",
    ],
    stack: [
      "MERN",
      "TypeScript",
      "Socket.IO",
      "Redis",
      "AWS",
      "Razorpay",
    ],
    githubUrl: "https://github.com/taniyakamboj15/devtinder",
    highlights: [
      "Built a developer matchmaking platform with JWT authentication, RBAC across API routes, and real-time chat using Socket.IO.",
      "Integrated Razorpay payments, deployed the backend on AWS, and improved API performance with Redis caching.",
    ],
    architectureNotes: [
      { label: "Auth & Access", value: "JWT + Role-Based Access Control" },
      { label: "Real-Time", value: "Socket.IO bidirectional rooms" },
      { label: "Performance", value: "Redis read-through API cache" },
      { label: "Infra & Billing", value: "AWS deployment + Razorpay" },
    ],
    architectureSnippet: `// devtinder.api.ts — Cached Feed + RBAC + Socket.IO Chat
export const getDeveloperFeed = [
  verifyJwt,
  requireRole(["developer", "pro_member"]),
  async (req: AuthRequest, res: Response) => {
    const cacheKey = \`feed:\${req.user.id}:p\${req.query.page ?? 1}\`;
    const cached = await redis.get(cacheKey);
    if (cached) return res.json(JSON.parse(cached));

    const matches = await queryUnseenDevelopers(req.user.id);
    await redis.set(cacheKey, JSON.stringify(matches), { EX: 120 });
    return res.json(matches);
  },
];`,
  },
  {
    id: "algoarena",
    num: "03",
    fileName: "algoarena.exec.ts",
    title: "AlgoArena",
    category: "Distributed Execution · Competitive Coding",
    tagline:
      "Competitive programming platform with AWS Lambda + Docker multi-language runner, live Redis/Socket.IO leaderboard, and graph recommendations.",
    accentColor: "#38bdf8",
    previewBadge: "Sandboxed Multi-Language Runner",
    previewNodes: [
      "AWS Lambda + Docker",
      "Redis Sorted Sets",
      "Socket.IO Ranks",
      "Graph Friends + Rate Limit",
    ],
    stack: [
      "MERN",
      "Redis",
      "Socket.IO",
      "Firebase",
      "AWS Lambda",
      "Docker",
    ],
    githubUrl: "https://github.com/taniyakamboj15/AlgoArena",
    highlights: [
      "Built a competitive programming platform with a real-time leaderboard using Redis and Socket.IO.",
      "Built a multi-language code execution engine using AWS Lambda and Docker.",
      "Implemented graph-based friend recommendations; added rate limiting (express-rate-limit) to protect auth endpoints.",
    ],
    architectureNotes: [
      { label: "Code Runner", value: "AWS Lambda + Docker containers" },
      { label: "Leaderboard", value: "Redis Sorted Sets + Socket.IO" },
      { label: "Social Graph", value: "Graph-based friend recommendations" },
      { label: "Security", value: "express-rate-limit + Firebase" },
    ],
    architectureSnippet: `// algoarena.exec.ts — Sandboxed Lambda Execution & Live Rank Sync
export async function submitSolution(payload: SubmissionPayload) {
  const verdict = await invokeLambdaContainer({
    functionName: \`algoarena-runner-\${payload.language}\`,
    sourceCode: payload.code,
    testCases: payload.problemId,
  });

  if (verdict.status === "ACCEPTED") {
    await redis.zAdd("contest:leaderboard", {
      score: verdict.totalPoints,
      value: payload.userId,
    });
    io.to(payload.contestId).emit("leaderboard:update");
  }
  return verdict;
}`,
  },
  {
    id: "workflow-builder",
    num: "04",
    fileName: "getvocal-workflow.tsx",
    title: "GetVocal.ai — Visual Workflow Builder (50+ Nodes)",
    category: "Client Production · GetVocal.ai (via 75way Technologies)",
    tagline:
      "Enterprise conversational AI workflow builder for GetVocal.ai — engineered 50+ React Flow node types, memoized React dashboards (-30% re-renders), FastAPI/Node APIs, and n8n + Google Workspace syncs.",
    accentColor: "#34d399",
    previewBadge: "Client Work · 50+ Nodes · GetVocal.ai",
    previewNodes: [
      "React Flow (50+ Nodes)",
      "30% Re-render Cut",
      "FastAPI + Express APIs",
      "n8n + Google API Sync",
    ],
    stack: [
      "React.js",
      "React Flow",
      "Node.js",
      "FastAPI",
      "n8n",
      "Google APIs",
      "PostgreSQL",
    ],
    githubUrl: null,
    liveUrl: "https://www.getvocal.ai/",
    highlights: [
      "Engineered the node-based visual workflow builder in React Flow supporting 50+ typed node schemas for designing structured AI agent flows on GetVocal.ai (client project at 75way Technologies).",
      "Cut unnecessary dashboard re-renders by 30% using React.memo, useMemo, and useCallback across complex canvas and telemetry views.",
      "Developed Node.js/Express and FastAPI REST APIs powering live platform features, n8n workflows, Google Calendar/Drive appointment syncs, and MongoDB/PostgreSQL query optimizations (-10% query time).",
    ],
    architectureNotes: [
      { label: "Client / Role", value: "GetVocal.ai · Software Engineer @ 75way" },
      { label: "Canvas Engine", value: "React Flow (50+ typed node types)" },
      { label: "Performance", value: "30% fewer re-renders · 10% faster DB" },
      { label: "Backend & Sync", value: "FastAPI + Express + n8n + Google APIs" },
    ],
    architectureSnippet: `// workflow-builder.tsx — Memoized 50+ Node Registry Pattern
const CustomWorkflowNode = React.memo(function CustomWorkflowNode({
  data,
}: NodeProps<WorkflowNodeData>) {
  const schema = useMemo(() => NODE_REGISTRY[data.kind], [data.kind]);
  const onFieldChange = useCallback(
    (key: string, value: unknown) => data.onUpdate(data.id, key, value),
    [data]
  );

  return <NodeShell schema={schema} value={data.config} onChange={onFieldChange} />;
});`,
  },
  {
    id: "adaptive-lms",
    num: "05",
    fileName: "adaptive-lms.mern.ts",
    title: "Adaptive-Learning LMS",
    category: "MERN Stack · PRASUNET Internship",
    tagline:
      "Adaptive-learning LMS with React interfaces, REST APIs for users and courses, and real-time progress tracking across 5+ subject modules.",
    accentColor: "#a78bfa",
    previewBadge: "5+ Subject Modules · MERN",
    previewNodes: [
      "React Learner UI",
      "Express REST APIs",
      "MongoDB Schemas",
      "Live Progress Sync",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    githubUrl: "https://github.com/taniyakamboj15/personalized-lms-frontend",
    highlights: [
      "Built an adaptive-learning LMS on the MERN stack with React interfaces and REST APIs for users, courses, and real-time progress tracking across 5+ subject modules.",
    ],
    architectureNotes: [
      { label: "Frontend", value: "React.js adaptive course UI" },
      { label: "API Layer", value: "Node.js + Express REST endpoints" },
      { label: "Coverage", value: "5+ subject modules with live progress" },
      { label: "Database", value: "MongoDB user & course models" },
    ],
    architectureSnippet: `// adaptive-lms.mern.ts — Module Progress Tracking Endpoint
export async function updateModuleProgress(req: Request, res: Response) {
  const { userId, moduleId, completedLessons, score } = req.body;
  const progress = await ProgressModel.findOneAndUpdate(
    { userId, moduleId },
    { $set: { completedLessons, score, updatedAt: new Date() } },
    { upsert: true, new: true }
  );
  return res.json({ status: "synced", progress });
}`,
  },
  {
    id: "hireping",
    num: "06",
    fileName: "hireping.alerts.ts",
    title: "HirePing — Smart Job & Interview Alerts",
    category: "Full-Stack · TypeScript & Security",
    tagline:
      "Secure job portal & real-time interview alert engine built with Express, MongoDB, Web Push (VAPID), HttpOnly JWT, and RBAC.",
    accentColor: "#ec4899",
    previewBadge: "Web Push (VAPID) · RBAC Auth",
    previewNodes: [
      "HttpOnly JWT Auth",
      "Admin / Recruiter / Seeker",
      "VAPID Web Push",
      "Helmet + Rate Limiter",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Web Push",
      "JWT & RBAC",
      "Helmet",
    ],
    githubUrl: "https://github.com/taniyakamboj15/hirePing-backend",
    highlights: [
      "Engineered a role-based job & interview alert API supporting ADMIN, JOB_RECRUITER, and JOB_SEEKER permissions across protected routes.",
      "Implemented XSS-hardened HttpOnly cookie JWT sessions, Helmet security headers, and express-rate-limit (100 req / 15m) brute-force protection.",
      "Wired real-time browser Web Push notifications using VAPID keys alongside Winston structured logging and a React TypeScript frontend.",
    ],
    architectureNotes: [
      { label: "Access Control", value: "RBAC (Admin · Recruiter · Seeker)" },
      { label: "Session Safety", value: "HttpOnly Cookies + Helmet + Rate Limit" },
      { label: "Notifications", value: "Web Push API with VAPID keys" },
      { label: "Stack", value: "Express + Mongoose + TypeScript + React" },
    ],
    architectureSnippet: `// hireping.alerts.ts — RBAC Route Guard & VAPID Push Dispatch
export const notifyCandidate = [
  requireHttpOnlyJwt,
  requireRole(["ADMIN", "JOB_RECRUITER"]),
  async (req: AuthRequest, res: Response) => {
    const sub = await PushSubscriptionModel.findOne({ userId: req.body.candidateId });
    if (sub) {
      await webpush.sendNotification(sub, JSON.stringify({
        title: "Interview Scheduled",
        body: req.body.slotSummary,
      }));
    }
    return res.json({ dispatched: true });
  },
];`,
  },
  {
    id: "carrental",
    num: "07",
    fileName: "carrental.fastapi.py",
    title: "CarRental — Async Fleet & Booking Engine",
    category: "Python Backend · FastAPI & Celery",
    tagline:
      "High-performance fleet & vehicle booking backend built with FastAPI, PostgreSQL (SQLModel + Alembic), Celery + Redis workers, and SlowAPI.",
    accentColor: "#eab308",
    previewBadge: "FastAPI · Celery + Redis",
    previewNodes: [
      "FastAPI + Pydantic",
      "PostgreSQL + SQLModel",
      "Celery + Redis Queue",
      "SlowAPI Rate Guard",
    ],
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLModel",
      "Alembic",
      "Celery",
      "Redis",
      "React",
    ],
    githubUrl: "https://github.com/taniyakamboj15/carRental-Backend",
    highlights: [
      "Built an async Python FastAPI backend managing vehicle fleet availability, conflict-free bookings, and role-secured admin controls.",
      "Modeled PostgreSQL schemas with SQLModel and Alembic database migrations, paired with HttpOnly cookie JWT sessions and bcrypt hashing.",
      "Offloaded confirmation emails and PDF generation to Celery background workers backed by Redis & Flower, guarded with SlowAPI rate limiting.",
    ],
    architectureNotes: [
      { label: "API Runtime", value: "FastAPI + Uvicorn + Pydantic v2" },
      { label: "Persistence", value: "PostgreSQL + SQLModel + Alembic" },
      { label: "Async Workers", value: "Celery + Redis + Flower monitor" },
      { label: "Frontend", value: "React + TypeScript + Redux Toolkit + Zustand" },
    ],
    architectureSnippet: `# carrental.fastapi.py — Async Booking + Celery Background Dispatch
@router.post("/bookings", status_code=201)
@limiter.limit("20/minute")
async def create_booking(payload: BookingCreate, session: SessionDep, user: CurrentUser):
    ensure_vehicle_available(session, payload.vehicle_id, payload.start_at, payload.end_at)
    booking = save_booking(session, user_id=user.id, payload=payload)
    send_booking_receipt_pdf.delay(str(booking.id))
    return {"booking_id": booking.id, "status": "confirmed"}`,
  },
  {
    id: "eventsphere",
    num: "08",
    fileName: "eventsphere.workers.ts",
    title: "EventSphere — Community & RSVP Engine",
    category: "Scalable Backend · BullMQ & OpenAPI",
    tagline:
      "Community event discovery & RSVP backend featuring BullMQ background queues, ClamAV malware scanning, Cloudinary media, and Swagger docs.",
    accentColor: "#2dd4bf",
    previewBadge: "BullMQ Workers · ClamAV",
    previewNodes: [
      "BullMQ Event Queues",
      "ClamAV Upload Scan",
      "Cloudinary Media",
      "Swagger / OpenAPI",
    ],
    stack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "BullMQ",
      "MongoDB",
      "Swagger",
      "Cloudinary",
    ],
    githubUrl: "https://github.com/taniyakamboj15/eventSpehere-backend",
    highlights: [
      "Architected a community event platform supporting private/public groups, RSVP capacity management, and recurring event schedules.",
      "Hardened user media uploads using ClamAV malware scanning (clamscan) before persisting assets to Cloudinary.",
      "Documented endpoints with Swagger / OpenAPI and offloaded asynchronous event notifications via BullMQ job queues.",
    ],
    architectureNotes: [
      { label: "Queues", value: "BullMQ async job processing" },
      { label: "Upload Safety", value: "ClamAV malware scan + Cloudinary" },
      { label: "API Docs", value: "Swagger UI / OpenAPI spec" },
      { label: "Database", value: "MongoDB + Mongoose strict TS" },
    ],
    architectureSnippet: `// eventsphere.workers.ts — ClamAV Media Scan + BullMQ Queue
export async function handleEventMediaUpload(filePath: string, eventId: string) {
  const { isInfected } = await clamscan.isInfected(filePath);
  if (isInfected) throw new BadRequestError("Malware detected in upload.");

  const asset = await cloudinary.uploader.upload(filePath, { folder: "eventsphere" });
  await rsvpQueue.add("notify-subscribers", { eventId, coverUrl: asset.secure_url });
  return asset.secure_url;
}`,
  },
  {
    id: "kanbanboard",
    num: "09",
    fileName: "kanbanboard.dnd.tsx",
    title: "KanbanBoard — Collaborative Task Studio",
    category: "Full-Stack · Interactive Drag & Drop",
    tagline:
      "Collaborative Trello-style workspace built with React, TypeScript, @dnd-kit drag-and-drop, Redux Toolkit, and Node.js/Express APIs.",
    accentColor: "#60a5fa",
    previewBadge: "Drag & Drop · Team RBAC",
    previewNodes: [
      "@dnd-kit Sortable",
      "Redux Toolkit Store",
      "Role Permissions",
      "React Hook Form",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "@dnd-kit",
      "Redux Toolkit",
      "Express.js",
      "MongoDB",
    ],
    githubUrl: "https://github.com/taniyakamboj15/kanbanboard-frontend",
    highlights: [
      "Built an interactive multi-column drag-and-drop board using @dnd-kit/core and @dnd-kit/sortable with optimistic UI state updates.",
      "Managed complex team boards, comments, and activity tracking in Redux Toolkit paired with React Hook Form validation.",
      "Integrated role-based permissions and strict TypeScript REST APIs backed by Node.js, Express, and MongoDB.",
    ],
    architectureNotes: [
      { label: "Drag Engine", value: "@dnd-kit/core + sortable columns" },
      { label: "State Layer", value: "Redux Toolkit + optimistic sync" },
      { label: "Collaboration", value: "Team boards, comments & activity feed" },
      { label: "Backend", value: "TypeScript Express API + MongoDB" },
    ],
    architectureSnippet: `// kanbanboard.dnd.tsx — Optimistic Column Reorder via @dnd-kit + Redux
export function handleDragEnd(event: DragEndEvent, dispatch: AppDispatch) {
  const { active, over } = event;
  if (!over || active.id === over.id) return;

  dispatch(moveTaskOptimistic({ taskId: String(active.id), targetId: String(over.id) }));
  dispatch(syncTaskPositionThunk({ taskId: String(active.id), overId: String(over.id) }));
}`,
  },
];

export interface SkillKey {
  name: string;
  iconId: string;
  glow: string;
}

export interface SkillCategoryCard {
  id: string;
  title: string;
  filterKey: string;
  items: SkillKey[];
}

export const SKILL_CATEGORIES: SkillCategoryCard[] = [
  {
    id: "frontend",
    title: "Frontend & Visual Builders",
    filterKey: "Frontend",
    items: [
      { name: "JavaScript", iconId: "js", glow: "rgba(250, 204, 21, 0.55)" },
      { name: "TypeScript", iconId: "ts", glow: "rgba(59, 130, 246, 0.55)" },
      { name: "React.js", iconId: "react", glow: "rgba(56, 189, 248, 0.55)" },
      { name: "Next.js", iconId: "nextjs", glow: "rgba(244, 239, 230, 0.45)" },
      { name: "React Flow", iconId: "reactflow", glow: "rgba(229, 72, 38, 0.6)" },
      { name: "Tailwind CSS", iconId: "tailwind", glow: "rgba(45, 212, 191, 0.55)" },
      { name: "HTML5", iconId: "html", glow: "rgba(249, 115, 22, 0.55)" },
      { name: "CSS3", iconId: "css", glow: "rgba(96, 165, 250, 0.55)" },
    ],
  },
  {
    id: "backend",
    title: "Backend & real-time",
    filterKey: "Backend & Real-Time",
    items: [
      { name: "Python", iconId: "python", glow: "rgba(250, 204, 21, 0.5)" },
      { name: "Node.js", iconId: "node", glow: "rgba(74, 222, 128, 0.55)" },
      { name: "Express.js", iconId: "express", glow: "rgba(244, 239, 230, 0.45)" },
      { name: "FastAPI", iconId: "fastapi", glow: "rgba(20, 184, 166, 0.55)" },
      { name: "Socket.IO", iconId: "socketio", glow: "rgba(244, 239, 230, 0.5)" },
      { name: "WebSockets", iconId: "ws", glow: "rgba(251, 146, 60, 0.55)" },
      { name: "REST APIs", iconId: "rest", glow: "rgba(229, 72, 38, 0.55)" },
      { name: "JWT & RBAC", iconId: "jwt", glow: "rgba(244, 114, 182, 0.55)" },
    ],
  },
  {
    id: "databases",
    title: "Database & caching",
    filterKey: "Database & Caching",
    items: [
      { name: "MongoDB", iconId: "mongodb", glow: "rgba(34, 197, 94, 0.55)" },
      { name: "PostgreSQL", iconId: "postgres", glow: "rgba(96, 165, 250, 0.55)" },
      { name: "Redis", iconId: "redis", glow: "rgba(239, 68, 68, 0.6)" },
    ],
  },
  {
    id: "devops",
    title: "DevOps & cloud",
    filterKey: "DevOps & Cloud",
    items: [
      { name: "AWS EC2 / S3 / Lambda", iconId: "aws", glow: "rgba(245, 158, 11, 0.6)" },
      { name: "Docker", iconId: "docker", glow: "rgba(56, 189, 248, 0.55)" },
      { name: "GitHub Actions", iconId: "actions", glow: "rgba(129, 140, 248, 0.55)" },
      { name: "Linux", iconId: "linux", glow: "rgba(250, 204, 21, 0.5)" },
      { name: "Firebase", iconId: "firebase", glow: "rgba(245, 158, 11, 0.6)" },
    ],
  },
  {
    id: "ai-tools",
    title: "GenAI, automation & testing",
    filterKey: "GenAI, Automation & Tools",
    items: [
      { name: "OpenAI & Claude", iconId: "openai", glow: "rgba(16, 185, 129, 0.55)" },
      { name: "LangChain", iconId: "langchain", glow: "rgba(52, 211, 153, 0.55)" },
      { name: "Pinecone & RAG", iconId: "pinecone", glow: "rgba(56, 189, 248, 0.55)" },
      { name: "Tool Calling & Agents", iconId: "agents", glow: "rgba(229, 72, 38, 0.6)" },
      { name: "n8n Workflows", iconId: "n8n", glow: "rgba(244, 63, 94, 0.6)" },
      { name: "Google APIs", iconId: "google", glow: "rgba(96, 165, 250, 0.55)" },
      { name: "Jest & RTL", iconId: "jest", glow: "rgba(239, 68, 68, 0.55)" },
      { name: "Git / GitHub", iconId: "git", glow: "rgba(249, 115, 22, 0.55)" },
      { name: "Postman", iconId: "postman", glow: "rgba(251, 146, 60, 0.6)" },
      { name: "Swagger / OpenAPI", iconId: "swagger", glow: "rgba(132, 204, 22, 0.55)" },
    ],
  },
];

export const SKILL_GROUPS = SKILL_CATEGORIES.map((c) => ({
  category: c.title,
  codeKey: c.id,
  items: c.items.map((i) => i.name),
}));

export interface PathNode {
  id: string;
  side: "left" | "right";
  period: string;
  badge: string;
  title: string;
  org: string;
  detail: string;
  metrics?: string[];
}

export const PATH_TIMELINE: PathNode[] = [
  {
    id: "75way-path",
    side: "left",
    period: "Jan 2026 - Present",
    badge: "Current Role",
    title: "Associate Software Engineer",
    org: "75way Technologies Pvt Ltd",
    detail:
      "Built a 50+ node React Flow workflow builder, cut React re-renders by 30%, engineered Node.js/Express & FastAPI REST APIs, n8n + Google Calendar/Drive syncs, and tuned MongoDB/PostgreSQL queries (-10% query time).",
    metrics: ["50+ Nodes", "30% Faster React", "10% Faster DB"],
  },
  {
    id: "mca-path",
    side: "right",
    period: "2024 - 2026",
    badge: "Postgraduate",
    title: "MCA — Master of Computer Applications",
    org: "Graphic Era Deemed to be University",
    detail:
      "Specializing in full-stack distributed systems, cloud architectures, and applied GenAI multi-agent engineering.",
    metrics: ["CGPA: 7.72 / 10"],
  },
  {
    id: "prasunet-path",
    side: "left",
    period: "Mar 2025 - Apr 2025",
    badge: "Internship",
    title: "Full Stack Developer Intern",
    org: "PRASUNET - Tech Bharat Global Impact",
    detail:
      "Built an adaptive-learning LMS on the MERN stack with React interfaces, REST APIs for users & courses, and real-time progress tracking across 5+ subject modules.",
    metrics: ["MERN Stack", "5+ Modules"],
  },
  {
    id: "bca-path",
    side: "right",
    period: "2021 - 2024",
    badge: "Undergraduate",
    title: "BCA - Bachelor of Computer Applications",
    org: "Graphic Era Deemed to be University",
    detail:
      "Built strong foundations in data structures, algorithms, relational databases, and modern web engineering.",
    metrics: ["CGPA: 8.55 / 10"],
  },
];

export const EDUCATION = [
  {
    degree: "MCA - Master of Computer Applications",
    institution: "Graphic Era Deemed to be University",
    period: "2024 - 2026",
    score: "CGPA: 7.72/10",
  },
  {
    degree: "BCA - Bachelor of Computer Applications",
    institution: "Graphic Era Deemed to be University",
    period: "2021 - 2024",
    score: "CGPA: 8.55/10",
  },
];
