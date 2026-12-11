import * as React from "react";
import { Box, Heading, Text } from "@chakra-ui/react";
import { web3Gradient } from "@/styles";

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
      {/* Mono "contract" tag */}
      <Text
        display="inline-flex"
        alignItems="center"
        columnGap={2}
        fontFamily="mono"
        fontSize="xs"
        letterSpacing="0.15em"
        textTransform="uppercase"
        color="accent"
        paddingX={3}
        paddingY={1}
        borderRadius="full"
        borderWidth="1px"
        borderColor="border"
        backgroundColor="card"
        backdropFilter="blur(10px)"
        marginBottom={4}
      >
        <Box
          as="span"
          width={1.5}
          height={1.5}
          borderRadius="full"
          backgroundColor="accent"
          boxShadow="0 0 8px currentColor"
        />
        0x{slug}
      </Text>

      <Heading
        as="h2"
        fontSize={{ base: "2.5em", lg: "3.25em" }}
        fontWeight="bold"
        letterSpacing="-0.02em"
        bgGradient={web3Gradient}
        backgroundClip="text"
      >
        {title}
      </Heading>
    </Box>
  );
}
