import Link from "next/link";
import { notFound } from "next/navigation";
import { getLead, getNotes, isDemoMode } from "@/lib/queries";
import type { Note } from "@/lib/types";
import { LeadEditForm } from "@/components/dashboard/LeadEditForm";
import { NoteForm } from "@/components/dashboard/NoteForm";
import { StatusBadge, PriorityBadge } from "@/components/dashboard/StatusBadge";
import { formatDate, formatCurrency } from "@/lib/utils";

export default async function LeadDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const lead = await getLead(params.id);
  if (!lead) notFound();

  const notes: Note[] = await getNotes(lead.id);
  const demo = isDemoMode();

  return (
    <div className="space-y-6">
      <Link href="/dashboard/leads" className="text-sm text-brand hover:underline">
        ← Back to leads
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-semibold text-stone-900">{lead.name}</h1>
        <StatusBadge status={lead.status} />
        <PriorityBadge priority={lead.priority} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: contact + AI + notes */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
              Contact
            </h2>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <Info label="Email" value={lead.email} />
              <Info label="Phone" value={lead.phone} />
              <Info label="Service" value={lead.service_requested} />
              <Info label="Source" value={lead.source} />
              <Info label="Estimated value" value={formatCurrency(lead.estimated_value)} />
              <Info label="Last contacted" value={formatDate(lead.last_contacted_at)} />
            </dl>
            {lead.message && (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-wide text-stone-500">
                  Message
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-stone-700">
                  {lead.message}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-brand-light bg-brand-light/25 p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-600">
              AI Summary
            </h2>
            {lead.ai_summary ? (
              <div className="space-y-3 text-sm text-stone-700">
                <p>{lead.ai_summary}</p>
                {lead.ai_next_step && (
                  <p>
                    <span className="font-semibold">Recommended next step: </span>
                    {lead.ai_next_step}
                  </p>
                )}
                {lead.ai_draft_reply && (
                  <div>
                    <p className="font-semibold">Suggested reply:</p>
                    <p className="mt-1 whitespace-pre-wrap rounded-lg bg-white/80 p-3">
                      {lead.ai_draft_reply}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-stone-500">
                No AI summary yet. Set ANTHROPIC_API_KEY to generate summaries on
                new leads automatically.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
              Notes
            </h2>
            <NoteForm leadId={lead.id} />
            <ul className="mt-4 space-y-3">
              {notes.length === 0 && (
                <li className="text-sm text-stone-400">No notes yet.</li>
              )}
              {notes.map((n) => (
                <li
                  key={n.id}
                  className="rounded-lg border border-stone-100 bg-stone-50 p-3 text-sm"
                >
                  <p className="whitespace-pre-wrap text-stone-700">{n.note}</p>
                  <p className="mt-1 text-xs text-stone-400">
                    {n.created_by ?? "owner"} · {formatDate(n.created_at)}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: manage */}
        <div className="space-y-4">
          <div className="rounded-xl border border-stone-200 bg-white p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
              Manage
            </h2>
            <LeadEditForm lead={lead} />
            {demo && (
              <p className="mt-3 text-xs text-amber-600">
                Demo mode — changes aren&apos;t saved.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-stone-500">{label}</dt>
      <dd className="text-stone-800">{value || "—"}</dd>
    </div>
  );
}
