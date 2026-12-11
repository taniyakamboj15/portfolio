# Taniya Kamboj — Full-Stack & AI Engineer Portfolio

> Editorial scroll-driven Next.js 15 portfolio powered by **GSAP ScrollTrigger**, **Lenis**, **Pinecone Vector RAG**, **Upstash Redis**, and a **Dockerized n8n + Google Sheets/Gmail** lead automation pipeline.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88ce02?style=flat-square)](https://gsap.com/)
[![Pinecone](https://img.shields.io/badge/RAG-Pinecone_Vector_DB-000000?style=flat-square)](https://www.pinecone.io/)
[![Upstash Redis](https://img.shields.io/badge/Cache_%26_RateLimit-Upstash_Redis-00e9a3?style=flat-square&logo=redis)](https://upstash.com/)
[![n8n](https://img.shields.io/badge/Automation-n8n_%2B_Docker-ea4b71?style=flat-square&logo=n8n)](https://n8n.io/)

**Links:** [GitHub](https://github.com/taniyakamboj15) · [LinkedIn](https://www.linkedin.com/in/dev-taniyakamboj/) · [Email](mailto:taniyakamboj184@gmail.com)

---

## Highlights & Engineering Features

### 1. Interactive Motion & Editorial UI
- **Scroll-Pinned Storytelling:** GSAP ScrollTrigger pinned panels (`HowIWorkPinned`, `ShippedCreamSection`, `PathTimelineSection`) synchronized with `Lenis` smooth scrolling (automatically disabled under `prefers-reduced-motion` and paused when modals/drawers open).
- **Interactive Canvases & Micro-interactions:** Neural network background canvas (`NeuralNetworkCanvas`), pixel matrix canvas (`PixelMatrixCanvas`), cursor-reactive spotlight (`MouseSpotlight`), magnetic CTAs (`MagneticButton`), custom cursor (`CustomCursor`), and an interactive **3D Keyboard Skills Grid** (`KeyboardSkillsSection`).
- **Case Studies & Printable Resume:** Deep-dive architecture modals (`ProjectCaseModal`) for **NovaOps AI Platform**, **DevTinder**, **AlgoArena**, and **Adaptive LMS**, plus a single-page print-ready resume preview (`ResumeModal`).

### 2. Streaming Agentic Ask AI Assistant (`/api/ask`)
- **Vector RAG + Keyword Fallback:** Queries **Pinecone** (`portfolio-kb` namespace, `1536`-dim embeddings) via `src/lib/portfolio-rag.ts`, automatically falling back to grounded in-memory resume/project retrieval if vector keys are absent.
- **One-Command GitHub + Resume Ingestion:** `npm run ingest:rag` (`scripts/ingest-pinecone.mjs`) indexes curated resume sections plus **all non-fork GitHub repositories & READMEs** from `@taniyakamboj15`.
- **Multi-Provider LLM Synthesis + NDJSON Streaming:** Supports Gemini / OpenAI / Anthropic Claude (plus a deterministic RAG synthesizer fallback) streaming `meta`, `delta`, and `done` NDJSON events with live latency, cache status, and backend telemetry in `AskAiDrawer`.
- **Conditional Tool Execution:** Detects GitHub queries to fetch live repository telemetry from `api.github.com` and triggers interactive UI actions (opening specific project case-study modals or lead capture).

### 3. Upstash Redis Caching & Rate Limiting (`src/lib/redis-cache.ts`)
- **Fixed-Window Rate Limiting:** Upstash Redis REST API (`INCR` + `EXPIRE` + `TTL`) enforces:
  - `/api/ask`: `15` requests per `60s` per IP.
  - `/api/contact` & `/api/ask/lead`: `6` requests per `600s` per IP.
- **Response Caching:** Caches Ask AI answers in Redis (`30`-minute TTL) with automatic in-memory fallback when Redis env vars are unconfigured.

### 4. Production n8n Automation + Multi-Tier Lead Fallback (`/api/contact`, `/api/ask/lead`)
- **Dockerized n8n Workflow (`n8n/portfolio-lead-workflow.json`):**
  1. **Portfolio Webhook** (`POST`, protected with `Header Auth` via `x-portfolio-secret`).
  2. **Validate & Sanitize Lead** (strips HTML brackets, enforces bounds, detects/preserves user intent such as *Hiring / Job Role*, *Interview Request*, *AI / Full-Stack Project*, *General Inquiry*).
  3. **Log Lead to Google Sheets** (appends `Name`, `Email`, `Message`, `Intent`, `Source`, `Timestamp`).
  4. **Notify Taniya via Gmail** (formatted alert email) → **Respond 200 OK**.
- **Zero-Drop Resilience (`src/lib/n8n-client.ts`):** Forwards leads to `N8N_WEBHOOK_URL` with an `8s` timeout; if the webhook host is offline or sleeping (e.g., free-tier cold start), Next.js seamlessly falls back to **Web3Forms** and finally `mailto:`.

### 5. SEO, GEO & Security Hardening
- **Crawl & Social Previews:** Built-in App Router routes for `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`), dynamic `32x32` PNG favicon (`src/app/icon.tsx`), dynamic `1200x630` Open Graph image (`src/app/opengraph-image.tsx`), canonical metadata, and `Person` JSON-LD structured data (`src/app/layout.tsx`).
- **HTTP Security Headers (`next.config.ts`):** `poweredByHeader: false`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-DNS-Prefetch-Control`, and `Strict-Transport-Security`.
- **Input Sanitization (`src/lib/sanitize.ts`):** Strips ASCII control characters and `<` / `>`, validates email format, caps Ask AI prompts at `500` characters (`HTTP 400` above limit), and caps contact/lead payloads.

---

## System Architecture

```text
  Visitor Browser (Next.js App Router + GSAP + Lenis + Neural Canvas)
     │
     ├──► POST /api/ask ──────────► Upstash Redis (Rate Limit + 30m Cache)
     │                                  │
     │                                  ├──► Pinecone Vector DB (portfolio-kb)
     │                                  ├──► GitHub REST API (live repos)
     │                                  └──► Gemini / OpenAI / Claude ──► NDJSON Stream
     │
     └──► POST /api/contact ──────► Upstash Redis (6 req / 600s)
          POST /api/ask/lead            │
                                        ├──► n8n Webhook (Header Auth: x-portfolio-secret)
                                        │        └──► Validate ─► Google Sheets ─► Gmail
                                        └──► Web3Forms Fallback (if n8n times out)
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3.4, Lucide Icons |
| **Animation & Canvas** | GSAP (`ScrollTrigger`), Lenis Smooth Scroll, Framer Motion, HTML5 Canvas |
| **AI & Vector Search** | Pinecone Vector DB, Gemini / OpenAI / Claude APIs, Live GitHub REST API |
| **Cache & Rate Limit** | Upstash Redis REST API (with automatic in-memory fallback) |
| **Workflow Automation** | n8n, Docker / Docker Compose, Render + Neon PostgreSQL, Google Sheets & Gmail OAuth2 |
| **SEO & Security** | Dynamic `icon.tsx` & `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`, JSON-LD, Security Headers |

---

## Project Structure

```text
taniya-www/
├── n8n/
│   ├── Dockerfile                   # Production n8n Docker image config
│   ├── docker-compose.yml           # Local / VPS persistent n8n container
│   ├── portfolio-lead-workflow.json # Importable n8n workflow (Header Auth + Sheets + Gmail)
│   ├── render.yaml                  # Render Web Service blueprint (Docker + Neon Postgres)
│   └── README.md                    # Detailed n8n deployment instructions
├── scripts/
│   └── ingest-pinecone.mjs          # Embeds resume + all non-fork GitHub repos into Pinecone
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ask/route.ts         # Streaming RAG + GitHub tool calling + Redis cache
│   │   │   ├── ask/lead/route.ts    # Lead capture from Ask AI drawer
│   │   │   └── contact/route.ts     # Lead capture from footer contact form
│   │   ├── icon.tsx                 # Dynamic 32x32 PNG favicon
│   │   ├── opengraph-image.tsx      # Dynamic 1200x630 OG preview card
│   │   ├── robots.ts                # /robots.txt
│   │   ├── sitemap.ts               # /sitemap.xml
│   │   ├── layout.tsx               # Metadata + Person JSON-LD schema
│   │   └── page.tsx                 # Main portfolio page
│   ├── components/                  # UI sections, GSAP pinned scenes, AskAiDrawer, Modals
│   ├── data/portfolio.ts            # Resume metrics, experience, projects, skills, links
│   └── lib/
│       ├── n8n-client.ts            # Webhook client with x-portfolio-secret & 8s timeout
│       ├── portfolio-rag.ts         # Pinecone vector retrieval + keyword fallback
│       ├── redis-cache.ts           # Upstash Redis rate limiter & response cache
│       ├── sanitize.ts              # Shared payload sanitization & EMAIL_RE
│       └── site-url.ts              # Canonical production URL resolver
├── next.config.ts                   # HTTP security headers & Next.js configuration
├── .env.example                     # Safe environment variable template
└── package.json
```

---

## Getting Started (Local Development)

### 1. Clone & Install

```bash
git clone https://github.com/taniyakamboj15/<your-repo-name>.git
cd <your-repo-name>
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in the keys you want enabled:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Required? |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain (e.g. `http://localhost:3000` or custom domain) | Recommended |
| `GEMINI_API_KEY` / `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` | LLM synthesis + `1536`-dim embeddings for Ask AI | Optional *(falls back cleanly)* |
| `PINECONE_API_KEY` & `PINECONE_INDEX_HOST` | Vector search index (`1536` dim, `cosine`) | Optional *(local RAG fallback)* |
| `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN` | Distributed rate limiting & response caching | Optional *(in-memory fallback)* |
| `N8N_WEBHOOK_URL` | Production webhook URL from n8n workflow | Optional |
| `N8N_WEBHOOK_SECRET` | Shared secret sent in `x-portfolio-secret` header | Optional *(if Header Auth enabled)* |
| `WEB3FORMS_ACCESS_KEY` | Secondary fallback email delivery if n8n is unreachable | Optional |

### 3. Ingest Resume + GitHub Repos into Pinecone *(Optional)*

```bash
npm run ingest:rag
```

This script reads `.env.local`, fetches non-fork repositories and `README.md` files for `taniyakamboj15`, generates `1536`-dim embeddings, and upserts them into Pinecone's `portfolio-kb` namespace.

### 4. Start Local n8n Automation *(Optional)*

```bash
cd n8n
docker compose up -d
```

1. Open `http://localhost:5678` and import `n8n/portfolio-lead-workflow.json`.
2. Attach your **Header Auth** credential (`x-portfolio-secret` matching `N8N_WEBHOOK_SECRET` in `.env.local`), **Google Sheets OAuth2**, and **Gmail OAuth2** credentials.
3. Activate/Publish the workflow and paste its Production Webhook URL into `N8N_WEBHOOK_URL`.

### 5. Run the Portfolio

```bash
npm run dev
```

Visit `http://localhost:3000`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle (`next build`) |
| `npm run start` | Run production Next.js server |
| `npm run lint` | Run ESLint checks (`next lint`) |
| `npm run ingest:rag` | Embed resume + GitHub repos and upsert into Pinecone |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Production Deployment (Vercel + Render + Neon)

1. **Frontend & APIs (Vercel):**
   - Import this repository into Vercel and add your production env vars from `.env.example` (`NEXT_PUBLIC_SITE_URL`, AI keys, Pinecone, Upstash Redis, `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, `WEB3FORMS_ACCESS_KEY`).
2. **Free Persistent n8n Host (Render + Neon PostgreSQL):**
   - Create a free PostgreSQL database on [Neon](https://neon.tech) so n8n workflows and credentials survive container restarts.
   - Deploy `n8n/render.yaml` as a Docker Web Service on [Render](https://render.com) with Neon Postgres credentials and `N8N_ENCRYPTION_KEY`.
   - Update your Google Cloud OAuth **Authorized redirect URI** to `https://<your-render-service>.onrender.com/rest/oauth2-credential/callback`.
   - Full step-by-step instructions are in [`n8n/README.md`](n8n/README.md).

---

## Contact

- **Portfolio / Hiring Inquiries:** Use the interactive **Contact** form or **Ask AI** drawer directly on the site.
- **Email:** [taniyakamboj184@gmail.com](mailto:taniyakamboj184@gmail.com)
- **GitHub:** [@taniyakamboj15](https://github.com/taniyakamboj15)
- **LinkedIn:** [dev-taniyakamboj](https://www.linkedin.com/in/dev-taniyakamboj/)
