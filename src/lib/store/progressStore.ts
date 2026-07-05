import { create } from 'zustand';

interface ProgressRecord {
  listened: number; // max seconds reached
  completed: boolean;
}

interface ProgressState {
  bySession: Record<string, ProgressRecord>;
  hydrated: boolean;
  hydrate: () => void;
  update: (sessionId: string, listened: number, duration: number) => void;
  isCompleted: (sessionId: string) => boolean;
}

const KEY = 'serenitykit:progress';

function load(): Record<string, ProgressRecord> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}

function save(data: Record<string, ProgressRecord>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* ignore quota errors */
  }
}

export const useProgressStore = create<ProgressState>((set, get) => ({
  bySession: {},
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) return;
    set({ bySession: load(), hydrated: true });
  },
  update: (sessionId, listened, duration) => {
    const prev = get().bySession[sessionId];
    const maxListened = Math.max(prev?.listened ?? 0, listened);
    // "supports / tracks" — completion at 95% to allow for trailing silence
    const completed = duration > 0 ? maxListened >= duration * 0.95 : false;
    const next = {
      ...get().bySession,
      [sessionId]: { listened: maxListened, completed: completed || (prev?.completed ?? false) },
    };
    set({ bySession: next });
    save(next);
  },
  isCompleted: (sessionId) => !!get().bySession[sessionId]?.completed,
}));
