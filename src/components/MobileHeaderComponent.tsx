import * as React from "react";
import NextLink from "next/link";
import { Show, Flex, Drawer, DrawerContent, DrawerCloseButton, DrawerBody, DrawerHeader, Link } from "@chakra-ui/react";
import { navigationLinkList } from "@/constants";

type MobileHeaderComponentProps = {
  isOpen: boolean;
  onClose(): void;
  onOpen(): void;
  activeHref: string;
};

export default function MobileHeaderComponent({ isOpen, onClose, activeHref }: MobileHeaderComponentProps): React.JSX.Element {
  return (
    <Show below="xl">
      {/* Mobile Header Navigation Overlay */}
      <Drawer
        isOpen={isOpen}
        onClose={onClose}
        placement="top"
        size="full"
      >
        <DrawerContent
          backgroundColor="background"
          paddingY={4}
        >
          <DrawerCloseButton
            size="md"
            borderRadius="none"
          />
          <DrawerHeader />
          <DrawerBody>
            <Flex
              direction="column"
              justifyContent="center"
              alignItems="center"
              height="full"
            >
              <Flex
                direction="column"
                justifyContent="center"
                alignItems="center"
                rowGap="4"
              >
                {navigationLinkList.map(
                  ({ title, href }, index): React.ReactNode => (
                    <Link
                      as={NextLink}
                      key={`#${title} - ${index}`}
                      href={`/#${href}`}
                      color={href === activeHref ? "primary" : "text"}
                      fontWeight="medium"
                      fontFamily="mono"
                      fontSize={{ base: "1.1rem", md: "1.35rem" }}
                      _hover={{
                        color: "primary",
                        textDecoration: "none",
                      }}
                      onClick={onClose}
                    >
                      {index}:{title.toLowerCase()}
                    </Link>
                  )
                )}
              </Flex>
            </Flex>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Show>
  );
}
