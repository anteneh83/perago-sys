"use client";

import type { ReactNode } from "react";
import { DndContext, useSensor, useSensors, PointerSensor } from "@dnd-kit/core";

type DragLayerProps = {
  children: ReactNode;
  onMove: (from: string, to: string) => void;
};

export default function DragLayer({ children, onMove }: DragLayerProps) {
  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={({ active, over }) => {
        if (!over) return;
        if (active.id === over.id) return;
        onMove(String(active.id), String(over.id));
      }}
    >
      {children}
    </DndContext>
  );
}
