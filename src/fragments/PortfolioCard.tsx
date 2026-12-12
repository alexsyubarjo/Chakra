import * as React from "react";
import { Badge, Box, ButtonGroup, Card, CardBody, CardFooter, Center, Flex, Heading, Image, Link, Skeleton, Text } from "@chakra-ui/react";
import { BsFillEyeFill } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { truncateList } from "@/utils";
import PrimaryButton from "./PrimaryButton";
import { TerminalTitleBar } from "./TerminalWindow";
import type { Portfolio, TechStack } from "@/types";

type PortfolioCardProps = Portfolio;

export default function PortfolioCard({ title, imageThumbnail, description, livePreviewURL, repositoryURL, techStack }: PortfolioCardProps): React.JSX.Element {
  const truncatedTechStackList: TechStack[] = truncateList(techStack, 0, 3);

  return (
    <Card
      transition="all 300ms"
      role="group"
      overflow="hidden"
      _hover={{
        borderColor: "primary",
        boxShadow: "glow",
        transform: "translateY(-6px)",
      }}
    >
      <TerminalTitleBar title={`~/projects/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} />

      <CardBody
        display="flex"
        flexDirection="column"
        rowGap={4}
      >
        <Box
          borderRadius="xl"
          overflow="hidden"
          borderWidth="1px"
          borderColor="border"
          position="relative"
        >
          <Box
            height="full"
            width="full"
            position="absolute"
            top="-100%"
            left={0}
            bgGradient="linear(to-br, rgba(124,58,237,0.45), rgba(6,182,212,0.35))"
            backdropFilter="blur(0.75rem)"
            transition="all 300ms"
            _groupHover={{
              top: 0,
            }}
          >
            <Center
              height="full"
              width="full"
            >
              <Link
                href={repositoryURL}
                target="_blank"
                padding={3}
                backgroundColor="card"
                borderRadius="50%"
                aria-label="Github Button"
              >
                <FaGithub fontSize="1.5rem" />
              </Link>
            </Center>
          </Box>
          <Image
            src={imageThumbnail}
            alt="Project Preview Thumbail"
            transition="all 300ms"
            fallback={<Skeleton height="13rem" />}
            style={{
              objectFit: "cover",
              height: "100%",
              width: "100%",
            }}
          />
        </Box>

        <Heading
          as={Link}
          href={livePreviewURL}
          target="_blank"
          size="md"
          fontSize="1.5rem"
          transition="all 300ms"
          letterSpacing="-0.01em"
          _hover={{
            color: "accent",
            textDecoration: "none",
          }}
        >
          {title}
        </Heading>

        <Flex
          wrap="wrap"
          alignItems="center"
          gap={3}
        >
          {truncatedTechStackList.map(
            ({ tech, logo }, index): React.ReactNode => (
              <Badge
                key={`${tech} - ${index}`}
                display="flex"
                alignItems="center"
                columnGap={2}
                paddingY={1}
              >
                <Image
                  src={logo}
                  alt="Tech Stack Logo"
                  height={4}
                  width={4}
                />

                <Text>{tech}</Text>
              </Badge>
            )
          )}
        </Flex>

        <Text
          noOfLines={2}
          color="secondary"
        >
          {description}
        </Text>
      </CardBody>

      <CardFooter>
        <ButtonGroup>
          <PrimaryButton
            href={livePreviewURL}
            variant="solid"
            target="_blank"
            paddingX={{ base: 5 }}
            fontFamily="mono"
            fontSize="0.8rem"
            rightIcon={<BsFillEyeFill />}
          >
            npm run preview
          </PrimaryButton>
        </ButtonGroup>
      </CardFooter>
    </Card>
  );
}
