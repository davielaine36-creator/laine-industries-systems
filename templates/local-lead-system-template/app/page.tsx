import { business } from "@/config/business";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-brand-light/40">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            {business.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {business.tagline}
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <ButtonLink href="/request-quote">Get a free quote</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See services
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-2xl font-semibold text-slate-900">
          What we do
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {business.services.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-slate-200 p-5"
            >
              <h3 className="font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl bg-slate-900 px-6 py-12 text-center text-white">
          <h2 className="text-2xl font-semibold">Ready for a fresh look?</h2>
          <p className="mt-2 text-slate-300">
            Tell us about your project and we&apos;ll send a fast, fair quote.
          </p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/request-quote">Request a Quote</ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
