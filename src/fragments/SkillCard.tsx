import * as React from "react";
import Image from "next/image";
import { Flex, Text, Tooltip } from "@chakra-ui/react";
import type { Skill } from "@/types";

type SkillCardProps = Skill;

const LEVEL_BLOCKS: Record<Skill["level"], number> = {
  Basic: 3,
  Intermediate: 6,
  Advanced: 9,
};

const BAR_WIDTH: number = 10;

// One row: icon, name, [██████░░░░] level.
export default function SkillCard({ skillIcon, title, level, description }: SkillCardProps): React.JSX.Element {
  const filled: number = LEVEL_BLOCKS[level] ?? 0;

  return (
    <Tooltip
      placement="top-start"
      label={description}
      backgroundColor="background"
      color="text"
      openDelay={300}
    >
      <Flex
        alignItems="center"
        columnGap={3}
        paddingY={2}
        borderBottomWidth="1px"
        borderColor="border"
        fontSize="sm"
        cursor="default"
        _hover={{ backgroundColor: "card" }}
      >
        <Image
          src={skillIcon}
          alt=""
          width={18}
          height={18}
        />

        <Text
          flex={1}
          noOfLines={1}
        >
          {title}
        </Text>

        <Text
          aria-label={level}
          whiteSpace="pre"
          fontSize="xs"
          letterSpacing="-0.05em"
        >
          <Text
            as="span"
            color="primary"
          >
            {"█".repeat(filled)}
          </Text>
          <Text
            as="span"
            color="border"
          >
            {"█".repeat(BAR_WIDTH - filled)}
          </Text>
        </Text>

        <Text
          width="6.5rem"
          textAlign="right"
          fontSize="xs"
          color="secondary"
          display={{ base: "none", sm: "block" }}
        >
          {level.toLowerCase()}
        </Text>
      </Flex>
    </Tooltip>
  );
}
