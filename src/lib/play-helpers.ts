import type { Session } from '@/types';
import { usePlayerStore, type PlayerSession } from '@/lib/store/playerStore';
import { useUiStore } from '@/lib/store/uiStore';
import { useSubscriptionStore } from '@/lib/store/subscriptionStore';

export function toPlayerSession(s: Session): PlayerSession {
  return { id: s.id, title: s.title, audio_url: s.audio_url, cover_url: s.cover_url, duration: s.duration };
}

/**
 * Attempt to play a session, honoring premium gating.
 * Returns false and opens the upgrade prompt if the session is gated.
 */
export function tryPlay(session: Session, queue?: Session[]): boolean {
  const isPremium = useSubscriptionStore.getState().isPremium();
  if (session.is_premium && !isPremium) {
    useUiStore.getState().openUpgrade();
    return false;
  }
  usePlayerStore.getState().play(toPlayerSession(session), queue?.map(toPlayerSession));
  useUiStore.getState().openPlayer();
  return true;
}
