import * as React from "react";
import { Box, Card, Flex, Heading, Image, Link, Skeleton, Text } from "@chakra-ui/react";
import { truncateList } from "@/utils";
import { TerminalTitleBar } from "./TerminalWindow";
import type { Portfolio, TechStack } from "@/types";

type PortfolioCardProps = Portfolio;

export default function PortfolioCard({ title, imageThumbnail, description, livePreviewURL, repositoryURL, techStack }: PortfolioCardProps): React.JSX.Element {
  const truncatedTechStackList: TechStack[] = truncateList(techStack, 0, 4);
  const slug: string = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <Card
      role="group"
      height="100%"
      transition="border-color 150ms"
      _hover={{ borderColor: "secondary" }}
    >
      <TerminalTitleBar
        title={`~/projects/${slug}`}
        meta={techStack.length ? `${techStack.length} deps` : undefined}
      />

      <Link
        href={livePreviewURL}
        target="_blank"
        display="block"
        borderBottomWidth="1px"
        borderColor="border"
        overflow="hidden"
        aria-label={`Open ${title}`}
      >
        <Image
          src={imageThumbnail}
          alt={`${title} screenshot`}
          fallback={<Skeleton height="13rem" />}
          width="100%"
          height="13rem"
          objectFit="cover"
          objectPosition="top"
          transition="transform 300ms"
          _groupHover={{ transform: "scale(1.02)" }}
        />
      </Link>

      <Flex
        direction="column"
        rowGap={3}
        padding={5}
        flex={1}
      >
        <Heading
          as="h4"
          fontSize="lg"
        >
          {title}
        </Heading>

        <Text
          noOfLines={3}
          fontSize="sm"
          color="secondary"
        >
          {description}
        </Text>

        <Text
          fontSize="xs"
          color="secondary"
        >
          {truncatedTechStackList.map(({ tech }) => tech.toLowerCase()).join(" · ")}
        </Text>

        <Flex
          columnGap={4}
          marginTop="auto"
          paddingTop={2}
          fontSize="sm"
        >
          {livePreviewURL && (
            <Link
              href={livePreviewURL}
              target="_blank"
              color="primary"
              _hover={{ textDecoration: "underline" }}
            >
              live ↗
            </Link>
          )}
          {repositoryURL && (
            <Link
              href={repositoryURL}
              target="_blank"
              color="secondary"
              _hover={{ color: "text", textDecoration: "underline" }}
            >
              source ↗
            </Link>
          )}
          <Box flex={1} />
        </Flex>
      </Flex>
    </Card>
  );
}
