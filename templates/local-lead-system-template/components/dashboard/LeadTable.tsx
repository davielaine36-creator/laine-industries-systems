import Link from "next/link";
import type { Lead } from "@/lib/types";
import { formatDate, isOverdue } from "@/lib/utils";
import { StatusBadge, PriorityBadge } from "./StatusBadge";

// Simple pipeline-as-a-table. Drag-and-drop is intentionally out of scope for v1.
export function LeadTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
        No leads yet. Submissions from the website form will appear here.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Service</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Priority</th>
            <th className="px-4 py-3 font-medium">Next Follow-Up</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-slate-50">
              <td className="px-4 py-3">
                <Link
                  href={`/dashboard/leads/${lead.id}`}
                  className="font-medium text-brand hover:underline"
                >
                  {lead.name}
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                {lead.service_requested ?? "—"}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={lead.status} />
              </td>
              <td className="px-4 py-3">
                <PriorityBadge priority={lead.priority} />
              </td>
              <td className="px-4 py-3">
                <span
                  className={
                    isOverdue(lead.next_follow_up_date) &&
                    lead.status !== "completed" &&
                    lead.status !== "lost"
                      ? "font-medium text-red-600"
                      : "text-slate-600"
                  }
                >
                  {formatDate(lead.next_follow_up_date)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
