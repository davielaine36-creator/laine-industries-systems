"use client";

import { useState } from "react";
import { LEAD_STATUSES, STATUS_LABELS } from "@/lib/types";
import type { LeadStatus } from "@/lib/types";
import {
  INTENT_LABELS,
  type IntakeProposal,
  type IntakeTarget,
  type LeadCandidate,
} from "@/lib/intake";

const NEW_TARGET = "__new__";

// Review AI Update (C3 + C4 + target resolution for C5). Shows what the
// assistant understood, lets the owner edit key fields, choose the target lead
// for update-type intents, then Approve / Reject. Approve writes via the parent.
export function ProposalReview({
  proposal,
  demo,
  needsTarget,
  candidates,
  busy,
  onApprove,
  onReject,
}: {
  proposal: IntakeProposal;
  demo: boolean;
  needsTarget: boolean;
  candidates: LeadCandidate[];
  busy: boolean;
  onApprove: (edited: IntakeProposal, target: IntakeTarget) => void;
  onReject: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<IntakeProposal>(proposal);
  // Preselect when there's exactly one match; otherwise force an explicit choice.
  const [selected, setSelected] = useState<string>(
    needsTarget && candidates.length === 1 ? candidates[0].id : "",
  );

  const confidencePct = Math.round(draft.confidence * 100);
  const targetMissing = needsTarget && selected === "";

  function setField<K extends keyof IntakeProposal["fields"]>(
    key: K,
    value: IntakeProposal["fields"][K],
  ) {
    setDraft((d) => ({ ...d, fields: { ...d.fields, [key]: value } }));
  }

  function approve() {
    const target: IntakeTarget = needsTarget
      ? { leadId: selected === NEW_TARGET ? null : selected || null, createNew: selected === NEW_TARGET }
      : { leadId: null, createNew: false };
    onApprove(draft, target);
  }

  const inputCls =
    "mt-1 w-full rounded-lg border border-line bg-app px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
  const labelCls = "text-xs font-medium uppercase tracking-wide text-faint";

  return (
    <div className="mt-4 rounded-xl border border-brand/30 bg-app p-4">
      {/* Header: intent + confidence. */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex rounded-full bg-brand-light/60 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-dark">
            {INTENT_LABELS[draft.intent]}
          </span>
          <span className="text-sm font-medium text-ink">Review AI update</span>
        </div>
        <span className="text-xs text-muted">{confidencePct}% confident</span>
      </div>

      {draft.summary && <p className="mt-2 text-sm text-ink">{draft.summary}</p>}

      {/* Original text. */}
      <div className="mt-3 rounded-lg border border-line bg-surface px-3 py-2">
        <p className={labelCls}>You said</p>
        <p className="mt-0.5 text-sm italic text-muted">
          &ldquo;{draft.transcript}&rdquo;
        </p>
      </div>

      {/* Target resolution for update-type intents. */}
      {needsTarget && (
        <div className="mt-4">
          <p className={labelCls}>Apply to</p>
          <div className="mt-1.5 space-y-1.5">
            {candidates.map((c) => (
              <label
                key={c.id}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm"
              >
                <input
                  type="radio"
                  name="intake-target"
                  value={c.id}
                  checked={selected === c.id}
                  onChange={() => setSelected(c.id)}
                />
                <span className="font-medium text-ink">{c.name}</span>
                <span className="text-muted">
                  {c.service_requested ? `· ${c.service_requested} ` : ""}
                  · {STATUS_LABELS[c.status as LeadStatus] ?? c.status}
                </span>
              </label>
            ))}
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-line px-3 py-2 text-sm">
              <input
                type="radio"
                name="intake-target"
                value={NEW_TARGET}
                checked={selected === NEW_TARGET}
                onChange={() => setSelected(NEW_TARGET)}
              />
              <span className="font-medium text-ink">Create as a new lead</span>
            </label>
          </div>
          {targetMissing && (
            <p className="mt-1.5 text-xs text-amber-300">
              Choose which lead this is about (or create a new one) to approve.
            </p>
          )}
        </div>
      )}

      {/* Fields — read view vs edit view. */}
      {editing ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className={labelCls}>Name</span>
            <input
              className={inputCls}
              value={draft.fields.name ?? ""}
              onChange={(e) => setField("name", e.target.value || null)}
            />
          </label>
          <label className="block">
            <span className={labelCls}>Service</span>
            <input
              className={inputCls}
              value={draft.fields.service_requested ?? ""}
              onChange={(e) =>
                setField("service_requested", e.target.value || null)
              }
            />
          </label>
          <label className="block">
            <span className={labelCls}>Status</span>
            <select
              className={inputCls}
              value={draft.fields.status ?? ""}
              onChange={(e) =>
                setField("status", (e.target.value || null) as LeadStatus | null)
              }
            >
              <option value="">—</option>
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={labelCls}>Follow-up date</span>
            <input
              type="date"
              className={inputCls}
              value={draft.fields.next_follow_up_date ?? ""}
              onChange={(e) =>
                setField("next_follow_up_date", e.target.value || null)
              }
            />
          </label>
          <label className="block">
            <span className={labelCls}>Estimated value</span>
            <input
              type="number"
              inputMode="decimal"
              className={inputCls}
              value={draft.fields.estimated_value ?? ""}
              onChange={(e) =>
                setField(
                  "estimated_value",
                  e.target.value === "" ? null : Number(e.target.value),
                )
              }
            />
          </label>
          <label className="block sm:col-span-2">
            <span className={labelCls}>Suggested reply</span>
            <textarea
              rows={3}
              className={inputCls}
              value={draft.suggested_reply ?? ""}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  suggested_reply: e.target.value || null,
                }))
              }
            />
          </label>
        </div>
      ) : (
        <dl className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          <Row label="Name" value={draft.fields.name} />
          <Row label="Service" value={draft.fields.service_requested} />
          <Row
            label="Status"
            value={draft.fields.status ? STATUS_LABELS[draft.fields.status] : null}
          />
          <Row label="Follow-up" value={draft.fields.next_follow_up_date} />
          <Row
            label="Est. value"
            value={
              draft.fields.estimated_value != null
                ? `$${draft.fields.estimated_value}`
                : null
            }
          />
          <Row label="Source" value={draft.fields.source} />
          {draft.fields.note && (
            <div className="sm:col-span-2">
              <Row label="Note" value={draft.fields.note} />
            </div>
          )}
          {draft.task?.description && (
            <div className="sm:col-span-2">
              <Row
                label="Task"
                value={
                  draft.task.due_date
                    ? `${draft.task.description} (due ${draft.task.due_date})`
                    : draft.task.description
                }
              />
            </div>
          )}
          {draft.suggested_reply && (
            <div className="mt-1 sm:col-span-2">
              <p className={labelCls}>Suggested reply</p>
              <p className="mt-0.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink">
                {draft.suggested_reply}
              </p>
            </div>
          )}
        </dl>
      )}

      {/* Controls. */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={approve}
          disabled={busy || targetMissing}
          className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-50"
        >
          {busy ? "Saving…" : "Approve"}
        </button>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          disabled={busy}
          className="rounded-lg border border-line bg-app px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand disabled:opacity-50"
        >
          {editing ? "Done editing" : "Edit"}
        </button>
        <button
          type="button"
          onClick={onReject}
          disabled={busy}
          className="rounded-lg px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink disabled:opacity-50"
        >
          Reject
        </button>
        <span className="ml-auto text-xs text-faint">
          {demo ? "Demo — nothing will be saved" : "Saves to your records on approve"}
        </span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-faint">
        {label}
      </dt>
      <dd className="text-sm text-ink">{value || "—"}</dd>
    </div>
  );
}
