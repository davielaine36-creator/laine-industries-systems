import { business } from "@/config/business";
import { system } from "@/config/system";
import { getBusiness, getOwnerEmail, isDemoMode } from "@/lib/queries";
import { DemoToggle } from "@/components/DemoToggle";

export default async function SettingsPage() {
  const demo = isDemoMode();
  const [biz, email] = await Promise.all([getBusiness(), getOwnerEmail()]);

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold text-stone-900">Settings</h1>

      <section className="rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Account
        </h2>
        <p className="mt-2 text-sm text-stone-700">
          {demo ? (
            <>Viewing as demo owner <strong>{email}</strong></>
          ) : (
            <>Signed in as <strong>{email}</strong></>
          )}
        </p>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Business
        </h2>
        <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
          <Row label="Business name" value={biz?.business_name ?? business.name} />
          <Row label="Owner" value={biz?.owner_name} />
          <Row label="Owner email" value={biz?.owner_email} />
          <Row label="Phone" value={biz?.phone ?? business.phone} />
          <Row label="Website" value={biz?.website_url} />
          <Row label="Business ID" value={biz?.id} />
        </dl>
        <p className="mt-4 text-xs text-stone-400">
          Public site branding (name, colors, services, copy) is edited in{" "}
          <code>config/business.ts</code>. The business record lives in the
          Supabase <code>businesses</code> table.
        </p>
      </section>

      <section className="rounded-xl border border-stone-200 bg-white p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          Demo mode
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          One button switches the whole system to sample data — no login, no
          database. Great for showing a prospect.
        </p>
        <div className="mt-3">
          <DemoToggle active={demo} />
        </div>
      </section>

      <p className="text-xs text-stone-400">
        {system.name} · {system.vendor}
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-stone-500">{label}</dt>
      <dd className="break-all text-stone-800">{value || "—"}</dd>
    </div>
  );
}
