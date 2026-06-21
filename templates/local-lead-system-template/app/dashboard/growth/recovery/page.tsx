import Link from "next/link";
import { getTier } from "@/lib/tier";
import { getLeads, getBusiness } from "@/lib/queries";
import { GrowthGate } from "@/components/dashboard/GrowthGate";
import { staleNewLeads } from "@/lib/attention";
import { formatCurrency } from "@/lib/utils";

const PATH = "/dashboard/growth/recovery";

// Lost lead recovery — re-engage leads that went cold or were marked lost, with
// an AI-drafted reactivation message. (Draft is a sample in v1.)
export default async function RecoveryPage() {
  if (getTier() !== "growth")
    return <GrowthGate feature="Lost Lead Recovery" path={PATH} />;

  const [leads, business] = await Promise.all([getLeads(), getBusiness()]);

  const recoverable = [
    ...leads.filter((l) => l.status === "lost"),
    ...leads.filter((l) => l.status === "follow_up_later"),
    ...staleNewLeads(leads),
  ].filter((l, i, arr) => arr.findIndex((x) => x.id === l.id) === i);

  const potential = recoverable.reduce(
    (s, l) => s + (l.estimated_value ?? 0),
    0,
  );

  const draft = (name: string) =>
    `Hi ${name.split(" ")[0]}, it's ${business?.business_name ?? "us"} — circling back to see if you still need a hand. ` +
    `We have a couple of openings this week and would love to help. Want a quick quote?`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Lead Recovery</h1>
        <p className="text-sm text-stone-500">
          Cold and lost leads worth a second touch.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
          Recoverable opportunity
        </p>
        <p className="mt-2 text-3xl font-bold text-amber-900">
          {formatCurrency(potential)}
        </p>
        <p className="mt-1 text-sm text-amber-700">
          {recoverable.length} lead{recoverable.length === 1 ? "" : "s"} you could
          win back.
        </p>
      </div>

      {recoverable.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500">
          No cold leads right now — nice.
        </div>
      ) : (
        <ul className="space-y-3">
          {recoverable.map((l) => (
            <li key={l.id} className="rounded-xl border border-stone-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/dashboard/leads/${l.id}`}
                  className="font-medium text-brand hover:underline"
                >
                  {l.name}
                </Link>
                <span className="text-sm text-stone-500">
                  {l.service_requested ?? "—"} · {formatCurrency(l.estimated_value)}
                </span>
              </div>
              <details className="mt-2">
                <summary className="cursor-pointer text-xs text-brand">
                  AI reactivation message
                </summary>
                <p className="mt-2 whitespace-pre-wrap rounded-lg bg-stone-50 p-3 text-sm text-stone-600">
                  {draft(l.name)}
                </p>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
