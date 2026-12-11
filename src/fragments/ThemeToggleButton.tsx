import * as React from "react";
import { Box, type ColorMode } from "@chakra-ui/react";
import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";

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
      padding="0.85rem"
      color="accent"
      backgroundColor="card"
      backdropFilter="blur(12px)"
      borderWidth="1px"
      borderColor="border"
      borderRadius="full"
      transition="all 300ms"
      _hover={{ borderColor: "accent", boxShadow: "glowCyan", transform: "rotate(20deg)" }}
      onClick={toggleColorMode}
    >
      {colorMode === "light" ? <BsMoonStarsFill /> : <BsSunFill />}
    </Box>
  );
}
