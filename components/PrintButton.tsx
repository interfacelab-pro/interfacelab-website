"use client";

import { Icon } from "@/components/icons";

export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className="button-quiet print-button" onClick={() => window.print()}>
      <Icon name="print" />
      {label}
    </button>
  );
}
