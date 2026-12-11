import type { Color } from "@/types";

// Web3 neon palette: deep space background, violet primary, cyan accent.
export const primaryColor: Color = {
  default: "#7c3aed",
  _dark: "#a78bfa",
};

export const accentColor: Color = {
  default: "#0891b2",
  _dark: "#22d3ee",
};

export const secondaryColor: Color = {
  default: "#64748b",
  _dark: "#94a3b8",
};

export const backgroundColor: Color = {
  default: "#f6f5ff",
  _dark: "#05060f",
};

export const textColor: Color = {
  default: "#0f0a1f",
  _dark: "#f1f5f9",
};

export const cardBackgroundColor: Color = {
  default: "rgba(255, 255, 255, 0.7)",
  _dark: "rgba(17, 20, 40, 0.55)",
};

export const borderColor: Color = {
  default: "rgba(124, 58, 237, 0.18)",
  _dark: "rgba(167, 139, 250, 0.16)",
};

export const web3Gradient: string = "linear(to-r, #22d3ee, #a78bfa, #f472b6)";
export const web3GradientCSS: string = "linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6)";
