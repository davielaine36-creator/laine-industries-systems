import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  PIPELINE_STATUSES,
  STATUS_LABELS,
  LEAD_STATUSES,
  type Lead,
  type LeadStatus,
} from "@/lib/types";
import { LeadTable } from "@/components/dashboard/LeadTable";

// Leads list + lightweight pipeline counts. Filterable by ?status=.
export default async function LeadsPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const supabase = createClient();

  const { data } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  const allLeads = (data ?? []) as Lead[];

  const activeFilter = LEAD_STATUSES.includes(searchParams.status as LeadStatus)
    ? (searchParams.status as LeadStatus)
    : null;

  const leads = activeFilter
    ? allLeads.filter((l) => l.status === activeFilter)
    : allLeads;

  const countByStatus = (s: LeadStatus) =>
    allLeads.filter((l) => l.status === s).length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Leads</h1>

      {/* Pipeline summary */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {PIPELINE_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/dashboard/leads?status=${s}`}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center hover:border-brand"
          >
            <div className="text-xs text-slate-500">{STATUS_LABELS[s]}</div>
            <div className="text-lg font-semibold text-slate-900">
              {countByStatus(s)}
            </div>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3 text-sm">
        <span className="text-slate-500">
          {activeFilter ? `Filtered: ${STATUS_LABELS[activeFilter]}` : "All leads"}
        </span>
        {activeFilter && (
          <Link href="/dashboard/leads" className="text-brand hover:underline">
            Clear filter
          </Link>
        )}
      </div>

      <LeadTable leads={leads} />
    </div>
  );
}
