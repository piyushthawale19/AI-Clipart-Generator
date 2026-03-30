import { GenerationStyle } from "@prisma/client";

export const STYLE_LIST = [
  GenerationStyle.CARTOON,
  GenerationStyle.ANIME,
  GenerationStyle.PIXEL_ART,
  GenerationStyle.FLAT_ILLUSTRATION,
  GenerationStyle.SKETCH,
] as const;

export const STYLE_LABELS: Record<GenerationStyle, string> = {
  CARTOON: "Cartoon",
  ANIME: "Anime",
  PIXEL_ART: "Pixel Art",
  FLAT_ILLUSTRATION: "Flat Illustration",
  SKETCH: "Sketch",
};
