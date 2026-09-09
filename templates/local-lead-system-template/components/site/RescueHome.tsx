import type { ReactNode } from "react";
import { business } from "@/config/business";
import { vendor, websiteRescue } from "@/config/rescue";
import { toTelHref } from "@/lib/phone";
import { EstimateForm } from "./EstimateForm";

export function RescueHome() {
  const tel = toTelHref(business.phone);
  const addressLine = business.address
    ? [
        business.address.street,
        business.address.city,
        `${business.address.region}${business.address.postalCode ? ` ${business.address.postalCode}` : ""}`,
      ].join(", ")
    : null;

  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pb-10 pt-8 sm:pt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          Electrician · {business.serviceArea}
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
          {business.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{business.heroLine}</p>
        <p className="mt-2 max-w-2xl text-muted">{business.tagline}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={tel}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand px-5 text-base font-semibold text-stone-950 hover:bg-brand-dark"
          >
            {business.ctaPrimary}
          </a>
          {business.ctaSecondary ? (
            <a
              href="#estimate"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-line bg-surface2 px-5 text-base font-semibold text-ink hover:border-brand"
            >
              {business.ctaSecondary}
            </a>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-12" aria-labelledby="story-heading">
        <h2 id="story-heading" className="text-sm font-semibold uppercase tracking-wide text-faint">
          Before → after
        </h2>
        <p className="mt-1 text-xs text-faint">
          Concept story for this PREVIEW. Not a claim of work already delivered.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-line bg-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">Before</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{business.before.summary}</p>
            {business.before.url ? (
              <p className="mt-3 text-sm">
                <a
                  href={business.before.url}
                  className="text-brand underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                >
                  Current public site
                </a>
              </p>
            ) : (
              <p className="mt-3 text-sm text-faint">No owned website in the brief.</p>
            )}
          </article>
          <article className="rounded-xl border border-brand/30 bg-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">After (concept)</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{business.after.summary}</p>
          </article>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-2xl font-semibold text-ink">Services</h2>
        <p className="mt-1 text-sm text-faint">From the investigator brief only.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {business.services.map((s) => (
            <div key={s.title} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {(business.proof || business.extraProof.length > 0) && (
        <section className="mx-auto max-w-5xl px-4 pb-12" aria-labelledby="trust-heading">
          <h2 id="trust-heading" className="text-2xl font-semibold text-ink">
            Reviews &amp; listings
          </h2>
          <p className="mt-1 text-sm text-faint">
            Only numbers from the brief. No invented Google Maps counts, testimonials, or logos.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {business.proof ? (
              <div className="rounded-xl border border-line bg-surface p-5">
                {business.proof.showStars ? (
                  <p className="text-3xl font-bold text-ink">
                    {business.proof.rating.toFixed(1)}
                    <span className="ml-1 text-lg font-medium text-muted">/ 5</span>
                  </p>
                ) : (
                  <p className="text-lg font-semibold text-ink">Listing mention only</p>
                )}
                <p className="mt-2 text-sm text-muted">
                  {business.proof.count} reviews · source: {business.proof.source}
                </p>
              </div>
            ) : null}
            {business.extraProof.map((item) => (
              <div key={item} className="rounded-xl border border-line bg-surface p-5">
                <p className="text-sm text-muted">{item}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="about" className="scroll-mt-28 mx-auto max-w-5xl px-4 pb-12">
        <h2 className="text-2xl font-semibold text-ink">Location &amp; people</h2>
        <p className="mt-4 max-w-3xl text-muted">{business.about}</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Info label="Service area" value={business.serviceArea} />
          <Info
            label="Phone"
            value={
              <a href={tel} className="text-brand hover:underline">
                {business.phone}
              </a>
            }
          />
          {business.email ? <Info label="Email" value={business.email} /> : null}
          {business.hours ? <Info label="Hours" value={business.hours} /> : null}
          {addressLine ? (
            <Info
              label={
                business.address?.source === "directory"
                  ? "Address (directory listing — not a Places verification)"
                  : "Address"
              }
              value={addressLine}
            />
          ) : (
            <Info label="Street address" value="Omitted — not verified in the brief." />
          )}
          {business.people.map((p) => (
            <Info key={p.name} label={p.role} value={p.name} />
          ))}
        </dl>
        {business.notes.length > 0 ? (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-faint">
            {business.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        ) : null}
      </section>

      <section id="estimate" className="scroll-mt-28 mx-auto max-w-5xl px-4 pb-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Request an estimate</h2>
            <p className="mt-2 text-muted">
              Phone is required. Or call{" "}
              <a href={tel} className="font-medium text-brand">
                {business.phone}
              </a>
              .
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <EstimateForm />
          </div>
        </div>
      </section>

      <section
        id="rescue"
        className="scroll-mt-28 mx-auto max-w-5xl px-4 pb-8"
        aria-labelledby="rescue-heading"
      >
        <div className="rounded-2xl border border-brand/25 bg-surface px-6 py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {vendor.name}
          </p>
          <h2 id="rescue-heading" className="mt-2 text-2xl font-semibold text-ink">
            {websiteRescue.name} — starting point
          </h2>
          <p className="mt-3 text-lg text-ink">{websiteRescue.line}</p>
          <p className="mt-2 text-sm text-muted">{websiteRescue.startingPoint}</p>
          <p className="mt-4 text-sm text-faint">
            Prepared by {vendor.founder}, {vendor.name}. This page is a systems-tier
            PREVIEW / mock — not a finished hire, not affiliated as a live client site.
            No revenue, lead, or ranking guarantees.
          </p>
        </div>
      </section>
    </>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-medium text-ink">{value}</dd>
    </div>
  );
}
