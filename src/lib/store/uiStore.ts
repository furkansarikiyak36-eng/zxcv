import { create } from 'zustand';

interface UiState {
  playerExpanded: boolean;
  showUpgrade: boolean;
  openPlayer: () => void;
  closePlayer: () => void;
  openUpgrade: () => void;
  closeUpgrade: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  playerExpanded: false,
  showUpgrade: false,
  openPlayer: () => set({ playerExpanded: true }),
  closePlayer: () => set({ playerExpanded: false }),
  openUpgrade: () => set({ showUpgrade: true }),
  closeUpgrade: () => set({ showUpgrade: false }),
}));
