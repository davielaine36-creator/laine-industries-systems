import Link from "next/link";
import { getLeads } from "@/lib/queries";
import type { Lead } from "@/lib/types";
import {
  overdueFollowUps,
  dueToday,
  estimateWaiting,
  staleNewLeads,
  followUpLater,
  recentlyCompleted,
} from "@/lib/attention";
import { formatDate, formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/dashboard/StatusBadge";

// The follow-up system is the core value. This screen is organized by ATTENTION,
// not by storage: overdue, due today, waiting on customer, going cold, etc.
export default async function FollowUpsPage() {
  const leads = await getLeads();

  const buckets = [
    {
      title: "Overdue",
      tone: "danger" as const,
      hint: "Follow-up date has passed.",
      leads: overdueFollowUps(leads),
    },
    {
      title: "Due today",
      tone: "warn" as const,
      hint: "Reach out today.",
      leads: dueToday(leads),
    },
    {
      title: "Estimates waiting on customer",
      tone: "info" as const,
      hint: "Estimate sent, no response yet.",
      leads: estimateWaiting(leads),
    },
    {
      title: "New leads going cold",
      tone: "warn" as const,
      hint: "Uncontacted for more than 24 hours.",
      leads: staleNewLeads(leads),
    },
    {
      title: "Follow up later",
      tone: "muted" as const,
      hint: "Parked for now — don't forget them.",
      leads: followUpLater(leads),
    },
    {
      title: "Recently completed — request a review",
      tone: "ok" as const,
      hint: "Happy customers worth asking.",
      leads: recentlyCompleted(leads).slice(0, 10),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Follow-Ups</h1>
        <p className="text-sm text-stone-500">
          Everyone who needs attention, grouped by what to do next.
        </p>
      </div>

      {buckets.map((b) => (
        <Bucket key={b.title} {...b} />
      ))}
    </div>
  );
}

const toneStyles = {
  danger: "text-red-700",
  warn: "text-amber-700",
  info: "text-sky-700",
  ok: "text-green-700",
  muted: "text-stone-500",
};

function Bucket({
  title,
  hint,
  tone,
  leads,
}: {
  title: string;
  hint: string;
  tone: keyof typeof toneStyles;
  leads: Lead[];
}) {
  return (
    <section className="rounded-xl border border-stone-200 bg-white">
      <div className="flex items-baseline justify-between border-b border-stone-100 px-4 py-3">
        <h2 className={`text-sm font-semibold ${toneStyles[tone]}`}>
          {title}
          <span className="ml-2 text-stone-400">{leads.length}</span>
        </h2>
        <span className="text-xs text-stone-400">{hint}</span>
      </div>
      {leads.length === 0 ? (
        <p className="px-4 py-4 text-sm text-stone-400">Nothing here.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {leads.map((l) => (
            <li
              key={l.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0">
                <Link
                  href={`/dashboard/leads/${l.id}`}
                  className="font-medium text-brand hover:underline"
                >
                  {l.name}
                </Link>
                <p className="truncate text-xs text-stone-500">
                  {l.service_requested ?? "—"}
                </p>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="hidden text-stone-500 sm:inline">
                  {formatCurrency(l.estimated_value)}
                </span>
                <StatusBadge status={l.status} />
                <span className="hidden w-20 text-right text-stone-500 sm:inline">
                  {formatDate(l.next_follow_up_date)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
