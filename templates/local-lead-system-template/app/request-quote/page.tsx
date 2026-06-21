import { business } from "@/config/business";
import { SiteShell } from "@/components/site/SiteShell";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: `Request a Quote — ${business.name}` };

export default function RequestQuotePage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900">Request a Quote</h1>
        <p className="mt-2 text-slate-600">
          Tell us what you need and we&apos;ll get back to you fast.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 p-6 shadow-sm">
          <QuoteForm />
        </div>
      </section>
    </SiteShell>
  );
}
