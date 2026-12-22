"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { VisGraph, VisSingleContainer } from "@unovis/react";
import { Graph, GraphLayoutType, GraphLinkStyle } from "@unovis/ts";
import {
  NodeGroup,
  type GraphData,
  type LinkDatum,
  type NodeDatum,
} from "@/lib/graph";

// Unovis compares props by identity, so these stay outside the component.
const nodeGroup = (node: NodeDatum) => String(node.group);
const nodeFill = (node: NodeDatum) => node.color;
const nodeLabel = (node: NodeDatum) => node.label;
const linkStroke = (link: LinkDatum) => link.color;
const linkStyle = (link: LinkDatum) =>
  link.dashed ? GraphLinkStyle.Dashed : GraphLinkStyle.Solid;

const DISPLAY_ROUTES: Record<number, string | undefined> = {
  [NodeGroup.Relationship]: "relationship",
  [NodeGroup.Actant]: "actant",
};

export default function ForceLayoutGraph({
  graph,
  space,
  height,
}: {
  graph: GraphData;
  space: string;
  height: string;
}) {
  const router = useRouter();

  const events = useMemo(
    () => ({
      [Graph.selectors.node]: {
        click: (node: NodeDatum) => {
          const route = DISPLAY_ROUTES[node.group];
          if (route) router.push(`/${space}/${route}/display/${node.id}`);
        },
      },
    }),
    [router, space],
  );

  return (
    <VisSingleContainer data={graph} height={height}>
      <VisGraph<NodeDatum, LinkDatum>
        layoutType={GraphLayoutType.Concentric}
        layoutNodeGroup={nodeGroup}
        nodeFill={nodeFill}
        nodeLabel={nodeLabel}
        nodeLabelTrim={false}
        nodeSize={40}
        events={events}
        linkStroke={linkStroke}
        linkStyle={linkStyle}
        linkArrow={true}
      />
    </VisSingleContainer>
  );
}
