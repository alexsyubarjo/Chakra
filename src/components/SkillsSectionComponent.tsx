import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container, Flex, Grid, GridItem, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { FaCode, FaPencilRuler, FaShieldAlt } from "react-icons/fa";
import { SectionDescription, SectionSubtitle, SectionTitle, SkillCard, TerminalPrompt, TerminalWindow } from "@/fragments";
import { skillList, toolList, securityToolList } from "@/constants";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

function SkillsSectionComponent(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="skills"
      width="100vw"
      paddingTop="7.5rem"
      paddingBottom="1rem"
    >
      {/* Skills Section Title */}
      <SectionTitle title="My Skills" />

      {/* Skills Section Content */}
      <Container
        as={motion.div}
        variants={staggeredContainer(0.1, 0.1)}
        viewport={{ once: true, amount: 0.25 }}
        initial="hidden"
        whileInView="show"
        marginTop={{ base: "1rem", lg: "2.5rem" }}
        maxWidth={{ base: "container.lg", xl: "75rem" }}
      >
        <Grid
          templateColumns={{ base: "1fr", lg: "70% 25%" }}
          gap={{ base: 10, lg: "5%" }}
        >
          {/* Skills Section Tech Stack & Tools Content */}
          <GridItem
            as={motion.div}
            variants={fadeInTransition("right", "tween", 0, 1)}
            width={{ base: "90%", lg: "100%" }}
            marginX={{ base: "auto", lg: 0 }}
            order={{ base: 2, lg: 1 }}
          >
            <TerminalWindow
              title="~/skills — htop"
              bodyProps={{ padding: { base: 5, md: 8 } }}
            >
            <Box
              marginBottom={4}
              textAlign="start"
            >
              <TerminalPrompt
                command="ls --skills --all"
                path="~/skills"
              />
            </Box>
            {/* Skills Section Tech Stack & Tools Tabs */}
            <Tabs
              align="center"
              variant="unstyled"
            >
              <TabList
                marginBottom={6}
                width="fit-content"
              >
                <Tab
                  fontFamily="mono"
                  fontWeight="medium"
                  fontSize={{ base: "0.85em", lg: "0.95em" }}
                  color="secondary"
                  borderRadius="md"
                  _selected={{ color: "accent", backgroundColor: "rgba(34,211,238,0.08)", borderWidth: "1px", borderColor: "border" }}
                  columnGap={2}
                >
                  <FaCode />
                  Tech Stack
                </Tab>
                <Tab
                  fontFamily="mono"
                  fontWeight="medium"
                  fontSize={{ base: "0.85em", lg: "0.95em" }}
                  color="secondary"
                  borderRadius="md"
                  _selected={{ color: "accent", backgroundColor: "rgba(34,211,238,0.08)", borderWidth: "1px", borderColor: "border" }}
                  columnGap={2}
                >
                  <FaPencilRuler />
                  Tools
                </Tab>
                <Tab
                  fontFamily="mono"
                  fontWeight="medium"
                  fontSize={{ base: "0.85em", lg: "0.95em" }}
                  color="secondary"
                  borderRadius="md"
                  _selected={{ color: "accent", backgroundColor: "rgba(34,211,238,0.08)", borderWidth: "1px", borderColor: "border" }}
                  columnGap={2}
                >
                  <FaShieldAlt />
                  Security
                </Tab>
              </TabList>

              <TabPanels>
                {/* Skills Section Tech Stack Content */}
                <TabPanel>
                  <Grid
                    templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" }}
                    justifyContent="center"
                    gap={8}
                  >
                    {skillList.map(
                      ({ skillIcon, title, level, description }, index): React.ReactNode => (
                        <GridItem
                          as={motion.div}
                          variants={fadeInTransition("up", "tween", index * 0.1, 1.1)}
                          key={`Skills - ${index} : ${title}`}
                        >
                          <SkillCard
                            skillIcon={skillIcon}
                            title={title}
                            level={level}
                            description={description}
                          />
                        </GridItem>
                      )
                    )}
                  </Grid>
                </TabPanel>

                {/* Skills Section Tools Content */}
                <TabPanel>
                  <Grid
                    templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" }}
                    justifyContent="center"
                    gap={8}
                  >
                    {toolList.map(
                      ({ skillIcon, title, level, description }, index): React.ReactNode => (
                        <GridItem
                          as={motion.div}
                          variants={fadeInTransition("up", "tween", index * 0.1, 1.1)}
                          key={`Skills - ${index} : ${title}`}
                        >
                          <SkillCard
                            skillIcon={skillIcon}
                            title={title}
                            level={level}
                            description={description}
                          />
                        </GridItem>
                      )
                    )}
                  </Grid>
                </TabPanel>

                {/* Skills Section Security Tools Content */}
                <TabPanel>
                  <Grid
                    templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(4, 1fr)", xl: "repeat(5, 1fr)" }}
                    justifyContent="center"
                    gap={8}
                  >
                    {securityToolList.map(
                      ({ skillIcon, title, level, description }, index): React.ReactNode => (
                        <GridItem
                          as={motion.div}
                          variants={fadeInTransition("up", "tween", index * 0.1, 1.1)}
                          key={`Security - ${index} : ${title}`}
                        >
                          <SkillCard
                            skillIcon={skillIcon}
                            title={title}
                            level={level}
                            description={description}
                          />
                        </GridItem>
                      )
                    )}
                  </Grid>
                </TabPanel>
              </TabPanels>
            </Tabs>
            </TerminalWindow>
          </GridItem>

          {/* Skills Section Subtitle & Description */}
          <GridItem
            as={motion.div}
            variants={fadeInTransition("left", "tween", 0.1, 1.1)}
            order={{ base: 1, lg: 2 }}
          >
            <Flex
              height="100%"
              width="100%"
              direction="column"
              justifyContent="center"
              alignItems="center"
              rowGap={{ base: 3, lg: 5 }}
            >
              <SectionSubtitle textAlign={{ lg: "end" }}>Tech Stack⚙️ Tools🛠️ & Security🛡️</SectionSubtitle>

              <SectionDescription textAlign={{ base: "center", lg: "end" }}>There are some tech stack, tools, and security pentesting tools that i&apos;ve learned and experienced</SectionDescription>
            </Flex>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}

export default SectionLayout(SkillsSectionComponent, "skills");
