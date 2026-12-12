import * as React from "react";
import { Box, Flex, Text, type BoxProps } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";

type TerminalWindowProps = BoxProps & {
  title?: string;
  bodyProps?: BoxProps;
  children: React.ReactNode;
};

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

// macOS-style terminal window chrome: traffic lights + title bar + mono body.
export default function TerminalWindow({ title = "zsh", bodyProps, children, ...props }: TerminalWindowProps): React.JSX.Element {
  return (
    <Box
      role="group"
      position="relative"
      overflow="hidden"
      borderRadius="xl"
      borderWidth="1px"
      borderColor="border"
      backgroundColor="card"
      backdropFilter="blur(16px) saturate(140%)"
      transition="all 300ms"
      _hover={{ borderColor: "primary", boxShadow: "glow" }}
      {...props}
    >
      <TerminalTitleBar title={title} />

      {/* Body */}
      <Box
        padding={{ base: 5, md: 6 }}
        {...bodyProps}
      >
        {children}
      </Box>
    </Box>
  );
}

// Title bar alone, for dropping on top of existing cards.
export function TerminalTitleBar({ title = "zsh" }: { title?: string }): React.JSX.Element {
  return (
    <Flex
      alignItems="center"
      columnGap={2}
      paddingX={4}
      paddingY={2.5}
      borderBottomWidth="1px"
      borderColor="border"
      backgroundColor="rgba(167,139,250,0.06)"
    >
      {["#ff5f57", "#febc2e", "#28c840"].map(
        (color): React.ReactNode => (
          <Box
            key={color}
            width={3}
            height={3}
            flexShrink={0}
            borderRadius="full"
            backgroundColor={color}
          />
        )
      )}
      <Text
        flex={1}
        textAlign="center"
        fontFamily="mono"
        fontSize="xs"
        color="secondary"
        noOfLines={1}
        marginRight={14}
      >
        {title}
      </Text>
    </Flex>
  );
}

type TerminalPromptProps = {
  command: string;
  user?: string;
  path?: string;
  cursor?: boolean;
};

// A single shell prompt line: nanda@portfolio:~$ <command>
export function TerminalPrompt({ command, user = "nanda@portfolio", path = "~", cursor = false }: TerminalPromptProps): React.JSX.Element {
  return (
    <Text
      fontFamily="mono"
      fontSize={{ base: "0.8rem", md: "0.9rem" }}
      wordBreak="break-word"
    >
      <Text
        as="span"
        color="#28c840"
      >
        {user}
      </Text>
      <Text
        as="span"
        color="secondary"
      >
        :
      </Text>
      <Text
        as="span"
        color="accent"
      >
        {path}
      </Text>
      <Text
        as="span"
        color="secondary"
      >
        ${" "}
      </Text>
      <Text
        as="span"
        color="text"
      >
        {command}
      </Text>
      {cursor && <TerminalCursor />}
    </Text>
  );
}

export function TerminalCursor(): React.JSX.Element {
  return (
    <Box
      as="span"
      display="inline-block"
      width="0.55em"
      height="1.1em"
      marginLeft={1}
      verticalAlign="text-bottom"
      backgroundColor="accent"
      animation={`${blink} 1s step-end infinite`}
    />
  );
}
