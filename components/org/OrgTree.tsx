"use client";

import { memo } from "react";
import { Position } from "@/types/position";
import OrgNode from "@/components/org/OrgNode";

type OrgTreeProps = {
  nodes: Position[];
  selected: string | null;
  onSelect: (node: Position) => void;
};

function OrgTree({ nodes, selected, onSelect }: OrgTreeProps) {
  return (
    <div>
      {nodes.map((node) => (
        <OrgNode
          key={node.id}
          node={node}
          selected={selected}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default memo(OrgTree);
