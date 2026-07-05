import { create } from 'zustand';

interface FavoritesState {
  ids: string[];
  hydrated: boolean;
  hydrate: () => void;
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

const KEY = 'serenitykit:favorites';

function load(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  ids: [],
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    set({ ids: load(), hydrated: true });
  },
  toggle: (id) => {
    const next = get().ids.includes(id) ? get().ids.filter((x) => x !== id) : [...get().ids, id];
    if (typeof window !== 'undefined') window.localStorage.setItem(KEY, JSON.stringify(next));
    set({ ids: next });
  },
  has: (id) => get().ids.includes(id),
}));
