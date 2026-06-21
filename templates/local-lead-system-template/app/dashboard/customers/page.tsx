import Link from "next/link";
import { getCustomers } from "@/lib/queries";
import { formatCurrency, formatDate } from "@/lib/utils";

// Customers = leads that became real jobs. Simple roster with lifetime value.
export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Customers</h1>
        <p className="text-sm text-stone-500">
          Leads that turned into real jobs. {customers.length} total.
        </p>
      </div>

      {customers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500">
          No customers yet. Mark a lead as <strong>Completed</strong> and they
          show up here.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">First service</th>
                <th className="px-4 py-3 font-medium">Lifetime value</th>
                <th className="px-4 py-3 font-medium">Last job</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-stone-50">
                  <td className="px-4 py-3">
                    {c.lead_id ? (
                      <Link
                        href={`/dashboard/leads/${c.lead_id}`}
                        className="font-medium text-brand hover:underline"
                      >
                        {c.name}
                      </Link>
                    ) : (
                      <span className="font-medium text-stone-800">{c.name}</span>
                    )}
                    <div className="text-xs text-stone-400">{c.email ?? c.phone ?? ""}</div>
                  </td>
                  <td className="px-4 py-3 text-stone-600">{c.first_service ?? "—"}</td>
                  <td className="px-4 py-3 text-stone-800">
                    {formatCurrency(c.lifetime_value)}
                  </td>
                  <td className="px-4 py-3 text-stone-600">
                    {formatDate(c.last_job_at)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
