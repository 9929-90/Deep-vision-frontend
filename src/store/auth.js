import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    set => ({
      user:      null,
      token:     null,
      setUser:   (user, token) => set({ user, token }),
      clearUser: ()            => set({ user: null, token: null }),
    }),
    { name: "deepvision-auth" }
  )
);
