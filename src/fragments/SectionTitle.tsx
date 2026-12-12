import * as React from "react";
import { Box, Flex, Heading } from "@chakra-ui/react";
import { web3Gradient } from "@/styles";
import { TerminalPrompt } from "./TerminalWindow";

type SectionTitleProps = {
  title: string;
};

export default function SectionTitle({ title }: SectionTitleProps): React.JSX.Element {
  const slug: string = title.toLowerCase().replace(/\s+/g, "_");

  return (
    <Box
      textAlign="center"
      marginBottom={{ base: 6, lg: 10 }}
    >
      {/* Shell prompt */}
      <Flex
        display="inline-flex"
        paddingX={4}
        paddingY={1.5}
        borderRadius="md"
        borderWidth="1px"
        borderColor="border"
        backgroundColor="card"
        backdropFilter="blur(10px)"
        marginBottom={4}
      >
        <TerminalPrompt
          command={`cd ./${slug}`}
          cursor
        />
      </Flex>

      <Heading
        as="h2"
        fontFamily="mono"
        fontSize={{ base: "2.25em", lg: "3em" }}
        fontWeight="bold"
        letterSpacing="-0.02em"
      >
        <Box
          as="span"
          color="accent"
        >
          ~/
        </Box>
        <Box
          as="span"
          bgGradient={web3Gradient}
          backgroundClip="text"
        >
          {title}
        </Box>
      </Heading>
    </Box>
  );
}
