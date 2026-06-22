import Link from "next/link";
import { getLeads, getTestimonials, isDemoMode } from "@/lib/queries";
import {
  todaysCommand,
  overdueFollowUps,
  estimateWaiting,
  reviewsToRequest,
} from "@/lib/attention";
import { TodaysCommand } from "@/components/dashboard/TodaysCommand";
import { QuickCapture } from "@/components/dashboard/QuickCapture";
import {
  NeedsAttention,
  type AttentionItem,
} from "@/components/dashboard/NeedsAttention";
import { SuggestedActions } from "@/components/dashboard/SuggestedActions";
import { LeadTable } from "@/components/dashboard/LeadTable";

// LEVEL 1 — Owner Command View. The calm first screen: what needs my attention,
// a place to capture updates, the assistant's suggestions, and a short activity
// list. The dense metrics live one level down at /dashboard/operations.
export default async function DashboardOverview() {
  const [leads, testimonials] = await Promise.all([
    getLeads(),
    getTestimonials(),
  ]);

  const demo = isDemoMode();
  const command = todaysCommand(leads, testimonials);

  const attention: AttentionItem[] = [
    {
      label: "New leads to contact",
      count: leads.filter((l) => l.status === "new").length,
      href: "/dashboard/leads?status=new",
    },
    {
      label: "Follow-ups due",
      count: overdueFollowUps(leads).length,
      href: "/dashboard/follow-ups",
    },
    {
      label: "Estimates waiting",
      count: estimateWaiting(leads).length,
      href: "/dashboard/follow-ups",
    },
    {
      label: "Reviews to request",
      count: reviewsToRequest(testimonials).length,
      href: "/dashboard/reviews",
    },
  ];

  const recent = leads.slice(0, 5);

  return (
    <div className="space-y-8">
      <TodaysCommand lines={command.lines} focus={command.focus} />

      <QuickCapture demo={demo} />

      <NeedsAttention items={attention} />

      <SuggestedActions />

      {/* Recent activity — short list, not a full report. */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Recent Activity
          </h2>
          <Link
            href="/dashboard/leads"
            className="text-sm text-brand hover:underline"
          >
            View all leads
          </Link>
        </div>
        <LeadTable leads={recent} />
        <p className="mt-3 text-sm text-muted">
          Want the full numbers?{" "}
          <Link
            href="/dashboard/operations"
            className="font-medium text-brand hover:underline"
          >
            Open the Operations view
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
