import * as React from "react";
import Link from "next/link";
import { Card, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { TerminalTitleBar } from "./TerminalWindow";
import type { Blog } from "@/types";

type BlogCardProps = Blog;

export default function BlogCard({ slug, title, description, thumbnailImage, categories, uploadedAt, author: { name } }: BlogCardProps): React.JSX.Element {
  const formattedUploadedAt: string = new Date(uploadedAt).toISOString().slice(0, 10);

  return (
    <Card
      as={Link}
      href={`/blog/${slug}`}
      role="group"
      height="100%"
      transition="border-color 150ms"
      _hover={{ borderColor: "secondary" }}
    >
      <TerminalTitleBar
        title={`~/blog/${slug}.md`}
        meta={formattedUploadedAt}
      />

      <Image
        src={thumbnailImage}
        alt=""
        width="100%"
        height="12rem"
        objectFit="cover"
        borderBottomWidth="1px"
        borderColor="border"
      />

      <Flex
        direction="column"
        rowGap={3}
        padding={5}
        flex={1}
      >
        <Text
          fontSize="xs"
          color="secondary"
        >
          {categories.map(({ name: category }) => `#${category.toLowerCase()}`).join(" ")}
        </Text>

        <Heading
          as="h4"
          fontSize="lg"
          _groupHover={{ color: "primary" }}
        >
          {title}
        </Heading>

        <Text
          color="secondary"
          fontSize="sm"
          noOfLines={2}
        >
          {description[0]}
        </Text>

        <Text
          marginTop="auto"
          paddingTop={2}
          fontSize="xs"
          color="secondary"
        >
          by {name}
        </Text>
      </Flex>
    </Card>
  );
}
