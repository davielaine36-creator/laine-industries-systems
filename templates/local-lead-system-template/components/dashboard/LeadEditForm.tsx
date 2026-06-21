import {
  LEAD_STATUSES,
  LEAD_PRIORITIES,
  STATUS_LABELS,
  type Lead,
} from "@/lib/types";
import { updateLead } from "@/app/dashboard/actions";

// Server-action form: edit status, priority, next follow-up date, estimated value.
export function LeadEditForm({ lead }: { lead: Lead }) {
  return (
    <form action={updateLead} className="space-y-4">
      <input type="hidden" name="id" value={lead.id} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-stone-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={lead.status}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="priority" className="block text-sm font-medium text-stone-700">
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue={lead.priority}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm capitalize"
          >
            {LEAD_PRIORITIES.map((p) => (
              <option key={p} value={p} className="capitalize">
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="next_follow_up_date"
            className="block text-sm font-medium text-stone-700"
          >
            Next follow-up
          </label>
          <input
            id="next_follow_up_date"
            type="date"
            name="next_follow_up_date"
            defaultValue={lead.next_follow_up_date ?? ""}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="estimated_value"
            className="block text-sm font-medium text-stone-700"
          >
            Estimated value ($)
          </label>
          <input
            id="estimated_value"
            type="number"
            name="estimated_value"
            min="0"
            step="1"
            defaultValue={lead.estimated_value ?? ""}
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
      >
        Save changes
      </button>
    </form>
  );
}
