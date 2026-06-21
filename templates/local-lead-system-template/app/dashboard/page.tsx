import Link from "next/link";
import { getLeads, getTestimonials } from "@/lib/queries";
import {
  todaysCommand,
  revenueAtRisk,
  openOpportunityValue,
  overdueFollowUps,
  estimateWaiting,
  atRiskLeads,
  reviewsToRequest,
} from "@/lib/attention";
import { StatCard } from "@/components/dashboard/StatCard";
import { TodaysCommand } from "@/components/dashboard/TodaysCommand";
import { LeadTable } from "@/components/dashboard/LeadTable";
import { formatCurrency } from "@/lib/utils";

export default async function DashboardOverview() {
  const [leads, testimonials] = await Promise.all([
    getLeads(),
    getTestimonials(),
  ]);

  const command = todaysCommand(leads, testimonials);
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

  const recent = leads.slice(0, 6);

  return (
    <div className="space-y-8">
      {/* Top row: Today's Command + the Lost Money View side by side. */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TodaysCommand lines={command.lines} focus={command.focus} />
        </div>

        <Link
          href="/dashboard/follow-ups"
          className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm transition-colors hover:border-amber-300"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
              Potential revenue at risk
            </p>
            <p className="mt-3 text-4xl font-bold text-amber-900">
              {formatCurrency(atRiskValue)}
            </p>
          </div>
          <p className="mt-4 text-sm text-amber-700">
            {counts.atRisk} open lead{counts.atRisk === 1 ? "" : "s"} could slip
            away without follow-up.
          </p>
        </Link>
      </div>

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

      {/* Recent activity. */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-stone-900">Recent leads</h2>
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
