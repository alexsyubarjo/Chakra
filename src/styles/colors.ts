import type { Color } from "@/types";

// Plain terminal palette: warm off-black / paper, one amber accent.
export const primaryColor: Color = {
  default: "#a35c00",
  _dark: "#e8a23b",
};

// Kept as an alias of primary so the whole site has a single accent colour.
export const accentColor: Color = primaryColor;

export const secondaryColor: Color = {
  default: "#6b6860",
  _dark: "#8f8c82",
};

export const backgroundColor: Color = {
  default: "#f2f0e9",
  _dark: "#0f0f0e",
};

export const textColor: Color = {
  default: "#1a1917",
  _dark: "#e6e3da",
};

export const cardBackgroundColor: Color = {
  default: "#f9f8f4",
  _dark: "#151513",
};

export const borderColor: Color = {
  default: "#d6d2c6",
  _dark: "#2c2b27",
};

export const promptColor: Color = {
  default: "#3d7a2a",
  _dark: "#8cc26e",
};

// Only used by the standalone /jcs page.
export const web3Gradient: string = "linear(to-r, #22d3ee, #a78bfa, #f472b6)";
export const web3GradientCSS: string = "linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6)";
