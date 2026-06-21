import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Lead, Note } from "@/lib/types";
import { LeadEditForm } from "@/components/dashboard/LeadEditForm";
import { NoteForm } from "@/components/dashboard/NoteForm";
import { StatusBadge, PriorityBadge } from "@/components/dashboard/StatusBadge";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();

  const { data: lead } = await supabase
    .from("leads")
    .select("*")
    .eq("id", params.id)
    .maybeSingle();

  if (!lead) notFound();
  const l = lead as Lead;

  const { data: notesData } = await supabase
    .from("notes")
    .select("*")
    .eq("lead_id", l.id)
    .order("created_at", { ascending: false });
  const notes = (notesData ?? []) as Note[];

  return (
    <div className="space-y-6">
      <Link href="/dashboard/leads" className="text-sm text-brand hover:underline">
        ← Back to leads
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-slate-900">{l.name}</h1>
        <StatusBadge status={l.status} />
        <PriorityBadge priority={l.priority} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: contact + AI */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Contact
            </h2>
            <dl className="grid gap-3 sm:grid-cols-2 text-sm">
              <Info label="Email" value={l.email} />
              <Info label="Phone" value={l.phone} />
              <Info label="Service" value={l.service_requested} />
              <Info label="Source" value={l.source} />
              <Info label="Estimated value" value={formatCurrency(l.estimated_value)} />
              <Info label="Created" value={formatDate(l.created_at)} />
            </dl>
            {l.message && (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Message
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                  {l.message}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-brand-light bg-brand-light/30 p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-600">
              AI Summary
            </h2>
            {l.ai_summary ? (
              <div className="space-y-3 text-sm text-slate-700">
                <p>{l.ai_summary}</p>
                {l.ai_next_step && (
                  <p>
                    <span className="font-semibold">Recommended next step: </span>
                    {l.ai_next_step}
                  </p>
                )}
                {l.ai_draft_reply && (
                  <div>
                    <p className="font-semibold">Suggested reply:</p>
                    <p className="mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-3">
                      {l.ai_draft_reply}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No AI summary yet. Set ANTHROPIC_API_KEY to enable automatic
                summaries on new leads.
              </p>
            )}
          </div>

          {/* Notes */}
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Notes
            </h2>
            <NoteForm leadId={l.id} />
            <ul className="mt-4 space-y-3">
              {notes.length === 0 && (
                <li className="text-sm text-slate-400">No notes yet.</li>
              )}
              {notes.map((n) => (
                <li
                  key={n.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm"
                >
                  <p className="whitespace-pre-wrap text-slate-700">{n.note}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {n.created_by ?? "owner"} · {formatDate(n.created_at)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: edit form */}
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Manage
            </h2>
            <LeadEditForm lead={l} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="text-slate-800">{value || "—"}</dd>
    </div>
  );
}
