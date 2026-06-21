import { business } from "@/config/business";
import { SiteShell } from "@/components/site/SiteShell";

export const metadata = { title: `About — ${business.name}` };

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-bold text-ink">About Us</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {business.about}
        </p>
        <dl className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-line p-4">
            <dt className="text-sm text-muted">Service area</dt>
            <dd className="font-medium text-ink">{business.city}</dd>
          </div>
          <div className="rounded-lg border border-line p-4">
            <dt className="text-sm text-muted">Phone</dt>
            <dd className="font-medium text-ink">{business.phone}</dd>
          </div>
          <div className="rounded-lg border border-line p-4">
            <dt className="text-sm text-muted">Email</dt>
            <dd className="font-medium text-ink">{business.email}</dd>
          </div>
        </dl>
      </section>
    </SiteShell>
  );
}
