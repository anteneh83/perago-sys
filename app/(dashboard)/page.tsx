"use client";

import { useMemo, useState } from "react";
import {
  useGetPositionsQuery,
  useUpdatePositionMutation,
} from "@/features/positions/positionApi";
import { buildTree } from "@/utils/buildTree";
import DragLayer from "@/components/org/DragLayer";
import OrgTree from "@/components/org/OrgTree";
import { Position } from "@/types/position";
import { Button } from "@/components/ui/Button";

export default function Page() {
  const { data = [], isLoading } = useGetPositionsQuery();
  const [updatePosition] = useUpdatePositionMutation();
  const [selected, setSelected] = useState<Position | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const activeItems = useMemo(
    () => data.filter((item) => item.status !== "inactive"),
    [data],
  );

  const tree = useMemo(() => buildTree(activeItems), [activeItems]);

  const handleMove = async (from: string, to: string) => {
    if (from === to) return;
    const moved = data.find((item) => item.id === from);
    if (!moved) return;

    try {
      await updatePosition({ ...moved, parentId: to }).unwrap();
      setStatusMessage(`Moved ${moved.name} under target node.`);
      window.setTimeout(() => setStatusMessage(null), 2400);
    } catch (error) {
      setStatusMessage("Unable to complete move. Please try again.");
    }
  };

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ margin: 0 }}>Enterprise Org Chart</h1>
          <p style={{ margin: "8px 0 0", color: "#6b7280" }}>
            Drag and drop positions to restructure your organization.
          </p>
        </div>
        <div>{statusMessage && <span style={{ color: "#2563eb" }}>{statusMessage}</span>}</div>
      </div>

      {isLoading ? (
        <p>Loading positions...</p>
      ) : (
        <DragLayer onMove={handleMove}>
          <OrgTree nodes={tree} selected={selected?.id ?? null} onSelect={setSelected} />
        </DragLayer>
      )}

      {selected && (
        <div style={{ marginTop: 24, padding: 16, background: "#f8fafc", borderRadius: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>{selected.name}</h2>
              <p style={{ margin: "6px 0 0", color: "#6b7280" }}>Selected position details</p>
            </div>
            <Button variant="secondary" type="button" onClick={() => setSelected(null)}>
              Clear
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
