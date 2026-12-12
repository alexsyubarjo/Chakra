import * as React from "react";
import { motion } from "framer-motion";
import NextLink from "next/link";
import { Box, Flex, Link, Text } from "@chakra-ui/react";
import { navigationLinkList, profileData, socialMediaList } from "@/constants";
import { TerminalPrompt } from "@/fragments";
import { fadeInTransition, staggeredContainer, textVariantTransition } from "@/utils";

export default function FooterComponent(): React.JSX.Element {
  const { name, divisions } = profileData;

  const footerCopyrightText: string = `© 2023 Created by ${name}. All right reserved`;

  return (
    <Flex
      as={motion.footer}
      variants={staggeredContainer(0.1, 0.1)}
      viewport={{ once: true, amount: 0.25 }}
      initial="hidden"
      whileInView="show"
      width="100vw"
      paddingY="16"
      textAlign="center"
      position="relative"
      backgroundColor="card"
      backdropFilter="blur(16px)"
      borderTopWidth="1px"
      borderColor="border"
      _before={{
        content: '""',
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: "1px",
        bgGradient: "linear(to-r, transparent, #22d3ee, #a78bfa, #f472b6, transparent)",
      }}
      transition="all 300ms"
      direction="column"
      alignItems="center"
      rowGap="16"
    >
      {/* Footer Heading Container */}
      <Flex
        direction="column"
        rowGap="4"
      >
        <TerminalPrompt command="neofetch --short" />

        {/* Footer Heading Name */}
        <Text
          as={motion.h3}
          variants={textVariantTransition(1)}
          bgGradient="linear(to-r, #22d3ee, #a78bfa, #f472b6)"
          backgroundClip="text"
          fontWeight="bold"
          fontSize="2rem"
          letterSpacing="0.025em"
        >
          {name}
        </Text>

        {/* Footer Heading Division */}
        <Text
          as={motion.h4}
          variants={textVariantTransition(1.1)}
          color="secondary"
          fontFamily="mono"
          fontWeight="medium"
          fontSize="1.1rem"
        >
          {divisions[0]}🧑‍💻
        </Text>
      </Flex>

      {/* Footer Link List */}
      <Flex
        wrap="wrap"
        direction={{ base: "column", lg: "row" }}
        rowGap={{ base: "8", lg: 0 }}
        columnGap={{ base: 0, lg: "8" }}
      >
        {navigationLinkList.map(
          ({ title, href }, index): React.ReactNode => (
            <Link
              as={NextLink}
              key={`#${title} - ${index}`}
              href={`#${href}`}
              color="text"
              fontWeight="normal"
              fontSize="1rem"
              _hover={{
                color: "accent",
                textDecoration: "none",
              }}
            >
              <Text
                as={motion.div}
                variants={fadeInTransition("up", "tween", index * 0.1, 1.2)}
              >
                {title}
              </Text>
            </Link>
          )
        )}
      </Flex>

      {/* Footer Social Media Link List */}
      <Flex
        alignItems="center"
        columnGap="6"
      >
        {socialMediaList.map(
          ({ SocialMediaIcon, link }, index): React.ReactNode => (
            <Link
              key={`#${link} - ${index}`}
              href={link}
              target="_blank"
              aria-label="Social Media Button"
            >
              <Box
                as={motion.div}
                variants={fadeInTransition("up", "tween", index * 0.1, 1.2)}
                color="primary"
                backgroundColor="card"
                padding="3"
                borderRadius="xl"
                borderWidth="1px"
                borderColor="border"
                transition="all 300ms"
                _hover={{
                  color: "accent",
                  borderColor: "accent",
                  boxShadow: "glowCyan",
                  transform: "translateY(-3px)",
                }}
              >
                <SocialMediaIcon />
              </Box>
            </Link>
          )
        )}
      </Flex>

      {/* Footer Copyright Text */}
      <Text
        as={motion.span}
        variants={textVariantTransition(1.3)}
        color="secondary"
        fontFamily="mono"
        fontSize="12px"
        fontWeight="normal"
      >
        [process exited with code 0] · {footerCopyrightText}
      </Text>
    </Flex>
  );
}
