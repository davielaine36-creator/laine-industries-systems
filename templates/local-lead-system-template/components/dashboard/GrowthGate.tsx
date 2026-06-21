import Link from "next/link";
import { tiers } from "@/config/system";

// Shown when a Growth-only screen is opened on the Core tier. It both explains
// the upgrade and (for demos) lets you flip to Growth instantly via the tab route.
export function GrowthGate({
  feature,
  path,
}: {
  feature: string;
  path: string;
}) {
  const next = encodeURIComponent(path);
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-stone-200 bg-white p-8 text-center">
      <span className="inline-flex rounded-full bg-brand-light/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-dark">
        Growth feature
      </span>
      <h1 className="mt-4 text-2xl font-semibold text-stone-900">{feature}</h1>
      <p className="mt-2 text-sm text-stone-600">
        {tiers.growth.name} — {tiers.growth.subtitle}
      </p>
      <p className="mt-4 text-sm text-stone-500">
        {tiers.growth.promise}
      </p>
      <p className="mt-4 text-sm font-medium text-stone-700">
        {tiers.growth.priceSetup} · {tiers.growth.priceMonthly}
      </p>
      <Link
        href={`/tier?set=growth&next=${next}`}
        className="mt-6 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Switch to Growth
      </Link>
    </div>
  );
}
