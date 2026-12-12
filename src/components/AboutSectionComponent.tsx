import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Box, Container, Flex, Grid, GridItem, Text } from "@chakra-ui/react";
import { AboutExperienceCard, PrimaryButton, SectionTitle, TerminalSession, TerminalWindow } from "@/fragments";
import { profileData } from "@/constants";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

function AboutSectionComponent(): React.JSX.Element {
  const { name, pictures, region, divisions, descriptions, experiences } = profileData;

  return (
    <Box
      as="section"
      id="about"
      width="100vw"
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      <SectionTitle title="About Me" />

      <Container
        as={motion.div}
        variants={staggeredContainer(0.05, 0.05)}
        viewport={{ once: true, amount: 0.2 }}
        initial="hidden"
        whileInView="show"
        maxWidth={{ base: "container.lg", xl: "75rem" }}
      >
        <Grid
          gap={{ base: 8, lg: 6 }}
          templateColumns={{ base: "1fr", lg: "1fr 1.6fr" }}
        >
          <GridItem
            as={motion.div}
            variants={fadeInTransition("up", "tween", 0, 0.4)}
          >
            <TerminalWindow
              title="portrait.jpg"
              height="100%"
              bodyProps={{ padding: 2, height: "100%" }}
            >
              <Box
                position="relative"
                width="100%"
                height={{ base: "24rem", lg: "100%" }}
                minHeight={{ lg: "28rem" }}
                overflow="hidden"
              >
                <Image
                  src={pictures[1]}
                  alt={name}
                  fill
                  sizes="(min-width: 992px) 28rem, 100vw"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              </Box>
            </TerminalWindow>
          </GridItem>

          <GridItem
            as={motion.div}
            variants={fadeInTransition("up", "tween", 0.1, 0.4)}
            display="flex"
            flexDirection="column"
            rowGap={8}
          >
            <TerminalWindow
              title="README.md"
              bodyProps={{ padding: { base: 5, md: 8 } }}
            >
              <TerminalSession
                command="cat README.md"
                path="~/about"
              >

              <Text
                as="h3"
                fontSize={{ base: "1.25rem", lg: "1.5rem" }}
                fontWeight="600"
                marginTop={5}
              >
                # {name}
              </Text>

              <Text
                color="secondary"
                fontSize="sm"
                marginTop={1}
              >
                {divisions.join(" · ").toLowerCase()} — {region.toLowerCase()}
              </Text>

              <Text
                marginTop={5}
                maxWidth="40rem"
              >
                {descriptions[1]}
              </Text>
              </TerminalSession>
            </TerminalWindow>

            <Grid
              templateColumns={{ base: "1fr", sm: "repeat(3, 1fr)" }}
              gap={{ base: 6, sm: 4 }}
            >
              {experiences.map(
                ({ number, title }): React.ReactNode => (
                  <AboutExperienceCard
                    key={title}
                    number={number}
                    title={title}
                  />
                )
              )}
            </Grid>

            <Flex>
              <PrimaryButton
                href="/#contact"
                variant="outline"
              >
                get in touch →
              </PrimaryButton>
            </Flex>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}

export default SectionLayout(AboutSectionComponent, "about");
