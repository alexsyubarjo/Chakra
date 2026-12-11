import { extendTheme, type ThemeConfig } from "@chakra-ui/react";
import { accentColor, backgroundColor, borderColor, cardBackgroundColor, fonts, primaryColor, secondaryColor, styles, textColor } from "@/styles";
import type { ThemeColor } from "@/types";

export const colors: ThemeColor = {
  primary: primaryColor,
  accent: accentColor,
  secondary: secondaryColor,
  background: backgroundColor,
  text: textColor,
  card: cardBackgroundColor,
  border: borderColor,
};

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

// Shared glassmorphism surface used by every card-like element.
export const glassSurface = {
  backgroundColor: "card",
  backdropFilter: "blur(16px) saturate(140%)",
  borderWidth: "1px",
  borderColor: "border",
};

export const chakraThemes = extendTheme({
  config,
  fonts,
  styles,
  semanticTokens: {
    colors,
    shadows: {
      glow: {
        default: "0 0 0 1px rgba(124,58,237,0.15), 0 10px 40px -10px rgba(124,58,237,0.35)",
        _dark: "0 0 0 1px rgba(167,139,250,0.2), 0 10px 50px -10px rgba(124,58,237,0.55)",
      },
      glowCyan: {
        default: "0 10px 40px -10px rgba(8,145,178,0.45)",
        _dark: "0 10px 50px -10px rgba(34,211,238,0.5)",
      },
    },
  },
  components: {
    Card: {
      baseStyle: {
        container: {
          ...glassSurface,
          borderRadius: "2xl",
          boxShadow: "none",
        },
      },
    },
    Badge: {
      baseStyle: {
        fontFamily: "mono",
        textTransform: "none",
        borderRadius: "full",
        paddingX: 2.5,
        backgroundColor: "rgba(167,139,250,0.12)",
        color: "primary",
        borderWidth: "1px",
        borderColor: "border",
      },
    },
    Tooltip: {
      baseStyle: {
        fontFamily: "mono",
        fontSize: "xs",
        borderRadius: "md",
        borderWidth: "1px",
        borderColor: "border",
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderColor: "border",
            backgroundColor: "card",
            _focusVisible: { borderColor: "accent", boxShadow: "0 0 0 1px var(--chakra-colors-accent)" },
          },
        },
      },
    },
    Textarea: {
      variants: {
        outline: {
          borderColor: "border",
          backgroundColor: "card",
          _focusVisible: { borderColor: "accent", boxShadow: "0 0 0 1px var(--chakra-colors-accent)" },
        },
      },
    },
    Modal: {
      baseStyle: {
        dialog: { ...glassSurface, backgroundColor: "background", borderRadius: "2xl" },
        overlay: { backdropFilter: "blur(6px)" },
      },
    },
    Drawer: {
      baseStyle: {
        dialog: { backgroundColor: "background", borderLeftWidth: "1px", borderColor: "border" },
        overlay: { backdropFilter: "blur(6px)" },
      },
    },
  },
});
