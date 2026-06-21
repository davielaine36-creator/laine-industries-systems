import Link from "next/link";
import { getLeads, getTestimonials } from "@/lib/queries";
import { getTier } from "@/lib/tier";
import {
  revenueAtRisk,
  openOpportunityValue,
  overdueFollowUps,
  estimateWaiting,
  atRiskLeads,
  reviewsToRequest,
  staleNewLeads,
} from "@/lib/attention";
import { recurringTasks } from "@/lib/growth";
import { StatCard } from "@/components/dashboard/StatCard";
import { LeadTable } from "@/components/dashboard/LeadTable";
import { formatCurrency } from "@/lib/utils";

// LEVEL 2 — Operations view. The deeper scoreboard (every metric the system
// tracks) lives here, behind the calm Owner Command View at /dashboard.
export default async function OperationsView() {
  const tier = getTier();
  const [leads, testimonials] = await Promise.all([
    getLeads(),
    getTestimonials(),
  ]);

  const atRiskValue = revenueAtRisk(leads);
  const counts = {
    newLeads: leads.filter((l) => l.status === "new").length,
    needFollowUp: overdueFollowUps(leads).length,
    estimates: estimateWaiting(leads).length,
    booked: leads.filter((l) => l.status === "booked").length,
    completed: leads.filter((l) => l.status === "completed").length,
    reviews: reviewsToRequest(testimonials).length,
    atRisk: atRiskLeads(leads).length,
  };

  const recoverCount = [
    ...leads.filter((l) => ["lost", "follow_up_later"].includes(l.status)),
    ...staleNewLeads(leads),
  ].filter((l, i, a) => a.findIndex((x) => x.id === l.id) === i).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">Operations</h1>
        <p className="mt-1 text-sm text-muted">
          The full picture — every number the system tracks.{" "}
          <Link href="/dashboard" className="text-brand hover:underline">
            Back to today
          </Link>
          .
        </p>
      </div>

      {/* Lost Money View. */}
      <Link
        href="/dashboard/follow-ups"
        className="flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 shadow-sm transition-colors hover:border-amber-500/40 sm:max-w-md"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
            Potential revenue at risk
          </p>
          <p className="mt-3 text-4xl font-bold text-amber-200">
            {formatCurrency(atRiskValue)}
          </p>
        </div>
        <p className="mt-4 text-sm text-amber-300">
          {counts.atRisk} open lead{counts.atRisk === 1 ? "" : "s"} could slip
          away without follow-up.
        </p>
      </Link>

      {/* The operational scoreboard. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="New leads" value={counts.newLeads} />
        <StatCard label="Needs follow-up" value={counts.needFollowUp} hint="Overdue" />
        <StatCard label="Estimates sent" value={counts.estimates} />
        <StatCard label="Booked jobs" value={counts.booked} />
        <StatCard label="Completed jobs" value={counts.completed} />
        <StatCard label="Reviews to request" value={counts.reviews} />
        <StatCard label="At-risk leads" value={counts.atRisk} />
        <StatCard
          label="Open opportunity value"
          value={formatCurrency(openOpportunityValue(leads))}
        />
      </div>

      {/* Growth-tier strip — only when the Growth tab is active. */}
      {tier === "growth" && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
            Growth
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Link
              href="/dashboard/growth/insights"
              className="rounded-xl border border-line bg-surface p-5 hover:border-brand"
            >
              <p className="text-sm text-muted">AI monthly insight</p>
              <p className="mt-1 text-lg font-semibold text-ink">Ready to review</p>
            </Link>
            <Link
              href="/dashboard/growth/recovery"
              className="rounded-xl border border-line bg-surface p-5 hover:border-brand"
            >
              <p className="text-sm text-muted">Leads to recover</p>
              <p className="mt-1 text-lg font-semibold text-ink">
                {recoverCount} to win back
              </p>
            </Link>
            <Link
              href="/dashboard/growth/tasks"
              className="rounded-xl border border-line bg-surface p-5 hover:border-brand"
            >
              <p className="text-sm text-muted">Recurring tasks</p>
              <p className="mt-1 text-lg font-semibold text-ink">
                {recurringTasks.weekly.length} this week
              </p>
            </Link>
          </div>
        </section>
      )}

      {/* Recent leads. */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">Recent leads</h2>
          <Link
            href="/dashboard/leads"
            className="text-sm text-brand hover:underline"
          >
            View all
          </Link>
        </div>
        <LeadTable leads={leads.slice(0, 6)} />
      </section>
    </div>
  );
}
