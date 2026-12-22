import Link from "next/link";
import type { Relationship } from "@/types";
import Clause from "./Clause";

export default function Clauses({
  relationships,
  space,
  className = "",
}: {
  relationships: Relationship[];
  space: string;
  className?: string;
}) {
  return relationships.map((relationship) => (
    <Link
      key={relationship.id}
      href={`/${space}/relationship/display/${relationship.id}`}
      className={`card ${className}`}
    >
      <Clause
        name={relationship.name}
        rightHolders={relationship.rightHolder}
        responsibilityHolders={relationship.responsibilityHolder}
      />
    </Link>
  ));
}
