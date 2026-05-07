"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  useAddPositionMutation,
  useDeletePositionMutation,
  useGetPositionsQuery,
  useUpdatePositionMutation,
} from "@/features/positions/positionApi";
import { Position } from "@/types/position";
import { Button } from "@/components/ui/Button";

export default function PositionsPage() {
  const { data = [], isLoading } = useGetPositionsQuery();
  const [addPosition] = useAddPositionMutation();
  const [updatePosition] = useUpdatePositionMutation();
  const [deletePosition] = useDeletePositionMutation();
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState<string>("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeOptions = useMemo(
    () => data.filter((item) => item.status !== "inactive"),
    [data],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;

    await addPosition({
      name: name.trim(),
      parentId: parentId || null,
      status: "active",
    });
    setName("");
    setParentId("");
    setFeedback("New position added.");
    window.setTimeout(() => setFeedback(null), 2400);
  };

  const handleMarkInactive = async (position: Position) => {
    await deletePosition(position.id);
    setFeedback(`${position.name} marked inactive.`);
    window.setTimeout(() => setFeedback(null), 2400);
  };

  return (
    <div className="card">
      <h1 style={{ marginTop: 0 }}>Positions management</h1>
      <p style={{ color: "#6b7280" }}>Add or retire positions with audit-safe update patterns.</p>

      <form onSubmit={handleSubmit} style={{ marginTop: 24 }}>
        <label>
          Position name
          <input
            className="input-field"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Director of Product"
          />
        </label>

        <label>
          Parent position
          <select
            className="select-field"
            value={parentId}
            onChange={(event) => setParentId(event.target.value)}
          >
            <option value="">No parent</option>
            {activeOptions.map((position) => (
              <option key={position.id} value={position.id}>
                {position.name}
              </option>
            ))}
          </select>
        </label>

        <div className="form-row">
          <Button type="submit">Add position</Button>
          <div />
        </div>
      </form>

      {feedback && <p style={{ color: "#2563eb" }}>{feedback}</p>}

      <section style={{ marginTop: 32 }}>
        <h2 style={{ marginBottom: 16 }}>Active positions</h2>
        {isLoading ? (
          <p>Loading positions...</p>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {activeOptions.map((position) => (
              <div key={position.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong>{position.name}</strong>
                  <div style={{ color: "#6b7280", fontSize: 13 }}>
                    Parent: {position.parentId ?? "None"}
                  </div>
                </div>
                <Button variant="danger" type="button" onClick={() => handleMarkInactive(position)}>
                  Mark inactive
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
