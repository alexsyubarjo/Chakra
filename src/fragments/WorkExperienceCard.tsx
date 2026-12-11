import * as React from "react";
import Image from "next/image";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import { glassSurface } from "@/themes";
import type { WorkExperience } from "@/types";

type WorkExperienceCardProps = WorkExperience;

export default function WorkExperienceCard({ jobDesk, companyName, years, jobStatus, jobDescription, techStack }: WorkExperienceCardProps): React.JSX.Element {
  return (
    <Box
      {...glassSurface}
      position="relative"
      overflow="hidden"
      height={{ base: "100%", sm: "25rem" }}
      borderRadius="2xl"
      padding={10}
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        bgGradient: "linear(to-r, #22d3ee, #a78bfa, #f472b6)",
      }}
    >
      <Flex
        direction="column"
        rowGap={4}
      >
        <Flex
          direction="column"
          rowGap={2}
        >
          <Heading letterSpacing="-0.02em">{jobDesk}</Heading>
          <Text
            fontWeight="semibold"
            color="primary"
            display="inline-flex"
            columnGap={1}
          >
            {companyName}{" "}
            <Text
              as="span"
              color="secondary"
              fontWeight="medium"
            >
              {" "}
              | {jobStatus}
            </Text>
          </Text>
        </Flex>

        <Flex
          alignItems="center"
          columnGap={4}
          marginTop={2}
        >
          {techStack.map(
            (imageUrl, index): React.ReactNode => (
              <Image
                key={`${imageUrl} - ${index}`}
                src={imageUrl}
                alt="Tech Stack Icon"
                width={28}
                height={28}
              />
            )
          )}
        </Flex>

        <Text
          fontFamily="mono"
          fontSize="sm"
          color="accent"
        >
          ⛓ since {years}
        </Text>

        <Text
          textAlign="justify"
          color="secondary"
        >
          {jobDescription}
        </Text>
      </Flex>
    </Box>
  );
}
