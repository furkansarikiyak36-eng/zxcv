# Customization Guide

## Brand name
`.env.local` → `NEXT_PUBLIC_APP_NAME`. Used in the navbar, page title, and media metadata.

## Brand color
`src/app/globals.css` → `--brand` (and `--brand-fg` for text on the brand color). Everything using `bg-brand` / `text-brand` updates automatically.

## App icons + PWA
Replace `public/icons/icon-192.png` and `icon-512.png`. Update names/colors in `public/manifest.json`.

## Sample / real audio
Drop files into `public/sample-content/` and reference them in `src/lib/mock-data.ts` (skeleton), or upload via the **Coach → Upload** screen once Supabase is configured.

## Add a category or field
- **Mock mode:** edit `src/lib/mock-data.ts` (`categories`, `sessions`, `programs`).
- **Supabase mode:** add rows via the Coach screen or SQL; to add a *new column*, add it in `supabase/schema.sql`, in `src/lib/supabase/types.ts`, and surface it in `src/lib/data.ts` + the relevant component.

## Player look
- Mini player: `src/components/FooterPlayer.tsx`
- Full player: `src/components/FullPlayer.tsx`

## Switch to a real backend
Set `NEXT_PUBLIC_DATA_SOURCE=supabase` and add keys. The data layer in `src/lib/data.ts` automatically reads from Supabase; no page changes needed.

## Wire real subscriptions
Replace the stub in `src/lib/store/subscriptionStore.ts` + `src/app/(dashboard)/settings/page.tsx` with your provider's checkout, and set `profiles.subscription_tier` from the provider webhook.
