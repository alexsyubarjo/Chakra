import * as React from "react";
import Image from "next/image";
import { Flex, Grid, Text } from "@chakra-ui/react";
import type { WorkExperience } from "@/types";

type WorkExperienceCardProps = WorkExperience;

// One log entry: years on the left, role / company / description on the right.
export default function WorkExperienceCard({ jobDesk, companyName, years, jobStatus, jobDescription, techStack }: WorkExperienceCardProps): React.JSX.Element {
  return (
    <Grid
      templateColumns={{ base: "1fr", md: "11rem 1fr" }}
      gap={{ base: 2, md: 6 }}
      paddingY={6}
      borderBottomWidth="1px"
      borderColor="border"
      _last={{ borderBottomWidth: 0, paddingBottom: 0 }}
      _first={{ paddingTop: 0 }}
    >
      <Text
        fontSize="sm"
        color="primary"
      >
        {years}
      </Text>

      <Flex
        direction="column"
        rowGap={2}
      >
        <Text
          as="h4"
          fontSize="lg"
          fontWeight="600"
        >
          {jobDesk}
        </Text>

        <Text
          fontSize="sm"
          color="secondary"
        >
          {companyName} · {jobStatus.toLowerCase()}
        </Text>

        <Text
          maxWidth="44rem"
          marginTop={1}
        >
          {jobDescription}
        </Text>

        {techStack.length > 0 && (
          <Flex
            alignItems="center"
            columnGap={3}
            marginTop={2}
          >
            {techStack.map(
              (imageUrl, index): React.ReactNode => (
                <Image
                  key={`${imageUrl} - ${index}`}
                  src={imageUrl}
                  alt=""
                  width={20}
                  height={20}
                />
              )
            )}
          </Flex>
        )}
      </Flex>
    </Grid>
  );
}
