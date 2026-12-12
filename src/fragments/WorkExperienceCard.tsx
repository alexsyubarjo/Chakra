import * as React from "react";
import Image from "next/image";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import TerminalWindow, { TerminalPrompt } from "./TerminalWindow";
import type { WorkExperience } from "@/types";

type WorkExperienceCardProps = WorkExperience;

export default function WorkExperienceCard({ jobDesk, companyName, years, jobStatus, jobDescription, techStack }: WorkExperienceCardProps): React.JSX.Element {
  return (
    <TerminalWindow
      title={`~/work/${companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.log`}
      height={{ base: "100%", sm: "25rem" }}
      bodyProps={{ padding: { base: 6, md: 8 } }}
    >
      <Box marginBottom={4}>
        <TerminalPrompt
          command={`cat ${jobDesk.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.log`}
          path="~/work"
        />
      </Box>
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
    </TerminalWindow>
  );
}
