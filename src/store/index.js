import { create } from "zustand";

export const useAppStore = create(set => ({
  selectedCamera: null,
  setSelectedCamera: cam => set({ selectedCamera: cam }),
  systemHealth: null,
  setSystemHealth: h => set({ systemHealth: h }),
}));
