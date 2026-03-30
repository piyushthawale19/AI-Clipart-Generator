export const styleOrder = [
  "CARTOON",
  "ANIME",
  "PIXEL_ART",
  "FLAT_ILLUSTRATION",
  "SKETCH",
] as const;

export const styleLabels: Record<(typeof styleOrder)[number], string> = {
  CARTOON: "Cartoon",
  ANIME: "Anime",
  PIXEL_ART: "Pixel Art",
  FLAT_ILLUSTRATION: "Flat Illustration",
  SKETCH: "Sketch",
};
