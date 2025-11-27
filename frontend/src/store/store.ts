import { create } from "zustand";

interface AuthState {
  user: any | null;
  setUser: (u: any) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null });
  },
}));
