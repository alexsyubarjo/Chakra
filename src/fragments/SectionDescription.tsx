import * as React from "react";
import { Text, type TextProps } from "@chakra-ui/react";

type SectionDescriptionProps = TextProps;

export default function SectionDescription({ children, ...props }: SectionDescriptionProps): React.JSX.Element {
  return (
    <Text
      fontSize={{ base: "0.875rem", md: "0.9375rem" }}
      color="secondary"
      textAlign="start"
      maxWidth="40rem"
      {...props}
    >
      {children}
    </Text>
  );
}
