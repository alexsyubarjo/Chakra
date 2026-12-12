import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container } from "@chakra-ui/react";
import { SectionDescription, SectionSubtitle, SectionTitle, TerminalSession, TerminalWindow, WorkExperienceCard } from "@/fragments";
import { workExperienceList } from "@/constants";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

function ExperienceSectionComponent(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="experiences"
      width="100vw"
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      <SectionTitle title="Experiences" />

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
          <SectionSubtitle>Work experience</SectionSubtitle>
          <SectionDescription marginTop={3}>Places I&apos;ve worked on web development and security.</SectionDescription>
        </Box>

        <TerminalWindow
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0.1, 0.4)}
          title="~/work — history"
          meta={`${workExperienceList.length} entries`}
          bodyProps={{ padding: { base: 5, md: 8 } }}
        >
          <TerminalSession
            command="cat ~/work/history.log"
            outputProps={{ marginTop: 6 }}
          >
          {workExperienceList.map(
            (experience, index): React.ReactNode => (
              <WorkExperienceCard
                key={`${experience.jobDesk} - ${index}`}
                {...experience}
              />
            )
          )}
          </TerminalSession>
        </TerminalWindow>
      </Container>
    </Box>
  );
}

export default SectionLayout(ExperienceSectionComponent, "experiences");
