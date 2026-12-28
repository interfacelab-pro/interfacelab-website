"use client";

import { useEffect, useId, useRef } from "react";
import { useWords } from "@/components/Words";

/** Shown when the browser blocks the clipboard: a field with its text selected. */
export function CopyFallback({ value }: { value: string }) {
  const buttons = useWords();
  const id = useId();
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    field.current?.focus();
    field.current?.select();
  }, []);

  return (
    <span className="copy-fallback">
      <label className="copy-fallback-label" htmlFor={id}>
        {buttons.copyFallback}
      </label>
      <input className="copy-fallback-field" id={id} ref={field} value={value} readOnly />
    </span>
  );
}
