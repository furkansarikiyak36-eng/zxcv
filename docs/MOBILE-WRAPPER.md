# Mobile Wrapper Guide

This app is **PWA-first** — users can "Add to Home Screen" and get background audio + lock-screen controls without an app store. If you want native app-store presence, wrap the PWA.

## Fastest path: PWA (no wrapper)
Already works. Users install from the browser. Best background-audio reliability with the least effort.

## App store presence: Capacitor wrapper
1. `npm install @capacitor/core @capacitor/cli && npx cap init`
2. Point Capacitor at your deployed URL (or export a static build).
3. `npx cap add ios` / `npx cap add android`.
4. Open in Xcode / Android Studio, set app name, icon, and **background audio capability**:
   - **iOS:** enable Background Modes → *Audio, AirPlay, and Picture in Picture* in the target's Signing & Capabilities.
   - **Android:** the web audio runs in a WebView; keep the media notification alive.
5. Test lock-screen audio on a real device (see docs/TESTING.md) — wrappers can change background behavior, so re-test.

## Caveats (be honest with buyers)
- iOS background audio in a WebView is stricter than in Safari's installed PWA — test before promising it.
- App-store review requires real content and a privacy policy (see docs/PRIVACY.md).
