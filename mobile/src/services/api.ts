import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { AuthResponse, GenerationResponse } from "../types/api";

const DEFAULT_API =
  Platform.OS === "web" ? "http://localhost:4000/api" : "http://10.0.2.2:4000/api";
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? DEFAULT_API;
const TOKEN_KEY = "clipify_token";

const buildHeaders = async (
  withAuth = true,
): Promise<Record<string, string>> => {
  const headers: Record<string, string> = {};

  if (withAuth) {
    const token = await AsyncStorage.getItem(TOKEN_KEY);
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

const parseError = async (response: Response): Promise<never> => {
  let message = "Something went wrong.";
  try {
    const json = (await response.json()) as { message?: string };
    if (json.message) message = json.message;
  } catch {
    // ignore parse failures and return fallback error text
  }
  throw new Error(message);
};

export const authService = {
  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    if (!response.ok) return parseError(response);
    return (await response.json()) as AuthResponse;
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) return parseError(response);
    return (await response.json()) as AuthResponse;
  },
};

export const generationService = {
  async generateCliparts(imageUri: string): Promise<GenerationResponse> {
    const form = new FormData();

    if (Platform.OS === "web") {
      try {
        const response = await fetch(imageUri);
        const blob = await response.blob();
        form.append("image", blob, "upload.jpg");
      } catch (error) {
        console.error("Failed to convert image to blob on web", error);
        throw new Error("Failed to prepare image for upload.");
      }
    } else {
      // Native (Android/iOS)
      form.append("image", {
        uri: imageUri,
        name: "upload.jpg",
        type: "image/jpeg",
      } as any);
    }

    const headers = await buildHeaders(true);

    const response = await fetch(`${API_BASE_URL}/generate/cliparts`, {
      method: "POST",
      headers,
      body: form,
    });

    if (!response.ok) return parseError(response);
    return (await response.json()) as GenerationResponse;
  },
};

export const sessionStorage = {
  async saveToken(token: string): Promise<void> {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  },

  async getToken(): Promise<string | null> {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  async clearToken(): Promise<void> {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },
};
