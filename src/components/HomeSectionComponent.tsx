import * as React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { Box, Button, Container, Flex, Grid, GridItem, Show, Text } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { BsArrowDown, BsArrowUpRight } from "react-icons/bs";
import { FaDownload } from "react-icons/fa";
import { profileData } from "@/constants";
import { HomeImageBlob, PrimaryButton } from "@/fragments";
import { bouncingAnimation, slideInTransition, staggeredContainer, textVariantTransition, zoomInTransition } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`;

function HomeSectionComponent(): React.JSX.Element {
  const { name, divisions, descriptions, pictures, CV, experiences } = profileData;

  const heroStats: { label: string; value: string }[] = experiences.slice(0, 3).map(({ number, title }) => ({ label: title, value: `${number}+` }));

  return (
    <Box
      as="section"
      id="home"
      width="100vw"
      height={{ base: "100%", xl: "100vh" }}
      paddingTop="7.5rem"
      paddingBottom="1rem"
    >
      {/* Home Section Container */}
      <Container
        as={motion.div}
        variants={staggeredContainer(0.1, 0.1)}
        viewport={{ once: true, amount: 0.25 }}
        whileInView="show"
        initial="hidden"
        maxWidth={{ base: "container.lg", xl: "75rem" }}
        paddingX={{ base: "4", xl: 0 }}
        paddingTop={{ base: "1rem", md: "2rem", lg: "4rem" }}
      >
        <Grid templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}>
          {/* Home Section Text Info Content */}
          <GridItem
            as={motion.div}
            variants={slideInTransition("left", "tween", 0.1, 1)}
            display="flex"
            flexDirection="column"
            paddingY={{ base: "1rem", md: "2rem", lg: "4rem" }}
            alignItems={{ base: "center", lg: "start" }}
            textAlign={{ base: "center", lg: "start" }}
          >
            <Flex
              as={motion.span}
              variants={textVariantTransition(1.1)}
              alignItems="center"
              columnGap={2}
              fontFamily="mono"
              fontSize="0.8rem"
              color="accent"
              paddingX={3.5}
              paddingY={1.5}
              borderRadius="full"
              borderWidth="1px"
              borderColor="border"
              backgroundColor="card"
              backdropFilter="blur(12px)"
            >
              <Box
                as="span"
                width={2}
                height={2}
                borderRadius="full"
                backgroundColor="#22c55e"
                boxShadow="0 0 10px #22c55e"
                animation={`${pulse} 1.6s ease-in-out infinite`}
              />
              gm 👋 · available for hire
            </Flex>

            <Text
              as={motion.h1}
              variants={textVariantTransition(1.2)}
              bgGradient="linear(to-r, #22d3ee, #a78bfa, #f472b6)"
              backgroundClip="text"
              fontWeight="bold"
              letterSpacing="-0.03em"
              lineHeight="110%"
              fontSize={{ base: "2.75rem", md: "3.5rem", lg: "4.5rem" }}
              marginTop="5"
              marginBottom="4"
              maxWidth="85%"
            >
              {name}
            </Text>

            <Text
              as={motion.h2}
              variants={textVariantTransition(1.3)}
              color="text"
              fontFamily="mono"
              fontWeight="medium"
              fontSize="1.25rem"
              marginBottom="6"
              display="flex"
              columnGap={2}
            >
              <Box
                as="span"
                color="accent"
              >
                &gt;
              </Box>
              <Typewriter options={{ strings: divisions, autoStart: true, loop: true }} />
            </Text>

            <Text
              as={motion.p}
              variants={textVariantTransition(1.4)}
              color="secondary"
              fontWeight="medium"
              fontSize="1rem"
              maxWidth="22.5rem"
              marginBottom="8"
            >
              {descriptions[0]}
            </Text>

            <Flex
              as={motion.div}
              variants={zoomInTransition(1.5, 0.75)}
              wrap="wrap"
              gap={4}
              justifyContent={{ base: "center", lg: "start" }}
            >
              <PrimaryButton
                href={CV}
                target="_blank"
                variant="solid"
                size="xl"
                borderRadius="0.5rem"
                paddingY="4"
                paddingX={{ base: "8", lg: "12" }}
                columnGap={2}
                rightIcon={<FaDownload />}
                download
              >
                Download CV
              </PrimaryButton>

              <PrimaryButton
                href="/#portfolio"
                variant="outline"
                size="xl"
                paddingY="4"
                paddingX={{ base: "8", lg: "10" }}
                rightIcon={<BsArrowUpRight />}
              >
                Explore Work
              </PrimaryButton>
            </Flex>

            {/* On-chain style stats */}
            <Flex
              as={motion.div}
              variants={zoomInTransition(1.6, 0.75)}
              marginTop={10}
              columnGap={{ base: 6, md: 10 }}
              fontFamily="mono"
            >
              {heroStats.map(
                ({ label, value }): React.ReactNode => (
                  <Flex
                    key={label}
                    direction="column"
                    rowGap={1}
                  >
                    <Text
                      fontSize="1.5rem"
                      fontWeight="bold"
                      color="text"
                    >
                      {value}
                    </Text>
                    <Text
                      fontSize="0.7rem"
                      letterSpacing="0.12em"
                      textTransform="uppercase"
                      color="secondary"
                      maxWidth="9rem"
                    >
                      {label}
                    </Text>
                  </Flex>
                )
              )}
            </Flex>
          </GridItem>

          {/* Home Section Profile Image */}
          <GridItem
            as={motion.div}
            variants={slideInTransition("right", "tween", 0.1, 1)}
            display="flex"
            flex="1"
            justifyContent="center"
            alignItems="center"
          >
            <HomeImageBlob image={pictures[0]} />
          </GridItem>
        </Grid>

        {/* Home Section Scroll Down Button */}
        <Show above="lg">
          <Flex
            as={motion.div}
            variants={slideInTransition("up", "tween", 0.2, 1.1)}
            viewport={{ once: true }}
            whileInView="show"
            initial="hidden"
            justifyContent="center"
            alignItems="center"
            marginTop={{ lg: "10", xl: "16" }}
            animation={`${bouncingAnimation} 1s ease-in-out infinite`}
          >
            <Button
              as="a"
              href="/#about"
              variant="link"
              color="secondary"
              fontFamily="mono"
              fontWeight="normal"
              fontSize="0.85rem"
              rightIcon={<BsArrowDown fontSize="1.1rem" />}
              _hover={{
                color: "accent",
              }}
            >
              scroll_to_explore()
            </Button>
          </Flex>
        </Show>
      </Container>
    </Box>
  );
}

export default SectionLayout(HomeSectionComponent, "home");
