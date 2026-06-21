import { getTier } from "@/lib/tier";
import { GrowthGate } from "@/components/dashboard/GrowthGate";
import { recurringTasks, type RecurringTask } from "@/lib/growth";

const PATH = "/dashboard/growth/tasks";

// Recurring owner tasks — the cadence that turns a dashboard into an operating
// system. Presentational in v1 (the cadence engine is a Growth backend feature).
export default async function GrowthTasksPage() {
  if (getTier() !== "growth")
    return <GrowthGate feature="Recurring Owner Tasks" path={PATH} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-stone-900">Growth Tasks</h1>
        <p className="text-sm text-stone-500">
          Your recurring operating rhythm — weekly, monthly, quarterly.
        </p>
      </div>

      <TaskBlock title="Weekly" tasks={recurringTasks.weekly} />
      <TaskBlock title="Monthly" tasks={recurringTasks.monthly} />
      <TaskBlock title="Quarterly" tasks={recurringTasks.quarterly} />

      <p className="text-xs text-stone-400">
        In the Growth tier these regenerate on a schedule via n8n and surface in
        Today&apos;s Command when due.
      </p>
    </div>
  );
}

function TaskBlock({ title, tasks }: { title: string; tasks: RecurringTask[] }) {
  return (
    <section className="rounded-xl border border-stone-200 bg-white">
      <div className="border-b border-stone-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-stone-700">{title}</h2>
      </div>
      <ul className="divide-y divide-stone-100">
        {tasks.map((t, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-3 text-sm">
            <span className="h-4 w-4 rounded border border-stone-300" />
            <span className="text-stone-700">{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
