import { create } from "zustand";
import { generationService } from "../services/api";
import { GenerationResponse } from "../types/api";

type GenerationState = {
  loading: boolean;
  error: string | null;
  latestResult: GenerationResponse | null;
  generate: (imageUri: string) => Promise<GenerationResponse>;
};

export const useGenerationStore = create<GenerationState>((set) => ({
  loading: false,
  error: null,
  latestResult: null,

  generate: async (imageUri) => {
    set({ loading: true, error: null });
    try {
      const result = await generationService.generateCliparts(imageUri);
      set({ latestResult: result, loading: false });
      return result;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to generate cliparts.";
      set({ error: message, loading: false });
      throw error;
    }
  },
}));
