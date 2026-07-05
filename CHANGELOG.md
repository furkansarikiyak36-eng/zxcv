# Changelog

## [0.3.0] — Brand & product identity
- **Hero landing page** (`/`): brand name + tagline, what/why, "how it works", category tiles, featured weekly plans, and a clear free-vs-premium explainer.
- **Consistent visual language**: generative `CoverArt` (deterministic per-category gradients) replaces repeated stock photos everywhere. No external images; works offline.
- **Coherent premium rule**: Free = short basics (≤5 min) + every plan; Premium = 10-minute deep dives. Data now derives `is_premium` from duration; Settings, upgrade prompt, and hero all state the same rule.
- **Weekly plans** promoted: 3 routines (Calm in 7 Days, Morning Ritual, Sleep Reset); "Plans" nav + a page that explains *why* a routine beats a one-off.
- **Header CTA** ("Start free") and brand link home.
- Content grouped by category with search/filters (from 0.2.x) retained.

## [0.2.0] — Phases completed
- **Supabase data layer**: unified `src/lib/data.ts` reads from Supabase when
  `NEXT_PUBLIC_DATA_SOURCE=supabase` + keys are set, otherwise mock. Pages unchanged.
- **SQL schema** (`supabase/schema.sql`): tables, RLS policies, new-user trigger, seed.
- **Auth**: login / register / forgot-password pages + guarded Supabase clients.
- **Middleware**: protects `/coach` and `/settings` when Supabase is configured; open in skeleton mode.
- **Subscription stub + premium gating**: tier store, upgrade prompt, Settings plans, premium sessions gated.
- **Coach content upload**: audio + cover to Supabase Storage, auto-detects duration, creates categories.
- **Docs**: TESTING, HOSTING, MOBILE-WRAPPER, CUSTOMIZE, PRIVACY, LICENSE-KEY.
- Sample sessions extended to ~3 min for realistic lock-screen testing.

## [0.1.0] — Working skeleton
- Single-instance audio player (Howler + Zustand) mounted once via PlayerProvider.
- Background playback + lock-screen controls (Media Session API).
- Program / course flow, visible progress with localStorage persistence.
- Mock data source — runs with no backend. Mini + full player, browse, session detail.
