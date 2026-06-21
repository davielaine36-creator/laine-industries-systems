// Suggested Actions — where AI-proposed replies, tasks, follow-ups, and status
// changes will queue up for the owner to approve, edit, or dismiss. THIS IS A
// UI SHELL (C2): no proposals are generated yet, so we show the empty state
// that explains the flow. The approve/edit/dismiss wiring lands in later phases.
export function SuggestedActions() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
        Suggested Actions
      </h2>

      <div className="rounded-2xl border border-dashed border-line bg-surface p-6">
        <p className="text-sm font-medium text-ink">No suggested actions yet.</p>
        <p className="mt-1 text-sm text-muted">
          When you capture an update, the assistant&apos;s proposed replies,
          tasks, and follow-ups will appear here — each one ready for you to
          <span className="font-medium text-ink"> approve</span>,
          <span className="font-medium text-ink"> edit</span>, or
          <span className="font-medium text-ink"> dismiss</span>.
        </p>
      </div>
    </section>
  );
}
