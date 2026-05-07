"use client";

import { Button } from "@/components/ui/Button";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ open, title, message, onConfirm, onCancel }: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 16,
      zIndex: 50,
    }}>
      <div style={{
        width: "100%",
        maxWidth: 420,
        background: "white",
        borderRadius: 16,
        padding: 24,
      }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <p style={{ marginTop: 12, color: "#4b5563" }}>{message}</p>
        <div style={{ marginTop: 20, display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" type="button" onClick={onConfirm}>Confirm</Button>
        </div>
      </div>
    </div>
  );
}
