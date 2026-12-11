# Deploying n8n (Docker) on Render, Railway, or VPS

Use these files to host n8n cleanly with persistent storage and zero lost workflows:

- `Dockerfile` — production n8n image configured for reverse proxies (`N8N_PROXY_HOPS=1`, `Asia/Kolkata`, execution pruning).
- `render.yaml` — Render Docker Web Service blueprint with external PostgreSQL support.
- `docker-compose.yml` — one-command Docker setup for local testing or 24/7 VPS (AWS EC2 / Oracle Cloud).
- `portfolio-lead-workflow.json` — importable workflow for your portfolio forms & Ask AI drawer.

---

## Option 1: Deploy on Render (Free Tier + Free Neon PostgreSQL)

> Why use external Postgres (like Neon.tech)? Render's free web tier has ephemeral disk storage—without Postgres, your workflows and credentials reset on restart. Neon's free PostgreSQL keeps everything permanent.

1. **Create a Free PostgreSQL DB on [Neon](https://neon.tech) (or Supabase):**
   - Copy your database `Host`, `Database`, `User`, and `Password`.
2. **Create a Web Service on [Render](https://render.com):**
   - Push this repo to GitHub, then click **New → Web Service** (or **New → Blueprint** using `n8n/render.yaml`).
   - Select **Docker**, set:
     - **Dockerfile Path:** `n8n/Dockerfile`
     - **Docker Context:** `n8n`
     - **Health Check Path:** `/healthz`
3. **Add Environment Variables in Render:**
   - `N8N_PORT=5678`
   - `N8N_PROTOCOL=https`
   - `N8N_PROXY_HOPS=1`
   - `N8N_HOST=your-service.onrender.com` *(update after Render assigns your URL)*
   - `WEBHOOK_URL=https://your-service.onrender.com/`
   - `N8N_ENCRYPTION_KEY=<any-32-char-random-string>`
   - `DB_TYPE=postgresdb`
   - `DB_POSTGRESDB_HOST=<your-neon-host>`
   - `DB_POSTGRESDB_PORT=5432`
   - `DB_POSTGRESDB_DATABASE=<your-db-name>`
   - `DB_POSTGRESDB_USER=<your-db-user>`
   - `DB_POSTGRESDB_PASSWORD=<your-db-password>`
   - `DB_POSTGRESDB_SSL_ENABLED=true`
   - `DB_POSTGRESDB_SSL_REJECT_UNAUTHORIZED=false`
4. **Open your Render URL → Create n8n Owner Account → Import `portfolio-lead-workflow.json` → Create Header Auth credential (`x-portfolio-secret`) on the Webhook node → Activate.**

---

## Option 2: Deploy on Railway (Docker + Persistent Volume)

1. Push repo to GitHub → **New Project → Deploy from GitHub Repo**.
2. Set Root / Dockerfile path to `n8n/Dockerfile`.
3. Add a **Volume** mounted at `/home/node/.n8n` (or attach Railway PostgreSQL and set `DB_TYPE=postgresdb`).
4. Set environment variables:
   - `N8N_PORT=5678`
   - `N8N_PROTOCOL=https`
   - `N8N_PROXY_HOPS=1`
   - `N8N_HOST=<your-app>.up.railway.app`
   - `WEBHOOK_URL=https://<your-app>.up.railway.app/`
   - `N8N_ENCRYPTION_KEY=<32-char-random-secret>`
5. Generate public domain on port `5678`, open n8n, import `portfolio-lead-workflow.json`, and activate.

---

## Option 3: 24/7 Self-Hosted Docker on VPS / Local (`docker-compose.yml`)

```bash
cd n8n
docker compose up -d
```

- Open `http://localhost:5678` (or your HTTPS domain if hosted on AWS EC2 / Oracle Cloud).
- Workflows & credentials persist inside the `n8n_data` Docker volume.

---

## Final Step: Connect to Your Next.js Portfolio

1. In n8n, open the **Portfolio Webhook** node, ensure the workflow is **Active**, and copy the **Production URL** (e.g. `https://your-service.onrender.com/webhook/taniya-portfolio-lead`).
2. Add it to `d:\taniya-www\.env.local` (and Vercel Environment Variables):
   ```env
   N8N_WEBHOOK_URL=https://your-service.onrender.com/webhook/taniya-portfolio-lead
   N8N_WEBHOOK_SECRET=<optional-shared-secret>
   WEB3FORMS_ACCESS_KEY=<your-web3forms-access-key>
   ```
3. Restart Next.js (`npm run dev`). If Render is asleep during a cold start, the portfolio automatically falls back to Web3Forms so no message is ever lost.
