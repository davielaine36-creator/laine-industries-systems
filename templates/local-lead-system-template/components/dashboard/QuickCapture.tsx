"use client";

import { useEffect, useRef, useState } from "react";
import type {
  IntakeProposal,
  IntakeTarget,
  LeadCandidate,
} from "@/lib/intake";
import { applyIntakeProposal } from "@/app/dashboard/intake-actions";
import { ProposalReview } from "./ProposalReview";

// Quick Capture — the full loop. The owner types OR dictates an update; we parse
// it with AI, show a review screen, and on approve write it to Supabase (live)
// or simulate it (demo). Voice uses the browser Web Speech API when available
// and is cleanly disabled when it isn't — no fake buttons.
type Status =
  | "idle"
  | "parsing"
  | "review"
  | "applying"
  | "approved"
  | "error"
  | "unconfigured";

export function QuickCapture({ demo }: { demo: boolean }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [proposal, setProposal] = useState<IntakeProposal | null>(null);
  const [needsTarget, setNeedsTarget] = useState(false);
  const [candidates, setCandidates] = useState<LeadCandidate[]>([]);

  const [voiceSupported, setVoiceSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const baseRef = useRef("");

  useEffect(() => {
    const SR = getSpeechRecognition();
    setVoiceSupported(!!SR);
    return () => recognitionRef.current?.abort?.();
  }, []);

  function toggleVoice() {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const SR = getSpeechRecognition();
    if (!SR) return;
    const rec: SpeechRecognitionLike = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    baseRef.current = text ? text.trim() + " " : "";
    rec.onresult = (e: SpeechRecognitionEventLike) => {
      let s = "";
      for (let i = 0; i < e.results.length; i++) {
        s += e.results[i][0].transcript;
      }
      setText(baseRef.current + s);
      if (status !== "idle") setStatus("idle");
      setMessage(null);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
    recognitionRef.current = rec;
    setListening(true);
  }

  async function onSend() {
    if (!text.trim()) return;
    if (listening) recognitionRef.current?.stop();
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
        setNeedsTarget(!!data.needsTarget);
        setCandidates((data.candidates as LeadCandidate[]) ?? []);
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

  async function onApprove(edited: IntakeProposal, target: IntakeTarget) {
    setStatus("applying");
    try {
      const result = await applyIntakeProposal(edited, target);
      if (result.ok) {
        setProposal(null);
        setStatus("approved");
        setMessage(result.message);
      } else {
        // Stay on the review screen so the owner can fix and retry.
        setStatus("review");
        setMessage(result.message);
      }
    } catch {
      setStatus("review");
      setMessage("Could not save that — please try again.");
    }
  }

  function reset() {
    setText("");
    setProposal(null);
    setCandidates([]);
    setNeedsTarget(false);
    setMessage(null);
    setStatus("idle");
  }

  const inReview = status === "review" || status === "applying";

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

      {!inReview && (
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
              onClick={toggleVoice}
              disabled={!voiceSupported || status === "parsing"}
              aria-pressed={listening}
              title={
                voiceSupported
                  ? "Dictate your update"
                  : "Voice unavailable in this browser"
              }
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
                listening
                  ? "border-brand bg-brand-light/30 text-ink"
                  : "border-line bg-app text-muted hover:border-brand hover:text-ink"
              }`}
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
              {listening
                ? "Listening…"
                : voiceSupported
                  ? "Voice"
                  : "Voice unavailable"}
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

          {!voiceSupported && (
            <p className="mt-2 text-xs text-faint">
              Voice isn&apos;t supported in this browser. Type the update instead.
            </p>
          )}
        </>
      )}

      {inReview && proposal && (
        <ProposalReview
          proposal={proposal}
          demo={demo}
          needsTarget={needsTarget}
          candidates={candidates}
          busy={status === "applying"}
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

// --- Minimal Web Speech API typing (not in the standard DOM lib). ---
interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}
function getSpeechRecognition():
  | (new () => SpeechRecognitionLike)
  | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
