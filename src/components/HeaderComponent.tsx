import * as React from "react";
import { motion } from "framer-motion";
import { Box, Container, Flex, Hide, Show, useColorMode, useDisclosure, Link } from "@chakra-ui/react";
import { HiMenu } from "react-icons/hi";
import { IoClose, IoWalletOutline } from "react-icons/io5";
import { navigationLinkList, profileData } from "@/constants";
import { PrimaryButton, ThemeToggleButton } from "@/fragments";
import { staggeredContainer, fadeInTransition } from "@/utils";
import { useIntersectionObserver, useWindowOnEvent } from "@/hooks";
import MobileHeaderComponent from "./MobileHeaderComponent";

export default function HeaderComponent(): React.JSX.Element {
  const [isScrolled, setIsScrolled] = React.useState<boolean>(false);
  const [activeNavigationLink, setActiveNavigationLink] = React.useState<string>("home");
  const { isOpen, onClose, onOpen, onToggle } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();

  const { name } = profileData;

  useWindowOnEvent("scroll", (): void => {
    window.scrollY > 50 ? setIsScrolled(true) : setIsScrolled(false);
  });

  useIntersectionObserver(({ id }: Element): void => {
    setActiveNavigationLink(id);
  });

  return (
    <React.Fragment>
      <Box
        as={motion.header}
        variants={staggeredContainer(0.1, 0.1)}
        whileInView="show"
        initial="hidden"
        width="100vw"
        top={0}
        left={0}
        right={0}
        zIndex={100}
        position="fixed"
        backgroundColor={isScrolled ? "card" : "transparent"}
        backdropFilter={isScrolled ? "blur(18px) saturate(160%)" : "none"}
        borderBottomWidth="1px"
        borderColor={isScrolled ? "border" : "transparent"}
        transition="all 300ms"
      >
        {/* Header Container */}
        <Container
          as={motion.div}
          variants={fadeInTransition("down", "tween", 0.1, 0.5)}
          width="100%"
          paddingX="1rem"
          maxWidth={{ sm: "40rem", md: "48rem", lg: "75rem", xl: "82rem", "2xl": "98rem" }}
          height={{ base: isScrolled ? "calc(3.5rem + 1rem)" : "calc(4.5rem + 1rem)", md: isScrolled ? "calc(4rem + 1rem)" : "calc(5rem + 1rem)" }}
          transition="all 300ms"
        >
          <Flex
            as="nav"
            width="100%"
            height="100%"
            alignItems="center"
            justifyContent="space-between"
          >
            {/* Header Logo */}
            <Link
              href="/"
              display="flex"
              alignItems="center"
              columnGap={3}
              fontWeight="bold"
              fontSize={{ base: "1.5rem", xl: "1.35rem" }}
              letterSpacing="-0.02em"
              _hover={{
                textDecoration: "none",
              }}
            >
              <Box
                width={9}
                height={9}
                display="grid"
                placeItems="center"
                fontFamily="mono"
                fontSize="0.9rem"
                color="white"
                bgGradient="linear(135deg, #22d3ee, #7c3aed, #f472b6)"
                clipPath="polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)"
              >
                NP
              </Box>
              {(
                <Box
                  as="span"
                  display={{ base: "none", "2xl": "inline" }}
                  bgGradient="linear(to-r, #22d3ee, #a78bfa, #f472b6)"
                  backgroundClip="text"
                >
                  {name}
                </Box>
              )}
            </Link>

            {/* Theme Toggle Button (Small Devices) */}
            <Hide above="xl">
              <Flex
                justifyContent="center"
                alignItems="center"
              >
                <ThemeToggleButton
                  colorMode={colorMode}
                  toggleColorMode={toggleColorMode}
                />
              </Flex>
            </Hide>

            {/* Header Navigation Link List (Laptop Devices Only) */}
            <Show above="xl">
              <Flex
                alignItems="center"
                columnGap="1"
                padding="1.5"
                borderRadius="full"
                backgroundColor="card"
                backdropFilter="blur(16px)"
                borderWidth="1px"
                borderColor="border"
                className="navigation-list"
              >
                {navigationLinkList.map(
                  ({ title, href }, index): React.ReactNode => (
                    <Link
                      key={`#${title} - ${index}`}
                      href={`/#${href}`}
                      color={activeNavigationLink === href ? "white" : "secondary"}
                      fontWeight="medium"
                      fontSize="0.9rem"
                      paddingX={4}
                      paddingY={1.5}
                      borderRadius="full"
                      bgGradient={activeNavigationLink === href ? "linear(to-r, #7c3aed, #06b6d4)" : undefined}
                      boxShadow={activeNavigationLink === href ? "glow" : "none"}
                      transition="all 250ms"
                      _hover={{
                        color: activeNavigationLink === href ? "white" : "text",
                        textDecoration: "none",
                      }}
                    >
                      {title}
                    </Link>
                  )
                )}
              </Flex>
            </Show>

            {/* Theme Toggle Button + Connect (Large Devices) */}
            <Show above="xl">
              <Flex
                justifyContent="center"
                alignItems="center"
                columnGap={3}
              >
                <PrimaryButton
                  href="/#contact"
                  variant="solid"
                  size="md"
                  paddingX={6}
                  leftIcon={<IoWalletOutline />}
                >
                  Connect
                </PrimaryButton>
                <ThemeToggleButton
                  colorMode={colorMode}
                  toggleColorMode={toggleColorMode}
                />
              </Flex>
            </Show>

            {/* Header Sidebar Links Open / Close Button */}
            <Hide above="xl">
              <Box
                as="button"
                aria-label="Mobile Navigation Bar Toggle Button"
                color="white"
                padding="3.5"
                borderRadius="full"
                bgGradient="linear(to-br, #7c3aed, #06b6d4)"
                boxShadow="glow"
                display="flex"
                justifyContent="center"
                alignItems="center"
                transition="all 300ms"
                onClick={onToggle}
              >
                {isOpen ? <IoClose /> : <HiMenu />}
              </Box>
            </Hide>
          </Flex>
        </Container>
      </Box>

      {/* Mobile Header Navigation (Tablet & Phone Only) */}
      <MobileHeaderComponent
        isOpen={isOpen}
        onOpen={onOpen}
        onClose={onClose}
        activeHref={activeNavigationLink}
      />
    </React.Fragment>
  );
}
