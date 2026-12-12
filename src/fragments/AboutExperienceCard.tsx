import * as React from "react";
import { Text } from "@chakra-ui/react";
import TerminalWindow from "./TerminalWindow";
import type { Experience } from "@/types";

type AboutExperienceCardProps = Experience;

export default function AboutExperienceCard({ number, title }: AboutExperienceCardProps): React.JSX.Element {
  return (
    <TerminalWindow bodyProps={{ padding: 4 }}>
      <Text
        fontSize="2rem"
        fontWeight="600"
        lineHeight="1"
      >
        {number}
        <Text
          as="span"
          color="primary"
        >
          +
        </Text>
      </Text>

      <Text
        fontSize="xs"
        color="secondary"
        marginTop={2}
      >
        {title.toLowerCase()}
      </Text>
    </TerminalWindow>
  );
}
