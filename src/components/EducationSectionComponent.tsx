import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container, Grid, Text } from "@chakra-ui/react";
import { AwardListItem, EducationListItem, SectionDescription, SectionSubtitle, SectionTitle, TerminalWindow } from "@/fragments";
import { awardList, educationList } from "@/constants";
import { fadeInTransition, staggeredContainer } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";

function EducationSectionComponent(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="educations"
      width="100vw"
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      <SectionTitle title="Educations" />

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
          <SectionSubtitle>Education &amp; awards</SectionSubtitle>
          <SectionDescription marginTop={3}>Formal education, certificates and recognition I&apos;ve received.</SectionDescription>
        </Box>

        <Grid
          templateColumns={{ base: "1fr", lg: "1fr 1.4fr" }}
          gap={{ base: 8, lg: 6 }}
          alignItems="start"
        >
          <TerminalWindow
            as={motion.div}
            variants={fadeInTransition("up", "tween", 0.05, 0.4)}
            title="~/education"
            meta={`${educationList.length}`}
          >
            <Text
              fontSize="sm"
              color="primary"
              marginBottom={1}
            >
              education/
            </Text>
            {educationList.map(
              ({ school, competence, years }, index): React.ReactNode => (
                <EducationListItem
                  key={`${school} - ${index}`}
                  school={school}
                  competence={competence}
                  years={years}
                  isLast={index === educationList.length - 1}
                />
              )
            )}
          </TerminalWindow>

          <TerminalWindow
            as={motion.div}
            variants={fadeInTransition("up", "tween", 0.1, 0.4)}
            title="~/awards"
            meta={`${awardList.length}`}
          >
            <Text
              fontSize="sm"
              color="primary"
              marginBottom={1}
            >
              awards/
            </Text>
            {awardList.map(
              ({ award, place, years }, index): React.ReactNode => (
                <AwardListItem
                  key={`${place} - ${index}`}
                  award={award}
                  place={place}
                  years={years}
                  isLast={index === awardList.length - 1}
                />
              )
            )}
          </TerminalWindow>
        </Grid>
      </Container>
    </Box>
  );
}

export default SectionLayout(EducationSectionComponent, "educations");
