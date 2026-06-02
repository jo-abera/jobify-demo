# Jobify

A full-stack job aggregator and application tracker — aggregate listings, track applications on a kanban board, and score resume-to-job matches with AI.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, Prisma, PostgreSQL
- **Auth:** JWT + bcrypt + Google OAuth
- **Theme:** Light / dark mode toggle
- **Scraping:** Cheerio + Axios, node-cron
- **AI:** OpenAI API

## Quick Start

### 1. Database (Supabase or local PostgreSQL)

Create a project on [Supabase](https://supabase.com) and copy the PostgreSQL connection string.

### 2. Backend

```bash
cd backend
cp .env.example .env
# Local dev uses SQLite (file:./dev.db) — no Docker required
# For production: switch schema.prisma provider to postgresql and set your Supabase URL

npm install
npx prisma generate
npx prisma db push
npm run db:seed

npm run dev
```

Server runs at `http://localhost:5000`.

### 3. Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000
# VITE_GOOGLE_CLIENT_ID=same as backend GOOGLE_CLIENT_ID

npm install
npm run dev
```

App runs at `http://localhost:5173`.

### Google Sign-In setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → Credentials.
2. Create an **OAuth 2.0 Client ID** (Web application).
3. Add **Authorized JavaScript origins**: `http://localhost:5173` (and your Vercel URL in production).
4. Copy the Client ID into both `backend/.env` (`GOOGLE_CLIENT_ID`) and `frontend/.env` (`VITE_GOOGLE_CLIENT_ID`).
5. Run `npx prisma db push` after pulling schema changes (optional `googleId`, `avatar` on User).

## Deployment

| Service  | Platform | Notes |
|----------|----------|-------|
| Frontend | Vercel   | Set `VITE_API_URL` to your Render backend URL |
| Backend  | Render   | Set env vars from `.env.example` |
| Database | Supabase | Use connection pooling URL for serverless |

## API Routes

- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `POST /api/auth/google` — Google sign-in (`{ credential }` ID token)
- `GET /api/auth/me` — Current user (auth required)
- `GET /api/jobs` — List jobs (`?search=&type=&location=`)
- `GET /api/jobs/stats` — Home page stats
- `GET /api/jobs/:id` — Job detail
- `GET /api/tracker` — Saved jobs (auth)
- `POST /api/tracker` — Save job (auth)
- `PATCH /api/tracker/:id` — Update status (auth)
- `DELETE /api/tracker/:id` — Remove (auth)
- `POST /api/resume/score` — AI resume score (auth)

## Project Structure

See the project prompt for the full folder layout.
