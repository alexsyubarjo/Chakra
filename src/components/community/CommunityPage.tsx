import * as React from "react";
import { motion } from "framer-motion";
import { keyframes } from "@emotion/react";
import { Badge, Box, Container, Flex, Grid, Heading, Link, Text, useColorMode, useDisclosure, type BoxProps } from "@chakra-ui/react";
import { HiMenu } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { FaArrowRight, FaCalendarAlt, FaDiscord, FaMapMarkerAlt } from "react-icons/fa";
import { PrimaryButton, ThemeToggleButton } from "@/fragments";
import { web3Gradient } from "@/styles";
import { communityName, communityShort, divisions, events, heroStats, navLinks, partners, pillars, roadmap, socials, tickerItems } from "./data";

const HEX: string = "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0% 50%)";

const marquee = keyframes`from { transform: translateX(0); } to { transform: translateX(-50%); }`;
const blink = keyframes`50% { opacity: 0; }`;
const scan = keyframes`0% { top: -10%; } 100% { top: 110%; }`;
const pulse = keyframes`0%, 100% { opacity: 1; } 50% { opacity: 0.35; }`;

// framer-motion reveal props; typed loosely because Chakra's `transition` prop expects a CSS string.
const reveal = (delay: number = 0, duration: number = 0.6): any => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration, delay },
});

function Glass({ children, ...props }: BoxProps): React.JSX.Element {
  return (
    <Box
      backgroundColor="card"
      backdropFilter="blur(16px) saturate(140%)"
      borderWidth="1px"
      borderColor="border"
      borderRadius="2xl"
      {...props}
    >
      {children}
    </Box>
  );
}

function SectionHeading({ tag, title, description }: { tag: string; title: string; description?: string }): React.JSX.Element {
  return (
    <Box
      as={motion.div}
      {...reveal()}
      textAlign="center"
      marginBottom={{ base: 10, lg: 14 }}
    >
      <Text
        display="inline-flex"
        alignItems="center"
        columnGap={2}
        fontFamily="mono"
        fontSize="xs"
        letterSpacing="0.15em"
        textTransform="uppercase"
        color="accent"
        paddingX={3}
        paddingY={1}
        borderRadius="full"
        borderWidth="1px"
        borderColor="border"
        backgroundColor="card"
        marginBottom={4}
      >
        <Box
          as="span"
          width={1.5}
          height={1.5}
          borderRadius="full"
          backgroundColor="accent"
        />
        {tag}
      </Text>
      <Heading
        fontSize={{ base: "2.25rem", lg: "3rem" }}
        letterSpacing="-0.02em"
        bgGradient={web3Gradient}
        backgroundClip="text"
      >
        {title}
      </Heading>
      {description && (
        <Text
          color="secondary"
          maxWidth="40rem"
          marginX="auto"
          marginTop={4}
        >
          {description}
        </Text>
      )}
    </Box>
  );
}

function Logo(): React.JSX.Element {
  return (
    <Link
      href="#top"
      display="flex"
      alignItems="center"
      columnGap={3}
      _hover={{ textDecoration: "none" }}
    >
      <Box
        width={10}
        height={10}
        display="grid"
        placeItems="center"
        fontFamily="mono"
        fontWeight="bold"
        fontSize="0.8rem"
        color="white"
        bgGradient="linear(135deg, #22d3ee, #7c3aed, #f472b6)"
        clipPath={HEX}
      >
        {communityShort}
      </Box>
      <Box lineHeight="1.1">
        <Text
          fontWeight="bold"
          letterSpacing="-0.01em"
        >
          {communityName}
        </Text>
        <Text
          fontFamily="mono"
          fontSize="0.65rem"
          color="accent"
        >
          community.dao
        </Text>
      </Box>
    </Link>
  );
}

function Navbar(): React.JSX.Element {
  const { colorMode, toggleColorMode } = useColorMode();
  const { isOpen, onToggle, onClose } = useDisclosure();

  return (
    <Box
      as="header"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={100}
      backgroundColor="card"
      backdropFilter="blur(18px) saturate(160%)"
      borderBottomWidth="1px"
      borderColor="border"
    >
      <Container
        maxWidth="80rem"
        height="4.5rem"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
      >
        <Logo />

        <Flex
          display={{ base: "none", lg: "flex" }}
          columnGap={1}
          padding={1.5}
          borderRadius="full"
          borderWidth="1px"
          borderColor="border"
        >
          {navLinks.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              paddingX={4}
              paddingY={1.5}
              borderRadius="full"
              fontSize="0.9rem"
              color="secondary"
              _hover={{ color: "text", backgroundColor: "rgba(167,139,250,0.12)", textDecoration: "none" }}
            >
              {title}
            </Link>
          ))}
        </Flex>

        <Flex
          alignItems="center"
          columnGap={3}
        >
          <ThemeToggleButton
            colorMode={colorMode}
            toggleColorMode={toggleColorMode}
          />
          <PrimaryButton
            href="#join"
            variant="solid"
            display={{ base: "none", md: "inline-flex" }}
            paddingX={6}
            leftIcon={<FaDiscord />}
          >
            Join Community
          </PrimaryButton>
          <Box
            as="button"
            aria-label="Toggle navigation"
            display={{ base: "grid", lg: "none" }}
            placeItems="center"
            padding={3}
            borderRadius="full"
            color="white"
            bgGradient="linear(to-br, #7c3aed, #06b6d4)"
            onClick={onToggle}
          >
            {isOpen ? <IoClose /> : <HiMenu />}
          </Box>
        </Flex>
      </Container>

      {isOpen && (
        <Flex
          direction="column"
          display={{ base: "flex", lg: "none" }}
          paddingX={6}
          paddingBottom={6}
          rowGap={4}
          fontFamily="mono"
        >
          {navLinks.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              _hover={{ color: "accent", textDecoration: "none" }}
            >
              <Box
                as="span"
                color="accent"
              >
                ./
              </Box>
              {title.toLowerCase()}
            </Link>
          ))}
        </Flex>
      )}
    </Box>
  );
}

function TerminalCard(): React.JSX.Element {
  const lines: { prompt?: boolean; text: string; color?: string }[] = [
    { prompt: true, text: "whoami" },
    { text: "jcs_member // level: rookie → elite", color: "secondary" },
    { prompt: true, text: "nmap -sV community.jcs" },
    { text: "PORT    STATE  SERVICE", color: "secondary" },
    { text: "443/tcp open   knowledge-sharing", color: "#22c55e" },
    { text: "1337/tcp open  ctf-training", color: "#22c55e" },
    { text: "8080/tcp open  networking", color: "#22c55e" },
    { prompt: true, text: "./join --community" },
  ];

  return (
    <Glass
      position="relative"
      overflow="hidden"
      boxShadow="glow"
      fontFamily="mono"
      fontSize={{ base: "0.75rem", md: "0.85rem" }}
    >
      <Box
        position="absolute"
        left={0}
        right={0}
        height="2px"
        bgGradient="linear(to-r, transparent, #22d3ee, transparent)"
        opacity={0.6}
        animation={`${scan} 4s linear infinite`}
      />
      <Flex
        alignItems="center"
        columnGap={2}
        paddingX={4}
        paddingY={3}
        borderBottomWidth="1px"
        borderColor="border"
      >
        {["#f87171", "#facc15", "#4ade80"].map((c) => (
          <Box
            key={c}
            width={3}
            height={3}
            borderRadius="full"
            backgroundColor={c}
          />
        ))}
        <Text
          marginLeft={3}
          color="secondary"
          fontSize="0.75rem"
        >
          root@jcs:~
        </Text>
      </Flex>
      <Box
        padding={5}
        lineHeight="1.9"
      >
        {lines.map(({ prompt, text, color }, index) => (
          <Text
            key={index}
            color={color ?? "text"}
            whiteSpace="pre"
            overflow="hidden"
          >
            {prompt && (
              <Box
                as="span"
                color="accent"
              >
                ${" "}
              </Box>
            )}
            {text}
            {index === lines.length - 1 && (
              <Box
                as="span"
                display="inline-block"
                width="0.55em"
                height="1em"
                marginLeft={1}
                verticalAlign="middle"
                backgroundColor="accent"
                animation={`${blink} 1s step-end infinite`}
              />
            )}
          </Text>
        ))}
      </Box>
    </Glass>
  );
}

function Hero(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="top"
      paddingTop={{ base: "8rem", lg: "10rem" }}
      paddingBottom={{ base: 16, lg: 24 }}
    >
      <Container maxWidth="80rem">
        <Grid
          templateColumns={{ base: "1fr", lg: "1.1fr 0.9fr" }}
          gap={{ base: 12, lg: 16 }}
          alignItems="center"
        >
          <Box
            as={motion.div}
            {...reveal()}
          >
            <Flex
              display="inline-flex"
              alignItems="center"
              columnGap={2}
              fontFamily="mono"
              fontSize="0.8rem"
              color="accent"
              paddingX={3.5}
              paddingY={1.5}
              borderRadius="full"
              borderWidth="1px"
              borderColor="border"
              backgroundColor="card"
            >
              <Box
                width={2}
                height={2}
                borderRadius="full"
                backgroundColor="#22c55e"
                boxShadow="0 0 10px #22c55e"
                animation={`${pulse} 1.6s ease-in-out infinite`}
              />
              Cyber Security Community · Yogyakarta
            </Flex>

            <Heading
              as="h1"
              marginTop={6}
              fontSize={{ base: "2.75rem", md: "3.75rem", xl: "4.5rem" }}
              lineHeight="1.05"
              letterSpacing="-0.03em"
            >
              Hack. Learn.{" "}
              <Box
                as="span"
                bgGradient={web3Gradient}
                backgroundClip="text"
              >
                Secure the Future.
              </Box>
            </Heading>

            <Text
              marginTop={6}
              color="secondary"
              fontSize={{ base: "1rem", lg: "1.15rem" }}
              maxWidth="34rem"
            >
              Komunitas terbuka bagi pelajar, mahasiswa, dan profesional di Yogyakarta yang ingin belajar, berbagi, dan berkembang bersama di bidang keamanan siber, dari web hingga Web3.
            </Text>

            <Flex
              marginTop={8}
              gap={4}
              wrap="wrap"
            >
              <PrimaryButton
                href="#join"
                variant="solid"
                size="lg"
                paddingX={8}
                rightIcon={<FaArrowRight />}
              >
                Join Now
              </PrimaryButton>
              <PrimaryButton
                href="#events"
                variant="outline"
                size="lg"
                paddingX={8}
              >
                Explore Events
              </PrimaryButton>
            </Flex>

            <Grid
              marginTop={12}
              templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }}
              gap={4}
            >
              {heroStats.map(({ label, value }) => (
                <Glass
                  key={label}
                  paddingX={4}
                  paddingY={3}
                >
                  <Text
                    fontSize="1.5rem"
                    fontWeight="bold"
                    bgGradient={web3Gradient}
                    backgroundClip="text"
                  >
                    {value}
                  </Text>
                  <Text
                    fontFamily="mono"
                    fontSize="0.7rem"
                    letterSpacing="0.1em"
                    textTransform="uppercase"
                    color="secondary"
                  >
                    {label}
                  </Text>
                </Glass>
              ))}
            </Grid>
          </Box>

          <Box
            as={motion.div}
            {...reveal(0.2, 0.6)}
          >
            <TerminalCard />
          </Box>
        </Grid>
      </Container>
    </Box>
  );
}

function Ticker(): React.JSX.Element {
  const items: string[] = [...tickerItems, ...tickerItems];

  return (
    <Box
      overflow="hidden"
      borderTopWidth="1px"
      borderBottomWidth="1px"
      borderColor="border"
      backgroundColor="card"
      paddingY={4}
    >
      <Flex
        width="max-content"
        animation={`${marquee} 35s linear infinite`}
      >
        {items.map((item, index) => (
          <Flex
            key={index}
            alignItems="center"
            columnGap={6}
            paddingX={6}
            fontFamily="mono"
            fontSize="0.9rem"
            color="secondary"
            whiteSpace="nowrap"
          >
            <Box
              color="accent"
              fontSize="0.7rem"
            >
              ◆
            </Box>
            {item}
          </Flex>
        ))}
      </Flex>
    </Box>
  );
}

function About(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="about"
      paddingY={{ base: 20, lg: 28 }}
    >
      <Container maxWidth="80rem">
        <SectionHeading
          tag="0x01 · about"
          title="Who We Are"
          description="Wadah kolaborasi para pegiat keamanan siber di Yogyakarta. Kami percaya pengetahuan keamanan harus terbuka, etis, dan dapat diakses siapa saja."
        />
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          gap={6}
        >
          {pillars.map(({ title, description }, index) => (
            <Glass
              key={title}
              as={motion.div}
              {...reveal(index * 0.1, 0.6)}
              padding={8}
              position="relative"
              overflow="hidden"
              _hover={{ borderColor: "primary", boxShadow: "glow" }}
              sx={{ transition: "border-color 300ms, box-shadow 300ms" }}
            >
              <Text
                position="absolute"
                top={2}
                right={4}
                fontFamily="mono"
                fontSize="4rem"
                fontWeight="bold"
                opacity={0.08}
              >
                0{index + 1}
              </Text>
              <Heading
                size="lg"
                marginBottom={3}
              >
                {title}
                <Box
                  as="span"
                  color="accent"
                >
                  ()
                </Box>
              </Heading>
              <Text color="secondary">{description}</Text>
            </Glass>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Divisions(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="divisions"
      paddingY={{ base: 20, lg: 28 }}
    >
      <Container maxWidth="80rem">
        <SectionHeading
          tag="0x02 · divisions"
          title="Pick Your Path"
          description="Setiap anggota bebas memilih divisi sesuai minat, dan berpindah atau mengikuti lebih dari satu divisi."
        />
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }}
          gap={6}
        >
          {divisions.map(({ title, description, Icon, tag }, index) => (
            <Glass
              key={title}
              as={motion.div}
              {...reveal(index * 0.08, 0.5)}
              role="group"
              padding={7}
              sx={{ transition: "all 300ms" }}
              _hover={{ borderColor: "accent", boxShadow: "glowCyan", transform: "translateY(-6px)" }}
            >
              <Flex
                justifyContent="space-between"
                alignItems="start"
                marginBottom={6}
              >
                <Box
                  width={14}
                  height={14}
                  display="grid"
                  placeItems="center"
                  clipPath={HEX}
                  bgGradient="linear(135deg, rgba(34,211,238,0.25), rgba(124,58,237,0.35))"
                  color="accent"
                  fontSize="1.4rem"
                  transition="all 300ms"
                  _groupHover={{ bgGradient: "linear(135deg, #22d3ee, #7c3aed)", color: "white" }}
                >
                  <Icon />
                </Box>
                <Badge>#{tag}</Badge>
              </Flex>
              <Heading
                size="md"
                marginBottom={2}
              >
                {title}
              </Heading>
              <Text color="secondary">{description}</Text>
            </Glass>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Events(): React.JSX.Element {
  const statusStyle: Record<string, { label: string; color: string }> = {
    open: { label: "Registration Open", color: "#22c55e" },
    upcoming: { label: "Upcoming", color: "#22d3ee" },
    done: { label: "Finished", color: "#94a3b8" },
  };

  return (
    <Box
      as="section"
      id="events"
      paddingY={{ base: 20, lg: 28 }}
    >
      <Container maxWidth="64rem">
        <SectionHeading
          tag="0x03 · events"
          title="Upcoming Events"
          description="Meetup, workshop, seminar, dan kompetisi CTF yang diadakan secara rutin."
        />
        <Flex
          direction="column"
          rowGap={4}
        >
          {events.map(({ date, month, title, type, location, status }, index) => (
            <Glass
              key={title}
              as={motion.div}
              {...reveal(index * 0.08, 0.5)}
              padding={{ base: 5, md: 6 }}
              display="flex"
              flexDirection={{ base: "column", md: "row" }}
              alignItems={{ base: "start", md: "center" }}
              gap={{ base: 4, md: 8 }}
              opacity={status === "done" ? 0.6 : 1}
              sx={{ transition: "all 300ms" }}
              _hover={{ borderColor: "primary", boxShadow: "glow" }}
            >
              <Flex
                direction="column"
                alignItems="center"
                justifyContent="center"
                minWidth="4.5rem"
                paddingY={2}
                borderRadius="xl"
                bgGradient="linear(to-br, #7c3aed, #06b6d4)"
                color="white"
                fontFamily="mono"
              >
                <Text
                  fontSize="1.75rem"
                  fontWeight="bold"
                  lineHeight="1"
                >
                  {date}
                </Text>
                <Text fontSize="0.7rem">{month}</Text>
              </Flex>
              <Box flex="1">
                <Flex
                  alignItems="center"
                  columnGap={3}
                  marginBottom={2}
                  wrap="wrap"
                  rowGap={2}
                >
                  <Badge>{type}</Badge>
                  <Flex
                    alignItems="center"
                    columnGap={1.5}
                    fontFamily="mono"
                    fontSize="xs"
                    color={statusStyle[status].color}
                  >
                    <Box
                      width={1.5}
                      height={1.5}
                      borderRadius="full"
                      backgroundColor={statusStyle[status].color}
                    />
                    {statusStyle[status].label}
                  </Flex>
                </Flex>
                <Heading size="md">{title}</Heading>
                <Flex
                  marginTop={2}
                  columnGap={4}
                  color="secondary"
                  fontSize="sm"
                  alignItems="center"
                >
                  <Flex
                    alignItems="center"
                    columnGap={1.5}
                  >
                    <FaMapMarkerAlt /> {location}
                  </Flex>
                  <Flex
                    alignItems="center"
                    columnGap={1.5}
                  >
                    <FaCalendarAlt /> {date} {month}
                  </Flex>
                </Flex>
              </Box>
              {status !== "done" && (
                <PrimaryButton
                  href="#join"
                  variant="outline"
                  rightIcon={<FaArrowRight />}
                >
                  Register
                </PrimaryButton>
              )}
            </Glass>
          ))}
        </Flex>
      </Container>
    </Box>
  );
}

function Roadmap(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="roadmap"
      paddingY={{ base: 20, lg: 28 }}
    >
      <Container maxWidth="80rem">
        <SectionHeading
          tag="0x04 · roadmap"
          title="Your Journey"
          description="Empat langkah dari pendatang baru menjadi kontributor komunitas."
        />
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
          gap={6}
          position="relative"
        >
          <Box
            display={{ base: "none", lg: "block" }}
            position="absolute"
            top="2.25rem"
            left="10%"
            right="10%"
            height="1px"
            bgGradient="linear(to-r, #22d3ee, #a78bfa, #f472b6)"
            opacity={0.5}
          />
          {roadmap.map(({ step, title, description }, index) => (
            <Box
              key={step}
              as={motion.div}
              {...reveal(index * 0.12, 0.5)}
              textAlign="center"
              position="relative"
            >
              <Box
                marginX="auto"
                width="4.5rem"
                height="4.5rem"
                display="grid"
                placeItems="center"
                clipPath={HEX}
                bgGradient="linear(135deg, #22d3ee, #7c3aed, #f472b6)"
                color="white"
                fontFamily="mono"
                fontWeight="bold"
                fontSize="1.1rem"
              >
                {step}
              </Box>
              <Glass
                marginTop={5}
                padding={6}
              >
                <Heading
                  size="md"
                  marginBottom={2}
                >
                  {title}
                </Heading>
                <Text
                  color="secondary"
                  fontSize="sm"
                >
                  {description}
                </Text>
              </Glass>
            </Box>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Partners(): React.JSX.Element {
  return (
    <Box
      as="section"
      paddingY={{ base: 12, lg: 16 }}
    >
      <Container maxWidth="80rem">
        <Text
          textAlign="center"
          fontFamily="mono"
          fontSize="xs"
          letterSpacing="0.2em"
          textTransform="uppercase"
          color="secondary"
          marginBottom={8}
        >
          Supported by our partners
        </Text>
        <Grid
          templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(6, 1fr)" }}
          gap={4}
        >
          {partners.map((partner) => (
            <Glass
              key={partner}
              paddingY={6}
              textAlign="center"
              fontWeight="semibold"
              color="secondary"
              sx={{ transition: "all 300ms" }}
              _hover={{ color: "text", borderColor: "accent" }}
            >
              {partner}
            </Glass>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function JoinCTA(): React.JSX.Element {
  return (
    <Box
      as="section"
      id="join"
      paddingY={{ base: 20, lg: 28 }}
    >
      <Container maxWidth="64rem">
        <Glass
          as={motion.div}
          {...reveal()}
          position="relative"
          overflow="hidden"
          textAlign="center"
          paddingX={{ base: 6, md: 16 }}
          paddingY={{ base: 12, md: 16 }}
          boxShadow="glow"
        >
          <Box
            position="absolute"
            inset={0}
            bgGradient="linear(120deg, rgba(124,58,237,0.25), transparent 45%, rgba(34,211,238,0.2))"
            pointerEvents="none"
          />
          <Box position="relative">
            <Text
              fontFamily="mono"
              color="accent"
              fontSize="sm"
              marginBottom={4}
            >
              $ sudo join jcs --role=member
            </Text>
            <Heading
              fontSize={{ base: "2rem", md: "3rem" }}
              letterSpacing="-0.02em"
            >
              Ready to{" "}
              <Box
                as="span"
                bgGradient={web3Gradient}
                backgroundClip="text"
              >
                level up?
              </Box>
            </Heading>
            <Text
              color="secondary"
              marginTop={4}
              maxWidth="34rem"
              marginX="auto"
            >
              Gratis dan terbuka untuk umum. Bergabunglah dengan ratusan anggota lain dan mulai perjalanan keamanan sibermu hari ini.
            </Text>
            <Flex
              marginTop={8}
              justifyContent="center"
              gap={4}
              wrap="wrap"
            >
              <PrimaryButton
                href="#"
                variant="solid"
                size="lg"
                paddingX={8}
                leftIcon={<FaDiscord />}
              >
                Join Discord
              </PrimaryButton>
              <PrimaryButton
                href="#events"
                variant="outline"
                size="lg"
                paddingX={8}
              >
                See Events
              </PrimaryButton>
            </Flex>
          </Box>
        </Glass>
      </Container>
    </Box>
  );
}

function Footer(): React.JSX.Element {
  return (
    <Box
      as="footer"
      position="relative"
      borderTopWidth="1px"
      borderColor="border"
      backgroundColor="card"
      backdropFilter="blur(16px)"
      paddingY={12}
    >
      <Box
        position="absolute"
        top={0}
        left="10%"
        right="10%"
        height="1px"
        bgGradient="linear(to-r, transparent, #22d3ee, #a78bfa, #f472b6, transparent)"
      />
      <Container
        maxWidth="80rem"
        display="flex"
        flexDirection={{ base: "column", md: "row" }}
        alignItems="center"
        justifyContent="space-between"
        gap={8}
      >
        <Box>
          <Logo />
          <Text
            marginTop={3}
            color="secondary"
            fontSize="sm"
            maxWidth="22rem"
          >
            Komunitas keamanan siber di Yogyakarta. Learn, hack, and share, responsibly.
          </Text>
        </Box>
        <Flex columnGap={3}>
          {socials.map(({ label, href, Icon }) => (
            <Link
              key={label}
              href={href}
              aria-label={label}
              padding={3}
              borderRadius="xl"
              borderWidth="1px"
              borderColor="border"
              color="primary"
              transition="all 300ms"
              _hover={{ color: "accent", borderColor: "accent", boxShadow: "glowCyan", transform: "translateY(-3px)" }}
            >
              <Icon />
            </Link>
          ))}
        </Flex>
      </Container>
      <Text
        marginTop={10}
        textAlign="center"
        fontFamily="mono"
        fontSize="xs"
        color="secondary"
      >
        © {new Date().getFullYear()} {communityName}. Sample design · all content is placeholder.
      </Text>
    </Box>
  );
}

export default function CommunityPage(): React.JSX.Element {
  return (
    <Box overflowX="hidden">
      <Navbar />
      <Box as="main">
        <Hero />
        <Ticker />
        <About />
        <Divisions />
        <Events />
        <Roadmap />
        <Partners />
        <JoinCTA />
      </Box>
      <Footer />
    </Box>
  );
}
