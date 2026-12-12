import * as React from "react";
import Link from "next/link";
import { Card, Flex, Image, Text } from "@chakra-ui/react";
import type { ContactCard } from "@/types";

type ContactCardProps = ContactCard;

export default function ContactCard({ title, contactVia, contactLink, cardIcon }: ContactCardProps): React.JSX.Element {
  return (
    <Card
      as={Link}
      href={contactLink}
      target="_blank"
      aria-label={`Contact via ${title}`}
      role="group"
      transition="border-color 150ms"
      _hover={{ borderColor: "text" }}
    >
      <Flex
        alignItems="center"
        columnGap={4}
        padding={4}
      >
        <Image
          src={cardIcon}
          alt=""
          boxSize={6}
          objectFit="contain"
        />

        <Flex
          direction="column"
          minWidth={0}
          flex={1}
        >
          <Text
            fontSize="xs"
            color="secondary"
          >
            {title.toLowerCase()}
          </Text>
          <Text
            fontSize="sm"
            noOfLines={1}
            wordBreak="break-all"
          >
            {contactVia}
          </Text>
        </Flex>

        <Text
          color="secondary"
          _groupHover={{ color: "primary" }}
        >
          ↗
        </Text>
      </Flex>
    </Card>
  );
}
