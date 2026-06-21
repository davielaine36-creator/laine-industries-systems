"use client";

import { useState } from "react";

// Quick Capture — the "tell the system what happened" box that will feed the
// AI intake parser. THIS IS A UI SHELL (C2): the textarea and buttons are real,
// but nothing is wired to AI or the database yet. On submit we show a calm
// preview note instead of parsing. Voice + parsing land in later phases.
export function QuickCapture() {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);

  function onSend() {
    if (!text.trim()) return;
    setPreview(
      "The assistant will read this and propose leads, tasks, and replies for you to approve — coming soon.",
    );
  }

  function onVoice() {
    setPreview("Voice capture is coming soon. For now, type your update above.");
  }

  return (
    <section className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-brand" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Quick Capture
        </h2>
      </div>

      <p className="mt-2 text-sm text-muted">
        Tell the system what happened — it sorts the details into the right place.
      </p>

      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (preview) setPreview(null);
        }}
        rows={3}
        placeholder="e.g. James wants a quote for the driveway next Friday, around $400. Follow up tomorrow."
        className="mt-3 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
      />

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onSend}
          disabled={!text.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
        >
          Send to system
        </button>

        <button
          type="button"
          onClick={onVoice}
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-app px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-brand hover:text-ink"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
          Voice
        </button>

        <span className="text-xs text-faint">Preview — capture is being wired up.</span>
      </div>

      {preview && (
        <p className="mt-3 rounded-lg border border-brand/30 bg-brand-light/20 px-3 py-2 text-sm text-ink">
          {preview}
        </p>
      )}
    </section>
  );
}
