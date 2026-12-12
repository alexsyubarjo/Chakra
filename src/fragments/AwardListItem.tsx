import * as React from "react";
import TreeListItem from "./TreeListItem";
import type { Award } from "@/types";

type AwardListItemProps = Award & { isLast?: boolean };

export default function AwardListItem({ award, place, years, isLast }: AwardListItemProps): React.JSX.Element {
  return (
    <TreeListItem
      title={award}
      subtitle={place}
      meta={years}
      isLast={isLast}
    />
  );
}
