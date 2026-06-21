import Link from "next/link";
import { business } from "@/config/business";
import { createClient } from "@/lib/supabase/server";
import type { Business } from "@/lib/types";

// Settings is behind auth (protected by middleware) but lives at the top level
// to match the spec's /settings route. It reads the business row this deployment
// is scoped to via NEXT_PUBLIC_BUSINESS_ID.
export default async function SettingsPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const businessId = process.env.NEXT_PUBLIC_BUSINESS_ID;
  const { data } = await supabase
    .from("businesses")
    .select("*")
    .eq("id", businessId)
    .maybeSingle();
  const biz = data as Business | null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
          <Link href="/dashboard" className="text-sm text-brand hover:underline">
            ← Back to dashboard
          </Link>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Account
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Signed in as <strong>{user?.email}</strong>
          </p>
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Business
          </h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2 text-sm">
            <Row label="Business name" value={biz?.business_name ?? business.name} />
            <Row label="Owner" value={biz?.owner_name} />
            <Row label="Owner email" value={biz?.owner_email} />
            <Row label="Phone" value={biz?.phone ?? business.phone} />
            <Row label="Website" value={biz?.website_url} />
            <Row label="Business ID" value={businessId} />
          </dl>
          <p className="mt-4 text-xs text-slate-400">
            Public site branding (name, colors, services, copy) is edited in{" "}
            <code>config/business.ts</code>. The business record itself lives in
            the Supabase <code>businesses</code> table.
          </p>
        </section>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="text-slate-800">{value || "—"}</dd>
    </div>
  );
}
