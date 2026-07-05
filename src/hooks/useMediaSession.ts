'use client';

import { useEffect } from 'react';
import { usePlayerStore } from '@/lib/store/playerStore';
import { playerControls } from '@/lib/player-controls';

/**
 * Lock-screen / notification controls via the Media Session API.
 * Mounted once alongside useAudioPlayer.
 */
export function useMediaSession() {
  const current = usePlayerStore((s) => s.current);
  const appName = process.env.NEXT_PUBLIC_APP_NAME || 'Meditation';

  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

    if (!current) {
      navigator.mediaSession.metadata = null;
      return;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title,
      artist: appName,
      album: '',
      artwork: [
        { src: current.cover_url ?? '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    });

    const { resume, pause, next, previous } = usePlayerStore.getState();
    navigator.mediaSession.setActionHandler('play', () => resume());
    navigator.mediaSession.setActionHandler('pause', () => pause());
    navigator.mediaSession.setActionHandler('seekbackward', () => playerControls.skipBackward());
    navigator.mediaSession.setActionHandler('seekforward', () => playerControls.skipForward());
    navigator.mediaSession.setActionHandler('previoustrack', () => previous());
    navigator.mediaSession.setActionHandler('nexttrack', () => next());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id]);
}
