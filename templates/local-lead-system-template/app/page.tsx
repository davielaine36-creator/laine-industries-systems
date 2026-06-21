import { business } from "@/config/business";
import { system, tiers } from "@/config/system";
import { isDemoMode } from "@/lib/demo-mode";
import { getTier } from "@/lib/tier";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/Button";
import { ModeTabs } from "@/components/ModeTabs";
import { TierTabs } from "@/components/TierTabs";

export default function HomePage() {
  const demo = isDemoMode();
  const tier = getTier();
  const activeTier = tiers[tier];

  return (
    <SiteShell>
      {/* Hero + control deck */}
      <section className="mx-auto max-w-3xl px-4 pb-12 pt-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          {system.name}
        </p>
        <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {system.promise}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">{system.subtitle}</p>

        {/* THE CONTROL DECK — pick mode + plan, then enter. */}
        <div className="mx-auto mt-10 max-w-md rounded-2xl border border-line bg-surface p-6 text-left shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-ink">View</p>
              <p className="text-xs text-faint">Real data vs. sample data</p>
            </div>
            <ModeTabs demo={demo} />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-4">
            <div>
              <p className="text-sm font-medium text-ink">Plan</p>
              <p className="text-xs text-faint">Core vs. Growth features</p>
            </div>
            <TierTabs tier={tier} />
          </div>

          <ButtonLink href="/dashboard" className="mt-6 w-full">
            Open the dashboard &rarr;
          </ButtonLink>

          <p className="mt-3 text-center text-xs text-faint">
            {demo ? (
              <>Demo is on — sample data, no login. </>
            ) : (
              <>Live uses your real data (sign in). </>
            )}
            Currently showing <span className="text-muted">{activeTier.name}</span>.
          </p>
        </div>
      </section>

      {/* What's inside */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              t: "Today's Command",
              d: "The few things to act on now — overdue follow-ups, waiting estimates, reviews to request.",
            },
            {
              t: "Never lose a lead",
              d: "Every inquiry captured, tracked through the pipeline, with follow-up dates and at-risk warnings.",
            },
            {
              t: "Reviews & reports",
              d: "Turn happy customers into testimonials, and see simple monthly performance at a glance.",
            },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-semibold text-ink">{c.t}</h3>
              <p className="mt-2 text-sm text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Client CTA (this is also {business.name}'s public site). */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl border border-line bg-surface px-6 py-12 text-center">
          <h2 className="text-2xl font-semibold text-ink">
            {business.tagline}
          </h2>
          <p className="mt-2 text-muted">
            Tell us about your project and we&apos;ll send a fast, fair quote.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <ButtonLink href="/request-quote">Request a Quote</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See services
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
