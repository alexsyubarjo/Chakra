import * as React from "react";
import NextLink from "next/link";
import { Box, Container, Flex, Link, Text } from "@chakra-ui/react";
import { navigationLinkList, profileData, socialMediaList } from "@/constants";

export default function FooterComponent(): React.JSX.Element {
  const { name } = profileData;
  const year: number = new Date().getFullYear();

  return (
    <Box
      as="footer"
      width="100vw"
      borderTopWidth="1px"
      borderColor="border"
      fontSize="sm"
    >
      <Container
        maxWidth={{ base: "container.lg", xl: "75rem" }}
        paddingY={10}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          justifyContent="space-between"
          gap={8}
        >
          <Box>
            <Text fontWeight="600">{name}</Text>
            <Text
              color="secondary"
              marginTop={1}
            >
              © {year}
            </Text>
          </Box>

          <Flex
            as="nav"
            wrap="wrap"
            columnGap={5}
            rowGap={2}
            maxWidth="32rem"
          >
            {navigationLinkList.map(
              ({ title, href }): React.ReactNode => (
                <Link
                  as={NextLink}
                  key={href}
                  href={`/#${href}`}
                  color="secondary"
                  _hover={{ color: "text", textDecoration: "none" }}
                >
                  {title.toLowerCase()}
                </Link>
              )
            )}
          </Flex>

          <Flex
            columnGap={3}
            alignItems="start"
          >
            {socialMediaList
              .filter(({ link }) => link)
              .map(
                ({ SocialMediaIcon, link }): React.ReactNode => (
                  <Link
                    key={link}
                    href={link}
                    target="_blank"
                    aria-label="Social Media Button"
                    color="secondary"
                    _hover={{ color: "text" }}
                  >
                    <SocialMediaIcon />
                  </Link>
                )
              )}
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
