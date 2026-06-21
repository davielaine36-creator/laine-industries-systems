import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Lead } from "@/lib/types";
import { StatCard } from "@/components/dashboard/StatCard";
import { LeadTable } from "@/components/dashboard/LeadTable";
import { formatCurrency, isOverdue } from "@/lib/utils";

export default async function DashboardOverview() {
  const supabase = createClient();

  const { data: leadsData } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  const leads = (leadsData ?? []) as Lead[];

  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const newThisWeek = leads.filter(
    (l) => new Date(l.created_at) >= weekAgo,
  ).length;
  const needFollowUp = leads.filter(
    (l) =>
      l.status !== "completed" &&
      l.status !== "lost" &&
      isOverdue(l.next_follow_up_date),
  ).length;
  const booked = leads.filter((l) => l.status === "booked").length;
  const completed = leads.filter((l) => l.status === "completed").length;

  // Open opportunity value: not-yet-won/lost leads.
  const openValue = leads
    .filter((l) => !["completed", "lost"].includes(l.status))
    .reduce((sum, l) => sum + (l.estimated_value ?? 0), 0);

  const { count: reviewsToRequest } = await supabase
    .from("testimonials")
    .select("*", { count: "exact", head: true })
    .eq("review_requested", true)
    .eq("review_received", false);

  const recent = leads.slice(0, 8);
  const urgent = leads
    .filter(
      (l) =>
        l.status !== "completed" &&
        l.status !== "lost" &&
        isOverdue(l.next_follow_up_date),
    )
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Welcome back
        </h1>
        <p className="text-sm text-slate-500">Here&apos;s your week at a glance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="New leads this week" value={newThisWeek} />
        <StatCard label="Need follow-up" value={needFollowUp} hint="Overdue" />
        <StatCard label="Booked jobs" value={booked} />
        <StatCard label="Completed jobs" value={completed} />
        <StatCard label="Reviews to request" value={reviewsToRequest ?? 0} />
        <StatCard
          label="Open opportunity value"
          value={formatCurrency(openValue)}
        />
      </div>

      {urgent.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-slate-900">
            Urgent follow-ups
          </h2>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {urgent.map((l) => (
              <li key={l.id} className="flex items-center justify-between px-4 py-3">
                <Link
                  href={`/dashboard/leads/${l.id}`}
                  className="font-medium text-brand hover:underline"
                >
                  {l.name}
                </Link>
                <span className="text-sm text-slate-500">
                  {l.service_requested ?? "—"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent leads</h2>
          <Link
            href="/dashboard/leads"
            className="text-sm text-brand hover:underline"
          >
            View all
          </Link>
        </div>
        <LeadTable leads={recent} />
      </section>
    </div>
  );
}
