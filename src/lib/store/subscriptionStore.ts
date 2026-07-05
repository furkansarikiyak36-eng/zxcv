import { create } from 'zustand';
import type { SubscriptionTier } from '@/types';

// Subscription STUB. In the skeleton the tier lives in localStorage so you can
// demo premium gating. Wire `setTier` to a real provider (Lemon Squeezy / Stripe
// / RevenueCat) webhook + the profiles.subscription_tier column for production.

interface SubscriptionState {
  tier: SubscriptionTier;
  hydrated: boolean;
  hydrate: () => void;
  setTier: (tier: SubscriptionTier) => void;
  isPremium: () => boolean;
}

const KEY = 'serenitykit:tier';

export const useSubscriptionStore = create<SubscriptionState>((set, get) => ({
  tier: 'free',
  hydrated: false,
  hydrate: () => {
    if (get().hydrated || typeof window === 'undefined') return;
    const saved = window.localStorage.getItem(KEY) as SubscriptionTier | null;
    set({ tier: saved === 'premium' ? 'premium' : 'free', hydrated: true });
  },
  setTier: (tier) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(KEY, tier);
    set({ tier });
  },
  isPremium: () => get().tier === 'premium',
}));
