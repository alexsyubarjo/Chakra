import * as React from "react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { Box, Button, Container, Flex, Grid, GridItem, Show, Text } from "@chakra-ui/react";
import { BsArrowDown, BsArrowUpRight } from "react-icons/bs";
import { FaDownload } from "react-icons/fa";
import { profileData } from "@/constants";
import { HomeImageBlob, PrimaryButton, TerminalCursor, TerminalPrompt, TerminalWindow } from "@/fragments";
import { web3Gradient } from "@/styles";
import { bouncingAnimation, slideInTransition, staggeredContainer, textVariantTransition, zoomInTransition } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

const scanLog: { text: string; color: string }[] = [
  { text: "Starting scan on 127.0.0.1 ...", color: "secondary" },
  { text: "22/tcp   open  ssh", color: "text" },
  { text: "80/tcp   open  http", color: "text" },
  { text: "443/tcp  open  https", color: "text" },
  { text: "[+] 0 vulnerabilities found", color: "#28c840" },
];

const gitLog: { hash: string; message: string }[] = [
  { hash: "a1f3c9e", message: "feat: ship new project" },
  { hash: "7b2d4f1", message: "fix: harden auth flow" },
  { hash: "e9c08aa", message: "chore: learn something new" },
];

function HomeSectionComponent(): React.JSX.Element {
  const { name, divisions, descriptions, pictures, CV, experiences } = profileData;

  return (
    <Box
      as="section"
      id="home"
      width="100vw"
      minHeight={{ base: "100%", xl: "100vh" }}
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
        paddingTop={{ base: "1rem", md: "2rem" }}
      >
        <Grid
          templateColumns={{ base: "1fr", lg: "1.15fr 1fr" }}
          gap={{ base: 10, lg: 12 }}
          alignItems="center"
        >
          {/* Main terminal: whoami */}
          <GridItem
            as={motion.div}
            variants={slideInTransition("left", "tween", 0.1, 1)}
          >
            <TerminalWindow
              title="nanda@portfolio: ~ — zsh"
              bodyProps={{ display: "flex", flexDirection: "column", rowGap: 4, padding: { base: 5, md: 8 } }}
            >
              <Box
                as={motion.div}
                variants={textVariantTransition(1.1)}
              >
                <TerminalPrompt command="whoami" />
                <Text
                  as="h1"
                  bgGradient={web3Gradient}
                  backgroundClip="text"
                  fontWeight="bold"
                  letterSpacing="-0.03em"
                  lineHeight="110%"
                  fontSize={{ base: "2.5rem", md: "3.25rem", lg: "4rem" }}
                  marginTop={2}
                >
                  {name}
                </Text>
              </Box>

              <Box
                as={motion.div}
                variants={textVariantTransition(1.2)}
              >
                <TerminalPrompt command="echo $ROLE" />
                <Flex
                  fontFamily="mono"
                  fontSize={{ base: "1rem", md: "1.2rem" }}
                  color="accent"
                  columnGap={2}
                  marginTop={1}
                >
                  <Box as="span">&gt;</Box>
                  <Typewriter options={{ strings: divisions, autoStart: true, loop: true }} />
                </Flex>
              </Box>

              <Box
                as={motion.div}
                variants={textVariantTransition(1.3)}
              >
                <TerminalPrompt command="cat bio.txt" />
                <Text
                  color="secondary"
                  fontSize={{ base: "0.95rem", md: "1rem" }}
                  marginTop={1}
                  maxWidth="32rem"
                >
                  {descriptions[0]}
                </Text>
              </Box>

              <Box
                as={motion.div}
                variants={textVariantTransition(1.4)}
              >
                <TerminalPrompt command="cat stats.json" />
                <Box
                  fontFamily="mono"
                  fontSize={{ base: "0.8rem", md: "0.9rem" }}
                  marginTop={1}
                  paddingLeft={2}
                >
                  <Text color="secondary">{"{"}</Text>
                  {experiences.map(
                    ({ number, title }, index): React.ReactNode => (
                      <Text
                        key={title}
                        paddingLeft={4}
                      >
                        <Text
                          as="span"
                          color="primary"
                        >
                          &quot;{title}&quot;
                        </Text>
                        <Text
                          as="span"
                          color="secondary"
                        >
                          :{" "}
                        </Text>
                        <Text
                          as="span"
                          color="#febc2e"
                        >
                          &quot;{number}+&quot;
                        </Text>
                        {index < experiences.length - 1 && (
                          <Text
                            as="span"
                            color="secondary"
                          >
                            ,
                          </Text>
                        )}
                      </Text>
                    )
                  )}
                  <Text color="secondary">{"}"}</Text>
                </Box>
              </Box>

              <Flex
                as={motion.div}
                variants={zoomInTransition(1.5, 0.75)}
                wrap="wrap"
                gap={4}
                marginTop={2}
              >
                <PrimaryButton
                  href={CV}
                  target="_blank"
                  variant="solid"
                  size="lg"
                  paddingX={{ base: "6", lg: "8" }}
                  fontFamily="mono"
                  rightIcon={<FaDownload />}
                  download
                >
                  ./download_cv.sh
                </PrimaryButton>

                <PrimaryButton
                  href="/#portfolio"
                  variant="outline"
                  size="lg"
                  paddingX={{ base: "6", lg: "8" }}
                  fontFamily="mono"
                  rightIcon={<BsArrowUpRight />}
                >
                  ls ~/projects
                </PrimaryButton>
              </Flex>

              <TerminalPrompt
                command=""
                cursor
              />
            </TerminalWindow>
          </GridItem>

          {/* Side terminals + avatar */}
          <GridItem
            as={motion.div}
            variants={slideInTransition("right", "tween", 0.1, 1)}
            position="relative"
            display="flex"
            flexDirection="column"
            alignItems="center"
            rowGap={5}
          >
            <TerminalWindow
              title="~/avatar.png — preview"
              width="100%"
              bodyProps={{ display: "flex", justifyContent: "center", padding: { base: 2, md: 4 } }}
            >
              <HomeImageBlob image={pictures[0]} />
            </TerminalWindow>

            <Grid
              width="100%"
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={5}
            >
              <TerminalWindow
                title="nmap — scan"
                bodyProps={{ padding: 4 }}
              >
                <TerminalPrompt
                  command="nmap -sV localhost"
                  path="~/sec"
                />
                <Box
                  fontFamily="mono"
                  fontSize="0.72rem"
                  marginTop={2}
                >
                  {scanLog.map(
                    ({ text, color }): React.ReactNode => (
                      <Text
                        key={text}
                        color={color}
                      >
                        {text}
                      </Text>
                    )
                  )}
                </Box>
              </TerminalWindow>

              <TerminalWindow
                title="git — log"
                bodyProps={{ padding: 4 }}
              >
                <TerminalPrompt
                  command="git log --oneline"
                  path="~/dev"
                />
                <Box
                  fontFamily="mono"
                  fontSize="0.72rem"
                  marginTop={2}
                >
                  {gitLog.map(
                    ({ hash, message }): React.ReactNode => (
                      <Text key={hash}>
                        <Text
                          as="span"
                          color="#febc2e"
                        >
                          {hash}
                        </Text>{" "}
                        <Text
                          as="span"
                          color="text"
                        >
                          {message}
                        </Text>
                      </Text>
                    )
                  )}
                  <Text color="secondary">
                    (END)
                    <TerminalCursor />
                  </Text>
                </Box>
              </TerminalWindow>
            </Grid>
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
            marginTop={{ lg: "10", xl: "12" }}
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
              cd ./about
            </Button>
          </Flex>
        </Show>
      </Container>
    </Box>
  );
}

export default SectionLayout(HomeSectionComponent, "home");
