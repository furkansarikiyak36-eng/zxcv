# SerenityKit — Meditation / Wellness App Starter Kit (Working Skeleton)

Launch your own branded meditation app. This is the **working skeleton**: it runs with zero backend on built-in mock data, so you can see the core flow — a single-instance audio player, program/course flow, and visible progress — in under 5 minutes.

> For educational purposes; not medical advice.

## Quick start (≤ 5 min, no backend needed)

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you'll land on **Browse** with 3 sample sessions and a demo program. Play one, and use the mini-player at the bottom or the full player.

That's it. No Supabase, no keys required for the skeleton.

## What works in this skeleton

- **Single-instance audio player** (Howler + Zustand) — one audio object app-wide, mounted once in `PlayerProvider`, so you never get double audio.
- **Background playback + lock-screen controls** via the Media Session API (`useMediaSession`) — metadata, play/pause, ±10s, prev/next. Test on an installed PWA on a real phone; see `docs` notes.
- **Program / course flow** — programs → weeks → days → sessions (guided, not a flat list).
- **Visible progress** — per-session completion + a progress bar, persisted in `localStorage`.
- **Mini + full player**, browse by category, session detail.

## What's included beyond the skeleton (Phase 2)

All of this ships in the box and compiles; it activates when you add Supabase keys:

- **Supabase data layer** — `src/lib/data.ts` reads live data when configured, mock otherwise. Pages don't change.
- **SQL schema** — `supabase/schema.sql`: tables, Row-Level Security, new-user trigger, seed.
- **Auth** — `/login`, `/register`, `/forgot-password` (disabled gracefully in skeleton mode).
- **Middleware** — protects `/coach` and `/settings` when Supabase is on; open in skeleton mode.
- **Subscription stub + premium gating** — tier store, upgrade prompt, `/settings` plans. Premium sessions are gated; toggle the plan in Settings to test.
- **Coach content upload** — `/coach/upload`: audio + cover to Supabase Storage, auto-detects duration.
- **Docs** — `docs/`: TESTING, HOSTING, MOBILE-WRAPPER, CUSTOMIZE, PRIVACY, LICENSE-KEY.

## Project structure

```
src/
├── app/                 # /, /browse, /programs, /session/[id], (auth)/*, (dashboard)/{coach,settings}
├── components/          # Navbar, players, cards, UpgradePrompt, ui/
├── hooks/               # useAudioPlayer (Howler), useMediaSession
├── lib/
│   ├── store/           # playerStore, progressStore, subscriptionStore, uiStore
│   ├── supabase/        # client, server, types (guarded — null when unconfigured)
│   ├── data.ts          # unified mock/supabase data layer
│   ├── mock-data.ts     # default data source
│   └── config.ts, utils.ts, play-helpers.ts
├── middleware.ts
└── types/
supabase/schema.sql      # run this in Supabase to go live
docs/                    # testing, hosting, wrapper, customize, privacy, license-key
public/sample-content/   # 3 placeholder audio files (replace with your own)
```

## Replace the sample audio

`public/sample-content/` ships **placeholder** audio so the player works offline. Swap in your own royalty-free sessions (keep the same filenames or update `src/lib/mock-data.ts`).

## Turn on the backend (optional)

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Create two public Storage buckets: `audio` and `covers`.
3. Add your keys to `.env.local` and set `NEXT_PUBLIC_DATA_SOURCE=supabase`.
4. Restart `npm run dev`. Register an account, upload a session via `/coach/upload`, and it shows up in Browse.
5. Wire the subscription stub (`src/lib/store/subscriptionStore.ts`) to a real provider (Lemon Squeezy / Stripe / RevenueCat).

See `docs/HOSTING.md` to deploy and `docs/TESTING.md` for the device test matrix.

## White-label

Change the app name in `.env.local` (`NEXT_PUBLIC_APP_NAME`) and the brand color in `src/app/globals.css` (`--brand`). One place each.

## License

See `LICENSE.md`. Full white-label rights to ship to your own users; reselling the kit itself as a competing boilerplate is not permitted.
