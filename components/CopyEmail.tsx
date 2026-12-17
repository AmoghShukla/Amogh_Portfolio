"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "pending" | "done" | "error">(
    "idle",
  );
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    if (state === "pending") return;
    window.clearTimeout(timer.current);
    setState("pending");
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("error");
      return;
    }
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  }
  return (
    <div className="email-tools">
      <a href={"mailto:" + email}>{email} ↗</a>
      <button
        className="btn copy"
        type="button"
        data-state={state}
        onClick={copy}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <g className="initial">
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1" />
          </g>
          <path className="confirmed" d="m4 12 5 5L20 6" />
        </svg>
        <span aria-live="polite">
          {state === "done"
            ? "Copied"
            : state === "pending"
              ? "Copying…"
              : "Copy email"}
        </span>
      </button>
      {state === "error" && (
        <div role="status">
          Clipboard unavailable. Select the email address to copy it manually.
        </div>
      )}
    </div>
  );
}
