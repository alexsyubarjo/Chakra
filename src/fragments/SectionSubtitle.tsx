import * as React from "react";
import { Heading, type HeadingProps } from "@chakra-ui/react";

type SectionSubtitleProps = HeadingProps;

export default function SectionSubtitle({ children, ...props }: SectionSubtitleProps): React.JSX.Element {
  return (
    <Heading
      as="h3"
      fontSize={{ base: "1.15rem", lg: "1.35rem" }}
      color="text"
      textAlign={{ base: "start" }}
      _before={{
        content: '"## "',
        color: "secondary",
        fontWeight: "normal",
      }}
      {...props}
    >
      {children}
    </Heading>
  );
}
