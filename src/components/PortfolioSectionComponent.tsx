import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container, Flex, Grid, GridItem } from "@chakra-ui/react";
import { PortfolioCard, PrimaryButton, SectionDescription, SectionSubtitle, SectionTitle } from "@/fragments";
import { portfolioList } from "@/constants";
import { fadeInTransition, staggeredContainer, truncateList } from "@/utils";
import SectionLayout from "@/layouts/SectionLayout";
import type { Portfolio } from "@/types";

function PortfolioSectionComponent(): React.JSX.Element {
  const truncatedPortfolioList: Portfolio[] = truncateList(portfolioList, 0, 6);

  return (
    <Box
      as="section"
      id="portfolio"
      width="100vw"
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      {/* Portfolio Section Title */}
      <SectionTitle title="Portfolio" />

      {/* Portfolio Section Content */}
      <Container
        as={motion.div}
        variants={staggeredContainer(0.1, 0.1)}
        viewport={{ once: true }}
        initial="hidden"
        whileInView="show"
        maxWidth={{ base: "container.lg", lg: "75rem" }}
      >
        {/* Portfolio Section Subtitle & Description */}
        <Flex
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0.1, 1.1)}
          direction="column"
          rowGap={{ base: 3, lg: 5 }}
        >
          <SectionSubtitle>Selected projects</SectionSubtitle>
          <SectionDescription marginTop={3}>Things I built while learning front-end development. Each one links to a live preview.</SectionDescription>
        </Flex>

        {/* Portfolio Section Content Container */}
        <Grid
          as={motion.div}
          variants={fadeInTransition("left", "tween", 0, 1)}
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap={6}
          marginTop={10}
        >
          {truncatedPortfolioList.map(
            ({ title, imageThumbnail, description, livePreviewURL, repositoryURL, techStack }, index): React.ReactNode => (
              <GridItem
                as={motion.div}
                variants={fadeInTransition("up", "tween", index * 0.25, 1.1)}
                key={`${title} - ${index}`}
              >
                <PortfolioCard
                  title={title}
                  imageThumbnail={imageThumbnail}
                  description={description}
                  livePreviewURL={livePreviewURL}
                  repositoryURL={repositoryURL}
                  techStack={techStack}
                />
              </GridItem>
            )
          )}
        </Grid>

        <Flex
          as={motion.div}
          variants={fadeInTransition("up", "tween", 0.5, 1.1)}
          marginTop={10}
        >
          <PrimaryButton
            href="/portfolio"
            variant="outline"
          >
            all projects →
          </PrimaryButton>
        </Flex>
      </Container>
    </Box>
  );
}

export default SectionLayout(PortfolioSectionComponent, "portfolio");
