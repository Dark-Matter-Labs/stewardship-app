import type { Actant, Person, Relationship } from "@/types";

export const NodeGroup = { Agent: 1, Actant: 2, Relationship: 3 } as const;

export type NodeDatum = {
  id: string;
  label: string;
  color: string;
  group: number;
};

export type LinkDatum = {
  source: string;
  target: string;
  color: string;
  dashed: boolean;
};

export type GraphData = { nodes: NodeDatum[]; links: LinkDatum[] };

/** Nodes are keyed by document id, so two documents may share a name. */
export function buildGraph(
  relationships: Relationship[],
  actants: Actant[],
  agents: Person[],
): GraphData {
  const node = (doc: Person | Relationship, color: string, group: number) => ({
    id: doc.id,
    label: doc.name,
    color,
    group,
  });

  const nodes = [
    ...relationships.map((r) => node(r, "#000000", NodeGroup.Relationship)),
    ...actants.map((a) => node(a, "#277da1", NodeGroup.Actant)),
    ...[...agents].reverse().map((a) => node(a, "#DA8383", NodeGroup.Agent)),
  ];

  const links = [
    ...actants.flatMap((actant) =>
      actant.agents.map((agent) => ({
        source: agent.id,
        target: actant.id,
        color: "#a2bbb7",
        dashed: true,
      })),
    ),
    ...relationships.flatMap((relationship) =>
      [...relationship.responsibilityHolder, ...relationship.rightHolder].map(
        (holder) => ({
          source: relationship.id,
          target: holder.id,
          color: "#e4adad",
          dashed: false,
        }),
      ),
    ),
  ];

  // A holder can belong to another space and then has no node here.
  const ids = new Set(nodes.map(({ id }) => id));
  return {
    nodes,
    links: links.filter((l) => ids.has(l.source) && ids.has(l.target)),
  };
}
