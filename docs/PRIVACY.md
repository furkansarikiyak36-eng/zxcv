# Privacy Notes

Not legal advice — a technical starting point. Consult a professional for your jurisdiction.

## What this app stores
- **Skeleton mode:** only local progress + chosen plan in the browser's `localStorage`. No server, no personal data leaves the device.
- **Supabase mode:** account email (Supabase Auth), profile (name, avatar, tier), and per-user listening progress. **You** (the operator) are the data controller.

## Sub-processors (add to your own privacy policy)
- Supabase (auth, database, storage)
- Your host (Vercel / Railway)
- Your subscription/payment provider (when wired)

## User rights hooks
- **Export:** query `progress` + `profiles` for a user id and return JSON.
- **Delete:** deleting the `auth.users` row cascades to `profiles` and `progress` (see the `on delete cascade` foreign keys in `supabase/schema.sql`).

## Data residency
Choose an EU Supabase region at project creation if you need EU data residency.

## Security defaults
- Row-Level Security is enabled on all tables; users read/write only their own profile + progress.
- Never commit `.env.local`. The service-role key is server-only — never expose it to the browser.
- Health-adjacent content carries the disclaimer "For educational purposes; not medical advice."
