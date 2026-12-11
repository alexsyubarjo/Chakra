import * as React from "react";
import { Heading, type HeadingProps } from "@chakra-ui/react";

type SectionSubtitleProps = HeadingProps;

export default function SectionSubtitle({ children, ...props }: SectionSubtitleProps): React.JSX.Element {
  return (
    <Heading
      as="h3"
      color="text"
      letterSpacing="-0.01em"
      textAlign={{ base: "center", lg: "start" }}
      _before={{
        content: '"// "',
        fontFamily: "mono",
        color: "accent",
        fontWeight: "normal",
      }}
      {...props}
    >
      {children}
    </Heading>
  );
}
