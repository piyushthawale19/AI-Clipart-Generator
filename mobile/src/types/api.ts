export type GenerationStyle =
  | "CARTOON"
  | "ANIME"
  | "PIXEL_ART"
  | "FLAT_ILLUSTRATION"
  | "SKETCH";

export type GenerationStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export type GenerationItem = {
  style: GenerationStyle;
  status: GenerationStatus;
  outputUrl?: string;
  errorReason?: string;
};

export type GenerationResponse = {
  imageId: string;
  sourceUrl: string;
  cached: boolean;
  generations: GenerationItem[];
};

export type AuthResponse = {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
};
