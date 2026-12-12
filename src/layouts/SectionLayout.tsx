import * as React from "react";
import { motion } from "framer-motion";
import { Box, Flex, Link, Show } from "@chakra-ui/react";
import { socialMediaList } from "@/constants";
import { staggeredContainer } from "@/utils";

export default function SectionLayout(MainSection: React.FunctionComponent, activeSectionIndicator: string = ""): (props: any) => React.JSX.Element {
  return function WrappedSection(props: any): React.JSX.Element {
    return (
      <Box
        as={motion.div}
        variants={staggeredContainer(0.1, 0.1)}
        viewport={{ once: true }}
        whileInView="show"
        initial="hidden"
        width="100vw"
        position="relative"
        borderBottomWidth={activeSectionIndicator === "contact" ? 0 : "1px"}
        borderColor="border"
      >
        {/* Social links, only on the first screen and only on wide displays */}
        {activeSectionIndicator === "home" && (
          <Show breakpoint="(min-width: 88.75rem)">
            <Flex
              direction="column"
              position="absolute"
              left={6}
              bottom={6}
              zIndex={10}
              rowGap={2}
            >
              {socialMediaList
                .filter(({ link }) => link)
                .map(
                  ({ SocialMediaIcon, link }): React.ReactNode => (
                    <Link
                      key={link}
                      href={link}
                      target="_blank"
                      aria-label="Social Media Button"
                      padding={2}
                      color="secondary"
                      borderWidth="1px"
                      borderColor="border"
                      _hover={{ color: "text", borderColor: "text" }}
                    >
                      <SocialMediaIcon />
                    </Link>
                  )
                )}
            </Flex>
          </Show>
        )}

        <MainSection {...props} />
      </Box>
    );
  };
}
