import * as React from "react";
import { Box, type ColorMode } from "@chakra-ui/react";

type ThemeToggleButtonProps = {
  colorMode: ColorMode;
  toggleColorMode: () => void;
};

export default function ThemeToggleButton({ colorMode, toggleColorMode }: ThemeToggleButtonProps): React.JSX.Element {
  return (
    <Box
      as="button"
      role="button"
      aria-label="Theme Toggle Button"
      fontSize="xs"
      paddingX={2}
      paddingY={1}
      color="secondary"
      borderWidth="1px"
      borderColor="border"
      transition="color 120ms, border-color 120ms"
      _hover={{ color: "text", borderColor: "text" }}
      onClick={toggleColorMode}
    >
      {colorMode === "light" ? "[ dark ]" : "[ light ]"}
    </Box>
  );
}
