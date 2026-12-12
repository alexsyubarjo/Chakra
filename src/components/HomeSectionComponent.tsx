import * as React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { Box, Container, Flex, Grid, GridItem, Link, Text } from "@chakra-ui/react";
import { contactCardList, profileData } from "@/constants";
import { HomeImageBlob, PrimaryButton, TerminalPrompt, TerminalWindow } from "@/fragments";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

function HomeSectionComponent(): React.JSX.Element {
  const { name, region, divisions, descriptions, pictures, CV, experiences } = profileData;

  return (
    <Box
      as="section"
      id="home"
      width="100vw"
      paddingTop={{ base: "5rem", lg: "7rem" }}
      paddingBottom={{ base: "3rem", lg: "5rem" }}
    >
      <Container
        as={motion.div}
        variants={staggeredContainer(0.05, 0.05)}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="show"
        initial="hidden"
        maxWidth={{ base: "container.lg", xl: "75rem" }}
      >
        <Grid
          templateColumns={{ base: "1fr", lg: "1.6fr 1fr" }}
          gap={{ base: 8, lg: 6 }}
          alignItems="stretch"
        >
          <GridItem
            as={motion.div}
            variants={fadeInTransition("up", "tween", 0, 0.4)}
          >
            <TerminalWindow
              title="whoami"
              meta={region.toLowerCase()}
              height="100%"
              bodyProps={{ padding: { base: 5, md: 8 }, display: "flex", flexDirection: "column", rowGap: 6 }}
            >
              <Box>
                <TerminalPrompt command="whoami" />
                <Text
                  as="h1"
                  fontSize={{ base: "2.25rem", md: "3rem", lg: "3.5rem" }}
                  fontWeight="600"
                  lineHeight="1.1"
                  letterSpacing="-0.03em"
                  marginTop={3}
                >
                  {name}
                </Text>
                <Flex
                  color="primary"
                  fontSize={{ base: "1rem", md: "1.125rem" }}
                  marginTop={2}
                  columnGap={2}
                >
                  <Text as="span">&gt;</Text>
                  <Typewriter options={{ strings: divisions, autoStart: true, loop: true, cursor: "_" }} />
                </Flex>
              </Box>

              <Text
                color="secondary"
                maxWidth="34rem"
              >
                {descriptions[0]}
              </Text>

              {/* Real numbers from profile data, as a dotted-leader table */}
              <Box
                as="dl"
                maxWidth="26rem"
                fontSize="sm"
              >
                {experiences.map(
                  ({ number, title }): React.ReactNode => (
                    <Flex
                      key={title}
                      alignItems="baseline"
                      columnGap={2}
                    >
                      <Text
                        as="dt"
                        color="secondary"
                        flexShrink={0}
                      >
                        {title.toLowerCase()}
                      </Text>
                      <Box
                        flex={1}
                        borderBottom="1px dotted"
                        borderColor="border"
                        transform="translateY(-0.3em)"
                      />
                      <Text as="dd">{number}+</Text>
                    </Flex>
                  )
                )}
              </Box>

              <Flex
                wrap="wrap"
                gap={3}
              >
                <PrimaryButton
                  href={CV}
                  target="_blank"
                  variant="solid"
                  download
                >
                  download cv
                </PrimaryButton>

                <PrimaryButton
                  href="/#portfolio"
                  variant="outline"
                >
                  see projects →
                </PrimaryButton>
              </Flex>

              <Box marginTop="auto">
                <TerminalPrompt
                  command=""
                  cursor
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
              title="avatar.png"
              bodyProps={{ padding: 2 }}
            >
              <HomeImageBlob
                image={pictures[0]}
                alt={name}
              />
            </TerminalWindow>

            <TerminalWindow
              title="contact"
              bodyProps={{ padding: { base: 4, md: 5 } }}
            >
              <Flex
                direction="column"
                rowGap={1.5}
                fontSize="sm"
              >
                {contactCardList.map(
                  ({ title, contactVia, contactLink }): React.ReactNode => (
                    <Link
                      key={title}
                      href={contactLink}
                      target="_blank"
                      display="flex"
                      columnGap={3}
                      _hover={{ color: "primary", textDecoration: "none" }}
                    >
                      <Text
                        as="span"
                        color="secondary"
                        width="5.5rem"
                        flexShrink={0}
                      >
                        {title.toLowerCase()}
                      </Text>
                      <Text
                        as="span"
                        noOfLines={1}
                        wordBreak="break-all"
                      >
                        {contactVia}
                      </Text>
                    </Link>
                  )
                )}
              </Flex>
            </TerminalWindow>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}

export default SectionLayout(HomeSectionComponent, "home");
