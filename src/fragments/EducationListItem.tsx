import * as React from "react";
import TreeListItem from "./TreeListItem";
import type { Education } from "@/types";

type EducationListItemProps = Education & { isLast?: boolean };

export default function EducationListItem({ school, competence, years, isLast }: EducationListItemProps): React.JSX.Element {
  return (
    <TreeListItem
      title={school}
      subtitle={competence}
      meta={years}
      isLast={isLast}
    />
  );
}
