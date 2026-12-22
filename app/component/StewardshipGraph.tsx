"use client";

import dynamic from "next/dynamic";
import type { GraphData } from "@/lib/graph";

const HEIGHT = "70vh";

// The graph library is large and only draws in the browser, so it loads after
// the rest of the page.
const ForceLayoutGraph = dynamic(() => import("./ForceLayoutGraph"), {
  ssr: false,
  loading: () => <div style={{ height: HEIGHT }} />,
});

const LEGEND = [
  { dot: "dot-clause", label: "Relationship" },
  { dot: "dot-actant", label: "Actant" },
  { dot: "dot-agent", label: "Agent" },
];

export default function StewardshipGraph({
  graph,
  space,
}: {
  graph: GraphData;
  space: string;
}) {
  return (
    <>
      <ForceLayoutGraph graph={graph} space={space} height={HEIGHT} />
      <div className="legend">
        {LEGEND.map(({ dot, label }) => (
          <div key={dot} className="legend_item">
            <span className={dot}></span>
            <span>- {label}</span>
          </div>
        ))}
      </div>
    </>
  );
}
