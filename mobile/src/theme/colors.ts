import { Platform } from "react-native";

// ═══════════════════════════════════════════════════════
// Clipify AI — "The Neon Curator" Design Tokens
// ═══════════════════════════════════════════════════════

export const colors = {
  // ... (existing colors)
  surfaceLowest: "#060e20",
  surface: "#0b1326",
  surfaceContainerLow: "#131b2e",
  surfaceContainer: "#171f33",
  surfaceContainerHigh: "#222a3d",
  surfaceContainerHighest: "#2d3449",
  surfaceBright: "#31394d",

  primary: "#c4c0ff",
  primaryContainer: "#8781ff",
  inversePrimary: "#4f44e2",

  secondary: "#4ae176",
  secondaryContainer: "#00a74b",
  tertiary: "#bcc7de",
  error: "#ffb4ab",
  errorContainer: "#93000a",

  onSurface: "#dae2fd",
  onSurfaceVariant: "#c7c4d8",
  onPrimary: "#2000a4",
  onPrimaryContainer: "#1b0091",

  outlineVariant: "#464555",
  outline: "#918fa1",

  background: "#060e20",
  text: "#dae2fd",
  subtleText: "#c7c4d8",
  accent: "#4ae176",
  danger: "#ffb4ab",
};

// ── Shadows & Effects ──
export const shadows = {
  soft: Platform.select({
    native: {
      shadowColor: "rgba(0,0,0,0.5)",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    web: {
      boxShadow: "0px 4px 8px rgba(0,0,0,0.5)",
    },
  }),
  neon: (color: string = colors.primary) => Platform.select({
    native: {
      shadowColor: color,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.4,
      shadowRadius: 16,
      elevation: 8,
    },
    web: {
      boxShadow: `0px 8px 16px ${color}`,
    },
  }),
};

// ... (rest of the file: fonts, spacing, radii)
export const fonts = {
  headline: "SpaceGrotesk-Bold",
  headlineMedium: "SpaceGrotesk-Medium",
  body: "Manrope-Regular",
  bodySemiBold: "Manrope-SemiBold",
  bodyBold: "Manrope-Bold",
  label: "Manrope-SemiBold",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};
