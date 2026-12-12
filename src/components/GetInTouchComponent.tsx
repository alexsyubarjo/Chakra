import * as React from "react";
import { motion } from "framer-motion";
import { Box, Flex, Text } from "@chakra-ui/react";
import { PrimaryButton } from "@/fragments";
import { fadeInTransition } from "@/utils";

export default function GetInTouchComponent(): React.JSX.Element {
  return (
    <Box
      as={motion.div}
      variants={fadeInTransition("up", "tween", 0, 0.4)}
      viewport={{ once: true, amount: 0.3 }}
      whileInView="show"
      initial="hidden"
      maxWidth="75rem"
      width="full"
      marginX="auto"
      paddingX={4}
      paddingY={{ base: "4rem", lg: "6rem" }}
    >
      <Flex
        direction={{ base: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ base: "start", md: "center" }}
        gap={6}
        borderTopWidth="1px"
        borderBottomWidth="1px"
        borderColor="border"
        paddingY={{ base: 8, md: 10 }}
      >
        <Box>
          <Text
            fontSize="xs"
            color="secondary"
            marginBottom={2}
          >
            # next
          </Text>
          <Text
            fontSize={{ base: "1.5rem", md: "2rem" }}
            fontWeight="600"
            lineHeight="1.2"
          >
            Have a project in mind?
          </Text>
        </Box>

        <PrimaryButton
          href="/#contact"
          variant="solid"
          flexShrink={0}
        >
          start a conversation →
        </PrimaryButton>
      </Flex>
    </Box>
  );
}
