import { STATUS_LABELS, type LeadStatus, type LeadPriority } from "@/lib/types";

const statusColors: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-indigo-100 text-indigo-800",
  estimate_sent: "bg-amber-100 text-amber-200",
  booked: "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  lost: "bg-surface2 text-muted",
  follow_up_later: "bg-cyan-100 text-cyan-800",
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

const priorityColors: Record<LeadPriority, string> = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-300",
  low: "bg-surface2 text-muted",
};

export function PriorityBadge({ priority }: { priority: LeadPriority }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${priorityColors[priority]}`}
    >
      {priority}
    </span>
  );
}
