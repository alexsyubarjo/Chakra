import * as React from "react";
import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import { navigationLinkList } from "@/constants";

type SectionTitleProps = {
  title: string;
};

// "02  My Skills ───────────" with the index taken from the nav order.
export default function SectionTitle({ title }: SectionTitleProps): React.JSX.Element {
  const index: number = navigationLinkList.findIndex(({ title: navTitle }) => title.toLowerCase().includes(navTitle.toLowerCase()));

  return (
    <Container
      maxWidth={{ base: "container.lg", xl: "75rem" }}
      marginBottom={{ base: 8, lg: 12 }}
    >
      <Flex
        alignItems="baseline"
        columnGap={4}
      >
        {index >= 0 && (
          <Text
            color="primary"
            fontSize="sm"
          >
            {String(index).padStart(2, "0")}
          </Text>
        )}

        <Heading
          as="h2"
          fontSize={{ base: "1.75rem", lg: "2.25rem" }}
          flexShrink={0}
        >
          {title}
        </Heading>

        <Box
          flex={1}
          height="1px"
          backgroundColor="border"
          alignSelf="center"
        />
      </Flex>
    </Container>
  );
}
