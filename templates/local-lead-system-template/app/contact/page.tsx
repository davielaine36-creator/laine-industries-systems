import { business } from "@/config/business";
import { SiteShell } from "@/components/site/SiteShell";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: `Contact — ${business.name}` };

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-600">
          Call {business.phone} or send a message below.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 p-6">
          <QuoteForm />
        </div>
      </section>
    </SiteShell>
  );
}
