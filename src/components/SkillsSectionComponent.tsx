import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container, Grid, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { SectionDescription, SectionSubtitle, SectionTitle, SkillCard, TerminalSession, TerminalWindow } from "@/fragments";
import { skillList, toolList, securityToolList } from "@/constants";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";
import type { Skill } from "@/types";

const skillGroups: { label: string; items: Skill[] }[] = [
  { label: "tech-stack", items: skillList },
  { label: "tools", items: toolList },
  { label: "security", items: securityToolList },
];

function SkillsSectionComponent(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="skills"
      width="100vw"
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      <SectionTitle title="My Skills" />

      <Container
        as={motion.div}
        variants={staggeredContainer(0.05, 0.05)}
        viewport={{ once: true, amount: 0.1 }}
        initial="hidden"
        whileInView="show"
        maxWidth={{ base: "container.lg", xl: "75rem" }}
      >
        <Box
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0, 0.4)}
          marginBottom={10}
        >
          <SectionSubtitle>Tech stack, tools &amp; security</SectionSubtitle>
          <SectionDescription marginTop={3}>The languages, frameworks and security tooling I&apos;ve learned and used. Hover a row for a short description.</SectionDescription>
        </Box>

        <Tabs
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0.1, 0.4)}
          variant="unstyled"
          isLazy
        >
          <TabList
            columnGap={2}
            marginBottom={6}
            flexWrap="wrap"
          >
            {skillGroups.map(
              ({ label, items }): React.ReactNode => (
                <Tab
                  key={label}
                  fontSize="sm"
                  paddingX={3}
                  paddingY={1}
                  color="secondary"
                  borderWidth="1px"
                  borderColor="border"
                  _hover={{ color: "text" }}
                  _selected={{ color: "background", backgroundColor: "text", borderColor: "text" }}
                >
                  {label} ({items.length})
                </Tab>
              )
            )}
          </TabList>

          <TabPanels>
            {skillGroups.map(
              ({ label, items }): React.ReactNode => (
                <TabPanel
                  key={label}
                  padding={0}
                >
                  <TerminalWindow
                    title={`~/skills/${label}`}
                    meta={`${items.length} items`}
                    bodyProps={{ paddingX: { base: 4, md: 6 }, paddingY: 4 }}
                  >
                    <TerminalSession
                      command={`ls -l ~/skills/${label}`}
                      outputProps={{ marginTop: 3 }}
                    >
                    <Grid
                      templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
                      columnGap={10}
                    >
                      {items.map(
                        (skill): React.ReactNode => (
                          <SkillCard
                            key={skill.title}
                            {...skill}
                          />
                        )
                      )}
                    </Grid>
                    </TerminalSession>
                  </TerminalWindow>
                </TabPanel>
              )
            )}
          </TabPanels>
        </Tabs>
      </Container>
    </Box>
  );
}

export default SectionLayout(SkillsSectionComponent, "skills");
