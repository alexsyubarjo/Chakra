import * as React from "react";
import { Box, Flex, Text, type BoxProps } from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { useInView, type Variants } from "framer-motion";
import { useTypedSequence } from "@/hooks";

type TerminalWindowProps = BoxProps & {
  variants?: Variants;
  title?: string;
  meta?: string;
  bodyProps?: BoxProps;
  children: React.ReactNode;
};

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

// A tmux / htop style pane: a 1px box with its label sitting on the top border.
export default function TerminalWindow({ title, meta, bodyProps, children, ...props }: TerminalWindowProps): React.JSX.Element {
  return (
    <Box
      position="relative"
      borderWidth="1px"
      borderColor="border"
      transition="border-color 150ms"
      _hover={{ borderColor: "secondary" }}
      {...props}
    >
      {title && (
        <Text
          position="absolute"
          top="-0.75em"
          left={3}
          paddingX={1.5}
          fontSize="xs"
          lineHeight="1.5em"
          color="secondary"
          backgroundColor="background"
          noOfLines={1}
          maxWidth="calc(100% - 2rem)"
        >
          {title}
        </Text>
      )}

      {meta && (
        <Text
          position="absolute"
          top="-0.75em"
          right={3}
          paddingX={1.5}
          fontSize="xs"
          lineHeight="1.5em"
          color="secondary"
          backgroundColor="background"
        >
          {meta}
        </Text>
      )}

      <Box
        padding={{ base: 4, md: 6 }}
        {...bodyProps}
      >
        {children}
      </Box>
    </Box>
  );
}

// Header strip for cards: path on the left, optional meta on the right.
export function TerminalTitleBar({ title, meta }: { title: string; meta?: string }): React.JSX.Element {
  return (
    <Flex
      justifyContent="space-between"
      columnGap={4}
      paddingX={4}
      paddingY={1.5}
      borderBottomWidth="1px"
      borderColor="border"
      fontSize="xs"
      color="secondary"
    >
      <Text noOfLines={1}>{title}</Text>
      {meta && <Text flexShrink={0}>{meta}</Text>}
    </Flex>
  );
}

type TerminalPromptProps = {
  command: string;
  path?: string;
  cursor?: boolean;
};

// One shell prompt line: ~/path $ command
export function TerminalPrompt({ command, path = "~", cursor = false }: TerminalPromptProps): React.JSX.Element {
  return (
    <Text
      fontSize={{ base: "0.8rem", md: "0.875rem" }}
      wordBreak="break-word"
    >
      <Text
        as="span"
        color="prompt"
      >
        {path}
      </Text>
      <Text
        as="span"
        color="secondary"
      >
        {" $ "}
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
      width="0.6em"
      height="1.15em"
      marginLeft={0.5}
      verticalAlign="text-bottom"
      backgroundColor="text"
      animation={`${blink} 1.1s step-end infinite`}
    />
  );
}

type TerminalOutputProps = BoxProps & {
  isVisible: boolean;
  children: React.ReactNode;
};

// Output block of a command. Always rendered (keeps layout and text for SEO),
// just hidden until the command has "run".
export function TerminalOutput({ isVisible, children, ...props }: TerminalOutputProps): React.JSX.Element {
  return (
    <Box
      visibility={isVisible ? "visible" : "hidden"}
      opacity={isVisible ? 1 : 0}
      transition="opacity 200ms"
      aria-hidden={!isVisible}
      {...props}
    >
      {children}
    </Box>
  );
}

type TerminalSessionProps = {
  command: string;
  path?: string;
  children: React.ReactNode;
  outputProps?: BoxProps;
};

// Types `command` when scrolled into view, then shows its output.
export function TerminalSession({ command, path, children, outputProps }: TerminalSessionProps): React.JSX.Element {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView: boolean = useInView(ref, { once: true, amount: 0.3 });
  const commands: string[] = React.useMemo((): string[] => [command], [command]);
  const { typedText, isTyping, isFinished } = useTypedSequence(commands, { start: isInView, typeSpeed: 40, pauseAfter: 250, startDelay: 150 });

  return (
    <Box ref={ref}>
      <TerminalPrompt
        command={typedText(0)}
        path={path}
        cursor={isTyping(0)}
      />
      <TerminalOutput
        isVisible={isFinished(0)}
        {...outputProps}
      >
        {children}
      </TerminalOutput>
    </Box>
  );
}
