import { business } from "@/config/business";
import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: `Services — ${business.name}` };

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900">Our Services</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{business.tagline}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {business.services.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-slate-200 p-6"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {s.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{s.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <ButtonLink href="/request-quote">Request a Quote</ButtonLink>
        </div>
      </section>
    </SiteShell>
  );
}
