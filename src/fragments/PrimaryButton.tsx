import * as React from "react";
import Link from "next/link";
import { Button, type ButtonProps, type LinkProps } from "@chakra-ui/react";

type PrimaryButtonProps = ButtonProps & LinkProps;

// Square terminal button. Solid = inverted text block, outline = 1px box.
export default function PrimaryButton({ variant, href, children, ...props }: PrimaryButtonProps): React.JSX.Element {
  const isSolid: boolean = variant === "solid";

  return (
    <Button
      as={href ? Link : "button"}
      href={href}
      variant={variant}
      height="auto"
      paddingY={2.5}
      paddingX={5}
      fontWeight="500"
      fontSize="sm"
      borderRadius="none"
      border="1px solid"
      borderColor={isSolid ? "text" : "border"}
      color={isSolid ? "background" : "text"}
      backgroundColor={isSolid ? "text" : "transparent"}
      transition="background-color 120ms, color 120ms, border-color 120ms"
      _hover={
        isSolid
          ? { backgroundColor: "primary", borderColor: "primary", color: "background", textDecoration: "none" }
          : { borderColor: "text", textDecoration: "none" }
      }
      _active={{ transform: "none" }}
      {...props}
    >
      {children}
    </Button>
  );
}
