"use client";
import { useEffect, useRef, useState } from "react";

/** Copies a ready-made message, and says so for a moment. */
export function Copy({ text, label }: { text: string; label: string }) {
  const [said, setSaid] = useState<"" | "Copied" | "Press and hold to copy">("");
  const t = useRef(0);
  useEffect(() => () => window.clearTimeout(t.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setSaid("Copied");
    } catch {
      setSaid("Press and hold to copy");
    }
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setSaid(""), 2200);
  };
  return (
    <button
      type="button"
      onClick={() => void copy()}
      data-track={`Copy: ${label}`}
      aria-label={`Copy: ${label}`}
    >
      <span aria-live="polite">{said || "Copy"}</span>
    </button>
  );
}
