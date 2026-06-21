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
    Idea: "bg-stone-100 text-stone-600",
    Drafting: "bg-amber-100 text-amber-700",
    Published: "bg-green-100 text-green-700",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">SEO Direction</h1>
        <p className="text-sm text-stone-500">
          Local visibility, planned month by month.
        </p>
      </div>

      <section className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <div className="border-b border-stone-100 px-4 py-3">
          <h2 className="text-sm font-semibold text-stone-700">
            SEO content calendar
          </h2>
        </div>
        <table className="min-w-full divide-y divide-stone-200 text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-4 py-3 font-medium">When</th>
              <th className="px-4 py-3 font-medium">Topic</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Target keyword</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {seoCalendar.map((row, i) => (
              <tr key={i}>
                <td className="px-4 py-3 text-stone-600">{row.month}</td>
                <td className="px-4 py-3 text-stone-800">{row.topic}</td>
                <td className="px-4 py-3 text-stone-600">{row.type}</td>
                <td className="px-4 py-3 text-stone-600">{row.targetKeyword}</td>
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

      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Service page recommendations
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-stone-700">
          {servicePageRecommendations.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Google Search Console
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          In the Growth tier we connect Google Search Console to track which
          searches bring you traffic, monitor your local rankings, and feed the
          monthly insight report. This is planned for a later phase — no Google
          Cloud setup is required for Core.
        </p>
      </section>
    </div>
  );
}
