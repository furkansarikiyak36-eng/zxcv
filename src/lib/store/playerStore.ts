import { create } from 'zustand';

export interface PlayerSession {
  id: string;
  title: string;
  audio_url: string;
  cover_url?: string | null;
  duration: number;
}

interface PlayerState {
  current: PlayerSession | null;
  queue: PlayerSession[];
  isPlaying: boolean;
  volume: number;
  speed: number;
  currentTime: number;
  duration: number;
  error: string | null;

  play: (session: PlayerSession, queue?: PlayerSession[]) => void;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  setVolume: (v: number) => void;
  setSpeed: (s: number) => void;
  next: () => void;
  previous: () => void;
  setError: (msg: string | null) => void;
  reset: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  current: null,
  queue: [],
  isPlaying: false,
  volume: 0.8,
  speed: 1,
  currentTime: 0,
  duration: 0,
  error: null,

  play: (session, queue) =>
    set({
      current: session,
      queue: queue && queue.length ? queue : [session],
      isPlaying: true,
      error: null,
      currentTime: 0,
    }),
  pause: () => set({ isPlaying: false }),
  resume: () => set({ isPlaying: true }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setCurrentTime: (t) => set({ currentTime: t }),
  setDuration: (d) => set({ duration: d }),
  setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
  setSpeed: (s) => set({ speed: Math.max(0.5, Math.min(2, s)) }),
  next: () => {
    const { queue, current } = get();
    if (!current || queue.length === 0) return;
    const i = queue.findIndex((s) => s.id === current.id);
    if (i >= 0 && i + 1 < queue.length) {
      set({ current: queue[i + 1], currentTime: 0, isPlaying: true });
    }
  },
  previous: () => {
    const { queue, current } = get();
    if (!current || queue.length === 0) return;
    const i = queue.findIndex((s) => s.id === current.id);
    if (i > 0) set({ current: queue[i - 1], currentTime: 0, isPlaying: true });
  },
  setError: (msg) => set({ error: msg }),
  reset: () => set({ current: null, queue: [], isPlaying: false, currentTime: 0, duration: 0, error: null }),
}));
