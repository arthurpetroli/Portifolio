import { create } from 'zustand';

interface AppState {
  isLoading: boolean;
  loadingProgress: number;
  activeSection: string;
  terminalOpen: boolean;
  reducedMotion: boolean;
  
  setLoading: (loading: boolean) => void;
  setLoadingProgress: (progress: number) => void;
  setActiveSection: (section: string) => void;
  toggleTerminal: () => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  isLoading: true,
  loadingProgress: 0,
  activeSection: 'hero',
  terminalOpen: false,
  reducedMotion: false,
  
  setLoading: (loading) => set({ isLoading: loading }),
  setLoadingProgress: (progress) => set({ loadingProgress: progress }),
  setActiveSection: (section) => set({ activeSection: section }),
  toggleTerminal: () => set((state) => ({ terminalOpen: !state.terminalOpen })),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
}));
