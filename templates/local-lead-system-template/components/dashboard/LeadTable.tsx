import Link from "next/link";
import type { Lead } from "@/lib/types";
import { formatDate, isOverdue } from "@/lib/utils";
import { StatusBadge, PriorityBadge } from "./StatusBadge";

// Simple pipeline-as-a-table. Drag-and-drop is intentionally out of scope for v1.
export function LeadTable({ leads }: { leads: Lead[] }) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line p-10 text-center text-sm text-muted">
        No leads here yet. Submissions from the website form will appear here.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="min-w-full divide-y divide-line text-sm">
        <thead className="bg-surface2 text-left text-xs uppercase tracking-wide text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Name</th>
            <th className="px-4 py-3 font-medium">Service</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Priority</th>
            <th className="px-4 py-3 font-medium">Next Follow-Up</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {leads.map((lead) => {
            const overdue =
              isOverdue(lead.next_follow_up_date) &&
              lead.status !== "completed" &&
              lead.status !== "lost";
            return (
              <tr key={lead.id} className="hover:bg-surface2">
                <td className="px-4 py-3">
                  <Link
                    href={`/dashboard/leads/${lead.id}`}
                    className="font-medium text-brand hover:underline"
                  >
                    {lead.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-muted">
                  {lead.service_requested ?? "—"}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="px-4 py-3">
                  <PriorityBadge priority={lead.priority} />
                </td>
                <td className="px-4 py-3">
                  <span className={overdue ? "font-medium text-red-600" : "text-muted"}>
                    {formatDate(lead.next_follow_up_date)}
                  </span>
                  {overdue && (
                    <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-red-700">
                      Overdue
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
