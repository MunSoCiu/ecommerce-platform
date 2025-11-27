import { create } from "zustand";
import { User } from "@/types/user";

interface AuthState {
  user: User | null;
  setUser: (u: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logout: () => set({ user: null }),
}));
