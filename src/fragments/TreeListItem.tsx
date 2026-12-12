import * as React from "react";
import { Flex, Text } from "@chakra-ui/react";

type TreeListItemProps = {
  title: string;
  subtitle: string;
  meta: string;
  isLast?: boolean;
};

// One entry of a `tree`-style list, connectors drawn with borders so they stay continuous.
export default function TreeListItem({ title, subtitle, meta, isLast = false }: TreeListItemProps): React.JSX.Element {
  return (
    <Flex
      position="relative"
      direction="column"
      fontSize="sm"
      lineHeight="1.6"
      paddingLeft={7}
      paddingBottom={isLast ? 0 : 4}
      _before={{
        content: '""',
        position: "absolute",
        left: "0.35rem",
        top: 0,
        bottom: isLast ? "auto" : 0,
        height: isLast ? "0.8em" : "auto",
        borderLeft: "1px solid",
        borderColor: "secondary",
        opacity: 0.5,
      }}
      _after={{
        content: '""',
        position: "absolute",
        left: "0.35rem",
        top: "0.8em",
        width: "1rem",
        borderTop: "1px solid",
        borderColor: "secondary",
        opacity: 0.5,
      }}
    >
      <Text fontWeight="600">{title}</Text>
      <Text color="secondary">{subtitle}</Text>
      <Text
        color="primary"
        fontSize="xs"
      >
        {meta}
      </Text>
    </Flex>
  );
}
