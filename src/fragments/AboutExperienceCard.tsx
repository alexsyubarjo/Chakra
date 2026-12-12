import * as React from "react";
import { Card, CardBody, Flex, Heading, Text } from "@chakra-ui/react";
import { web3Gradient } from "@/styles";
import { TerminalTitleBar } from "./TerminalWindow";
import type { Experience } from "@/types";

type AboutExperienceCardProps = Experience;

export default function AboutExperienceCard({ number, title }: AboutExperienceCardProps): React.JSX.Element {
  return (
    <Card
      overflow="hidden"
      transition="all 300ms"
      width={{ base: "17.5rem", md: "22.5rem", lg: "100%" }}
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "primary",
        boxShadow: "glow",
      }}
    >
      <TerminalTitleBar title={`stat_${number}`} />

      <CardBody>
        <Flex
          direction="column"
          textAlign="center"
          rowGap={2}
        >
          <Heading
            bgGradient={web3Gradient}
            backgroundClip="text"
            fontSize={{ base: "2.25rem", lg: "2.25rem" }}
            letterSpacing="-0.02em"
          >
            {number}+
          </Heading>

          <Text
            fontFamily="mono"
            fontSize="sm"
            color="secondary"
          >
            {title}
          </Text>
        </Flex>
      </CardBody>
    </Card>
  );
}
