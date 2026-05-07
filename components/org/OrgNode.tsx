"use client";

import { memo } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import { Position } from "@/types/position";

type OrgNodeProps = {
  node: Position;
  onSelect: (node: Position) => void;
  selected: string | null;
};

function OrgNode({ node, onSelect, selected }: OrgNodeProps) {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: node.id,
  });

  const { setNodeRef: dropRef } = useDroppable({
    id: node.id,
  });

  return (
    <div ref={dropRef} className="org-node">
      <div
        ref={setNodeRef}
        {...listeners}
        {...attributes}
        onClick={() => onSelect(node)}
        className={`org-label ${selected === node.id ? "selected" : ""}`}
      >
        <span>{node.name}</span>
        <span style={{ fontSize: 12, color: "#6b7280" }}>
          {node.status === "inactive" ? "Inactive" : "Active"}
        </span>
      </div>

      {node.children?.map((child) => (
        <OrgNode
          key={child.id}
          node={child}
          onSelect={onSelect}
          selected={selected}
        />
      ))}
    </div>
  );
}

export default memo(OrgNode);
