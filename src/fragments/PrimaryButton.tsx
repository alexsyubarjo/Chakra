import * as React from "react";
import Link from "next/link";
import { Button, type ButtonProps, type LinkProps } from "@chakra-ui/react";

type PrimaryButtonProps = ButtonProps & LinkProps;

export default function PrimaryButton({ variant, href, children, ...props }: PrimaryButtonProps): React.JSX.Element {
  const isSolid: boolean = variant === "solid";

  return (
    <Button
      as={href ? Link : "button"}
      href={href}
      variant={variant}
      position="relative"
      fontWeight="semibold"
      letterSpacing="0.01em"
      borderRadius="full"
      color={isSolid ? "white" : "text"}
      border="1px solid"
      borderColor={isSolid ? "transparent" : "border"}
      bgGradient={isSolid ? "linear(to-r, #7c3aed, #a855f7, #06b6d4)" : undefined}
      backgroundColor={isSolid ? undefined : "card"}
      backgroundSize="140% 100%"
      backdropFilter="blur(12px)"
      boxShadow={isSolid ? "glow" : "none"}
      transition="all 300ms"
      _hover={
        isSolid
          ? { backgroundPosition: "100% 0", transform: "translateY(-2px)", boxShadow: "glowCyan" }
          : { borderColor: "accent", color: "accent", transform: "translateY(-2px)", boxShadow: "glowCyan" }
      }
      _active={{ transform: "translateY(0)" }}
      {...props}
    >
      {children}
    </Button>
  );
}
