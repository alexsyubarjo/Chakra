import * as React from "react";
import Link from "next/link";
import { Card, CardBody, Flex, Heading, Image, Text } from "@chakra-ui/react";
import { TerminalTitleBar } from "./TerminalWindow";
import type { ContactCard } from "@/types";

type ContactCardProps = ContactCard;

export default function ContactCard({ title, contactVia, contactLink, cardIcon }: ContactCardProps): React.JSX.Element {
  return (
    <Card
      as={Link}
      href={contactLink}
      target="_blank"
      aria-label="Contact Card"
      role="group"
      aria-roledescription="group"
      overflow="hidden"
      transition="all 300ms"
      _hover={{
        borderColor: "accent",
        boxShadow: "glowCyan",
        transform: "translateY(-4px)",
      }}
    >
      <TerminalTitleBar title={`~/contact/${title.toLowerCase()}`} />

      <CardBody
        display="flex"
        alignItems="center"
        gap={6}
      >
        <Flex
          padding={3}
          borderRadius="xl"
          borderWidth="1px"
          borderColor="border"
          backgroundColor="rgba(167,139,250,0.08)"
          transition="all 300ms"
          _groupHover={{
            transform: "rotate(-8deg) scale(1.05)",
          }}
        >
          <Image
            src={cardIcon}
            alt="Contact Card Icon"
            boxSize={10}
            objectFit="contain"
          />
        </Flex>

        <Flex
          direction="column"
          rowGap={1.5}
        >
          <Heading size="md">{title}</Heading>
          <Text
            color="secondary"
            fontSize={{ base: "0.8em", md: "0.9em" }}
            maxWidth={{ base: "90%", md: "70%", lg: "100%" }}
          >
            {contactVia}
          </Text>
          <Text
            color="accent"
            fontFamily="mono"
            fontSize={{ base: "0.75em", md: "0.8em" }}
          >
            sendMessage() →
          </Text>
        </Flex>
      </CardBody>
    </Card>
  );
}
