import { getTier } from "@/lib/tier";
import { GrowthGate } from "@/components/dashboard/GrowthGate";
import { seoCalendar, servicePageRecommendations } from "@/lib/growth";

const PATH = "/dashboard/growth/seo";

// SEO direction (Growth tier): content calendar, service-page recommendations,
// and Google Search Console planning. Real GSC data is a later phase.
export default async function SeoPage() {
  if (getTier() !== "growth")
    return <GrowthGate feature="SEO Direction" path={PATH} />;

  const statusColor: Record<string, string> = {
    Idea: "bg-surface2 text-muted",
    Drafting: "bg-amber-100 text-amber-300",
    Published: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">SEO Direction</h1>
        <p className="text-sm text-muted">
          Local visibility, planned month by month.
        </p>
      </div>

      <section className="overflow-x-auto rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-3">
          <h2 className="text-sm font-semibold text-ink">
            SEO content calendar
          </h2>
        </div>
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-surface2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">When</th>
              <th className="px-4 py-3 font-medium">Topic</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Target keyword</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {seoCalendar.map((row, i) => (
              <tr key={i}>
                <td className="px-4 py-3 text-muted">{row.month}</td>
                <td className="px-4 py-3 text-ink">{row.topic}</td>
                <td className="px-4 py-3 text-muted">{row.type}</td>
                <td className="px-4 py-3 text-muted">{row.targetKeyword}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColor[row.status]}`}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-xl border border-line bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Service page recommendations
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink">
          {servicePageRecommendations.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-line bg-surface p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Google Search Console
        </h2>
        <p className="mt-2 text-sm text-muted">
          In the Growth tier we connect Google Search Console to track which
          searches bring you traffic, monitor your local rankings, and feed the
          monthly insight report. This is planned for a later phase — no Google
          Cloud setup is required for Core.
        </p>
      </section>
    </div>
  );
}
