import { getTier } from "@/lib/tier";
import { getLeads, getTestimonials } from "@/lib/queries";
import { GrowthGate } from "@/components/dashboard/GrowthGate";
import { StatCard } from "@/components/dashboard/StatCard";
import { sampleInsight } from "@/lib/growth";
import { formatCurrency } from "@/lib/utils";

const PATH = "/dashboard/growth/insights";

export default async function InsightsPage() {
  if (getTier() !== "growth")
    return <GrowthGate feature="Monthly AI Insights" path={PATH} />;

  const [leads, testimonials] = await Promise.all([
    getLeads(),
    getTestimonials(),
  ]);

  const total = leads.length || 1;
  const won = leads.filter((l) => ["booked", "completed"].includes(l.status));
  const conversion = Math.round((won.length / total) * 100);
  const wonValue = won.reduce((s, l) => s + (l.estimated_value ?? 0), 0);

  // Average response time (created → first contact) from contacted leads.
  const contacted = leads.filter((l) => l.last_contacted_at);
  const avgHours =
    contacted.length === 0
      ? null
      : Math.round(
          contacted.reduce(
            (s, l) =>
              s +
              (new Date(l.last_contacted_at!).getTime() -
                new Date(l.created_at).getTime()) /
                3_600_000,
            0,
          ) / contacted.length,
        );

  // Lead source breakdown.
  const sources = leads.reduce<Record<string, number>>((acc, l) => {
    const k = l.source ?? "unknown";
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});

  const reviewRate = testimonials.length
    ? Math.round(
        (testimonials.filter((t) => t.review_received).length /
          testimonials.length) *
          100,
      )
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Insights</h1>
        <p className="text-sm text-stone-500">
          Advanced metrics and your AI monthly insight.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Conversion rate" value={`${conversion}%`} hint="Booked + completed" />
        <StatCard label="Won value" value={formatCurrency(wonValue)} />
        <StatCard
          label="Avg response time"
          value={avgHours == null ? "—" : `${avgHours}h`}
          hint="Lead → first contact"
        />
        <StatCard label="Reviews received" value={`${reviewRate}%`} hint="Of requested" />
      </div>

      {/* AI monthly insight */}
      <section className="rounded-2xl border border-brand-light bg-brand-light/25 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-600">
          AI Monthly Insight
        </h2>
        <p className="mt-3 text-stone-700">{sampleInsight.summary}</p>
        <div className="mt-5">
          <p className="text-sm font-semibold text-stone-700">
            Recommended owner action plan
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
            {sampleInsight.actionPlan.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ol>
        </div>
        <p className="mt-4 text-xs text-stone-500">
          In production this is generated monthly by n8n + Claude and saved to the
          <code className="ml-1">monthly_reports</code> table.
        </p>
      </section>

      {/* Lead sources */}
      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Lead sources
        </h2>
        <ul className="mt-3 space-y-2">
          {Object.entries(sources).map(([src, count]) => (
            <li key={src} className="flex items-center gap-3 text-sm">
              <span className="w-24 capitalize text-stone-600">{src}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                <span
                  className="block h-full rounded-full bg-brand"
                  style={{ width: `${(count / leads.length) * 100}%` }}
                />
              </span>
              <span className="w-8 text-right text-stone-500">{count}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
