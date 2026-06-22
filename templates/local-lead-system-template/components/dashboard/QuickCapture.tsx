"use client";

import { useState } from "react";
import type { IntakeProposal } from "@/lib/intake";
import { ProposalReview } from "./ProposalReview";

// Quick Capture (C3 + C4). The owner types a natural update; we parse it with
// AI into a structured proposal and show a review screen to approve/edit/reject.
// Approve does NOT write yet — the apply-to-records step is C5. Voice is still a
// shell (later phase).
type Status =
  | "idle"
  | "parsing"
  | "review"
  | "approved"
  | "error"
  | "unconfigured";

export function QuickCapture({ demo }: { demo: boolean }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [proposal, setProposal] = useState<IntakeProposal | null>(null);

  async function onSend() {
    if (!text.trim()) return;
    setStatus("parsing");
    setMessage(null);
    try {
      const res = await fetch("/api/intake/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json().catch(() => ({}));

      if (data?.ok && data.proposal) {
        setProposal(data.proposal as IntakeProposal);
        setStatus("review");
        return;
      }
      if (data?.reason === "unconfigured") {
        setStatus("unconfigured");
        setMessage(data.message ?? "AI capture isn't switched on yet.");
        return;
      }
      setStatus("error");
      setMessage(
        data?.message ?? "Something went wrong reading that. Please try again.",
      );
    } catch {
      setStatus("error");
      setMessage("Network hiccup — please try again.");
    }
  }

  function onApprove() {
    setStatus("approved");
    setProposal(null);
    setMessage(
      demo
        ? "Approved in demo — nothing was saved. In live mode this will create the records (coming in the apply step)."
        : "Approved — saving to your records arrives in the next step (C5). Nothing was written yet.",
    );
  }

  function reset() {
    setText("");
    setProposal(null);
    setMessage(null);
    setStatus("idle");
  }

  function onVoice() {
    setMessage("Voice capture is coming soon. For now, type your update above.");
    setStatus("idle");
  }

  const showForm = status !== "review";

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

      {showForm && (
        <>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (status !== "parsing") setMessage(null);
            }}
            rows={3}
            disabled={status === "parsing"}
            placeholder="e.g. James wants a quote for the driveway next Friday, around $400. Follow up tomorrow."
            className="mt-3 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand disabled:opacity-60"
          />

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSend}
              disabled={!text.trim() || status === "parsing"}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
            >
              {status === "parsing" ? "Reading…" : "Send to system"}
            </button>

            <button
              type="button"
              onClick={onVoice}
              disabled={status === "parsing"}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-app px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-brand hover:text-ink disabled:opacity-50"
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

            {status === "approved" && (
              <button
                type="button"
                onClick={reset}
                className="text-sm font-medium text-brand hover:underline"
              >
                Capture another
              </button>
            )}
          </div>
        </>
      )}

      {status === "review" && proposal && (
        <ProposalReview
          proposal={proposal}
          demo={demo}
          onApprove={onApprove}
          onReject={reset}
        />
      )}

      {message && (
        <p
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            status === "approved"
              ? "border border-brand/30 bg-brand-light/20 text-ink"
              : status === "unconfigured"
                ? "border border-line bg-app text-muted"
                : "border border-amber-500/30 bg-amber-500/10 text-amber-200"
          }`}
        >
          {message}
        </p>
      )}
    </section>
  );
}
