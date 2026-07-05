# Start Here

Welcome. You're 3 steps from a running meditation app.

## 1. Run it
```bash
npm install
npm run dev
```
Open http://localhost:3000. No account, no backend, no keys needed — the skeleton uses built-in sample data.

## 2. Try the core flow
- **Browse**: pick a session and press play.
- **Mini-player** appears at the bottom — tap it to open the **full player** (seek, ±10s, speed, volume).
- **Programs**: open the demo program to see the week → day → session course flow.
- Finish a session (or scrub to the end) — it gets a ✓ and your progress bar fills.

## 3. Make it yours
- App name: `.env.local` → `NEXT_PUBLIC_APP_NAME`
- Brand color: `src/app/globals.css` → `--brand`
- Your audio: drop files into `public/sample-content/` (or edit `src/lib/mock-data.ts`)

When you're ready for real accounts and content, see the README section "Going beyond the skeleton."

> For educational purposes; not medical advice.
