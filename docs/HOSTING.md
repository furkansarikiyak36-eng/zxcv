# Hosting Guide

Two budget paths. Both work with this kit.

## Option A — Vercel + Supabase free tier ($0 to start)
Best for a solo launch / low volume.
1. Push the repo to GitHub.
2. vercel.com → **Add New → Project** → import the repo → Deploy.
3. In Vercel → Project → Settings → **Environment Variables**, add the values from `.env.local.example` (at minimum `NEXT_PUBLIC_APP_NAME`; add Supabase keys + `NEXT_PUBLIC_DATA_SOURCE=supabase` if using a backend).
4. Redeploy. Add a custom domain under Settings → Domains.

**Free-tier ceilings to watch:** Supabase free = 500MB DB + 1GB file storage + limited egress. Audio is heavy — monitor Storage bandwidth; move to a paid tier or a CDN/object store when you grow.

## Option B — Railway (or Render) — ~$5–10/mo
Best if you want app + database in one place.
1. Railway → **New Project → Deploy from GitHub repo**.
2. Add a Postgres plugin (or keep using Supabase for auth/storage).
3. Set the same environment variables.
4. Railway builds and serves `next start` automatically.

**Note:** Supabase Auth + Storage are convenient even on Railway; you can host the Next.js app on Railway and still point at Supabase for data.

## Post-deploy checklist
- HTTPS URL loads and plays a session.
- Install as PWA on a phone (see docs/TESTING.md).
- Environment variables set (no keys committed to git).
