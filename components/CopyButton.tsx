"use client";

import { CopyFallback } from "@/components/CopyFallback";
import { useCopy } from "@/lib/use-copy";

type CopyButtonProps = { value: string; label: string; doneLabel: string };

export function CopyButton({ value, label, doneLabel }: CopyButtonProps) {
  const { state, copy } = useCopy(value);
  return (
    <span className="copy">
      <button type="button" className="button-quiet" onClick={copy}>
        {label}
      </button>
      <span className="copy-status" role="status">
        {state === "copied" ? doneLabel : ""}
      </span>
      {state === "failed" ? <CopyFallback value={value} /> : null}
    </span>
  );
}
