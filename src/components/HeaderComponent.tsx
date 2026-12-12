import * as React from "react";
import { Box, Flex, Hide, Link, Show, Text, useColorMode, useDisclosure } from "@chakra-ui/react";
import { navigationLinkList } from "@/constants";
import { ThemeToggleButton } from "@/fragments";
import { useIntersectionObserver } from "@/hooks";
import MobileHeaderComponent from "./MobileHeaderComponent";

// tmux-style status bar: session name, numbered windows, current one inverted.
export default function HeaderComponent(): React.JSX.Element {
  const [activeNavigationLink, setActiveNavigationLink] = React.useState<string>("home");
  const { isOpen, onClose, onOpen, onToggle } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();

  useIntersectionObserver(({ id }: Element): void => {
    setActiveNavigationLink(id);
  });

  // tmux-style clock; set on the client only so server and client markup match.
  const [clock, setClock] = React.useState<string>("");

  React.useEffect((): (() => void) => {
    const update = (): void => setClock(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    update();
    const timer = setInterval(update, 1000);
    return (): void => clearInterval(timer);
  }, []);

  return (
    <React.Fragment>
      <Box
        as="header"
        position="fixed"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        backgroundColor="background"
        borderBottomWidth="1px"
        borderColor="border"
      >
        <Flex
          as="nav"
          height="2.75rem"
          alignItems="center"
          justifyContent="space-between"
          paddingX={{ base: 4, md: 6 }}
          fontSize="sm"
        >
          <Link
            href="/"
            fontWeight="600"
            color="background"
            backgroundColor="primary"
            paddingX={2}
            marginRight={6}
            _hover={{ textDecoration: "none" }}
          >
            [nanda]
          </Link>

          <Show above="lg">
            <Flex
              flex={1}
              alignItems="center"
              columnGap={1}
            >
              {navigationLinkList.map(({ title, href }, index): React.ReactNode => {
                const isActive: boolean = activeNavigationLink === href;

                return (
                  <Link
                    key={href}
                    href={`/#${href}`}
                    paddingX={2}
                    color={isActive ? "background" : "secondary"}
                    backgroundColor={isActive ? "text" : "transparent"}
                    _hover={{ color: isActive ? "background" : "text", textDecoration: "none" }}
                  >
                    {index}:{title.toLowerCase()}
                    {isActive ? "*" : ""}
                  </Link>
                );
              })}
            </Flex>
          </Show>

          <Flex
            alignItems="center"
            columnGap={3}
          >
            <Text
              display={{ base: "none", md: "block" }}
              fontSize="xs"
              color="secondary"
              minWidth="4.5rem"
              textAlign="right"
              suppressHydrationWarning
            >
              {clock}
            </Text>

            <ThemeToggleButton
              colorMode={colorMode}
              toggleColorMode={toggleColorMode}
            />

            <Hide above="lg">
              <Box
                as="button"
                aria-label="Mobile Navigation Bar Toggle Button"
                fontSize="xs"
                paddingX={2}
                paddingY={1}
                borderWidth="1px"
                borderColor="border"
                onClick={onToggle}
              >
                <Text as="span">{isOpen ? "[ close ]" : "[ menu ]"}</Text>
              </Box>
            </Hide>
          </Flex>
        </Flex>
      </Box>

      <MobileHeaderComponent
        isOpen={isOpen}
        onOpen={onOpen}
        onClose={onClose}
        activeHref={activeNavigationLink}
      />
    </React.Fragment>
  );
}
