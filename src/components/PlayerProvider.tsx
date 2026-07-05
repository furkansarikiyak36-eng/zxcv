'use client';

import { useEffect } from 'react';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useMediaSession } from '@/hooks/useMediaSession';
import { useProgressStore } from '@/lib/store/progressStore';
import { useSubscriptionStore } from '@/lib/store/subscriptionStore';
import { useFavoritesStore } from '@/lib/store/favoritesStore';
import FooterPlayer from './FooterPlayer';
import FullPlayer from './FullPlayer';
import UpgradePrompt from './UpgradePrompt';

/**
 * Mounts the single audio engine + media session for the whole app,
 * and renders the mini + full player and the upgrade prompt.
 * Include exactly once (in the root layout).
 */
export default function PlayerProvider({ children }: { children: React.ReactNode }) {
  useAudioPlayer();
  useMediaSession();

  const hydrateProgress = useProgressStore((s) => s.hydrate);
  const hydrateTier = useSubscriptionStore((s) => s.hydrate);
  const hydrateFavorites = useFavoritesStore((s) => s.hydrate);
  useEffect(() => {
    hydrateProgress();
    hydrateTier();
    hydrateFavorites();
  }, [hydrateProgress, hydrateTier, hydrateFavorites]);

  return (
    <>
      {children}
      <FooterPlayer />
      <FullPlayer />
      <UpgradePrompt />
    </>
  );
}
