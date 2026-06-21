import { addNote } from "@/app/dashboard/actions";

export function NoteForm({ leadId }: { leadId: string }) {
  return (
    <form action={addNote} className="space-y-2">
      <input type="hidden" name="lead_id" value={leadId} />
      <textarea
        name="note"
        rows={3}
        required
        placeholder="Add a note about this lead…"
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      <button
        type="submit"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Add note
      </button>
    </form>
  );
}
