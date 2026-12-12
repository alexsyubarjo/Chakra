import { extendTheme, type ThemeConfig } from "@chakra-ui/react";
import { accentColor, backgroundColor, borderColor, cardBackgroundColor, fonts, primaryColor, promptColor, secondaryColor, styles, textColor } from "@/styles";
import type { ThemeColor } from "@/types";

export const colors: ThemeColor = {
  primary: primaryColor,
  accent: accentColor,
  secondary: secondaryColor,
  background: backgroundColor,
  text: textColor,
  card: cardBackgroundColor,
  border: borderColor,
  prompt: promptColor,
};

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

// Flat, square surface used by panes and cards.
export const paneSurface = {
  backgroundColor: "transparent",
  borderWidth: "1px",
  borderColor: "border",
  borderRadius: "none",
};

export const chakraThemes = extendTheme({
  config,
  fonts,
  styles,
  radii: {
    none: "0",
    sm: "0",
    base: "0",
    md: "0",
    lg: "0",
    xl: "0",
    "2xl": "0",
    "3xl": "0",
  },
  semanticTokens: {
    colors,
  },
  components: {
    Card: {
      baseStyle: {
        container: {
          ...paneSurface,
          boxShadow: "none",
        },
      },
    },
    Heading: {
      baseStyle: {
        fontWeight: "600",
        letterSpacing: "-0.01em",
      },
    },
    Badge: {
      baseStyle: {
        textTransform: "none",
        fontWeight: "normal",
        borderRadius: "none",
        paddingX: 1.5,
        backgroundColor: "transparent",
        color: "secondary",
        borderWidth: "1px",
        borderColor: "border",
      },
    },
    Tooltip: {
      baseStyle: {
        fontSize: "xs",
        borderRadius: "none",
        borderWidth: "1px",
        borderColor: "border",
        boxShadow: "none",
      },
    },
    Input: {
      variants: {
        outline: {
          field: {
            borderRadius: "none",
            borderColor: "border",
            backgroundColor: "background",
            _focusVisible: { borderColor: "primary", boxShadow: "none" },
          },
        },
      },
    },
    Textarea: {
      variants: {
        outline: {
          borderRadius: "none",
          borderColor: "border",
          backgroundColor: "background",
          _focusVisible: { borderColor: "primary", boxShadow: "none" },
        },
      },
    },
    Modal: {
      baseStyle: {
        dialog: { ...paneSurface, backgroundColor: "background", boxShadow: "none" },
      },
    },
    Drawer: {
      baseStyle: {
        dialog: { backgroundColor: "background" },
      },
    },
  },
});
