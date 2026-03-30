import { create } from "zustand";
import { authService, sessionStorage } from "../services/api";

type User = {
  id: string;
  email: string;
  name: string;
};

type AuthState = {
  token: string | null;
  user: User | null;
  isBootstrapping: boolean;
  error: string | null;
  bootstrap: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isBootstrapping: true,
  error: null,

  bootstrap: async () => {
    const token = await sessionStorage.getToken();
    set({ token, isBootstrapping: false });
  },

  login: async (email, password) => {
    set({ error: null });
    const response = await authService.login(email, password);
    await sessionStorage.saveToken(response.token);
    set({ token: response.token, user: response.user });
  },

  register: async (name, email, password) => {
    set({ error: null });
    const response = await authService.register(name, email, password);
    await sessionStorage.saveToken(response.token);
    set({ token: response.token, user: response.user });
  },

  logout: async () => {
    await sessionStorage.clearToken();
    set({ token: null, user: null });
  },
}));
