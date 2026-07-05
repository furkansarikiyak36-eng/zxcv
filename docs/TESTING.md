# Testing Guide

The make-or-break feature is **background playback + lock-screen controls**. It must be verified on real devices — desktop alone is not enough.

## 0. Prep
Replace the short placeholder audio in `public/sample-content/` with a 3–5 minute track so you have time to lock the phone before it ends.

## 1. Desktop smoke test (2 min)
```bash
npm install && npm run dev
```
- Open http://localhost:3000, play a session.
- Confirm the mini-player appears and the full player opens on tap.
- In Chrome, the OS media hub / hardware media keys should show title + artwork and control play/pause (this proves the Media Session wiring).

## 2. Deploy for device testing
Lock-screen behavior (especially iOS) needs HTTPS + an installed PWA. Deploy free to Vercel:
1. Push to GitHub.
2. vercel.com → Import → deploy → get `https://<you>.vercel.app`.

## 3. Real-device matrix (the important part)
Record a screen video of each as proof for your listing.

**iOS / Safari**
- Open the URL → Share → **Add to Home Screen** → launch from home screen.
- Play a session → **lock the phone**.
- ✅ Audio keeps playing.
- ✅ Lock screen shows title + cover + play/pause + skip.
- ✅ Those controls actually work.

**Android / Chrome**
- Open the URL → **Install app**.
- Play → check notification media controls work.

**Interruption (both)**
- While playing, take a phone call or play a video in another app.
- ✅ Audio pauses, then resumes correctly afterward.

## 4. The 15-minute buyer test
Hand the ZIP + README to someone who has never seen it. On a clean machine with only Node, can they reach a running app in 15 minutes without your help? Wherever they get stuck, the docs are weak.

## 5. Supabase mode (optional)
- Run `supabase/schema.sql`, create `audio` + `covers` buckets, set `.env.local`, `NEXT_PUBLIC_DATA_SOURCE=supabase`.
- Register an account, upload a session via Coach, confirm it appears in Browse.
- Confirm premium gating: a premium session prompts upgrade for a free account.

> If iOS drops audio on lock, that's a real fix needed before shipping — iterate on the device.
