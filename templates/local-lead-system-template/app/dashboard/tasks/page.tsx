import Link from "next/link";
import { getTasks } from "@/lib/queries";
import type { Task } from "@/lib/types";
import { toggleTask } from "@/app/dashboard/actions";
import { formatDate, isOverdue } from "@/lib/utils";

const TASK_TYPE_LABELS: Record<string, string> = {
  follow_up: "Follow up",
  send_quote: "Send quote",
  request_review: "Request review",
  check_in: "Check in",
};

// Tasks are reachable from the Follow-Ups section; kept as its own checklist view.
export default async function TasksPage() {
  const tasks = await getTasks();
  const open = tasks.filter((t) => !t.completed);
  const done = tasks.filter((t) => t.completed);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-stone-900">Tasks</h1>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
          Open ({open.length})
        </h2>
        <TaskList tasks={open} />
      </section>

      {done.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">
            Completed ({done.length})
          </h2>
          <TaskList tasks={done} />
        </section>
      )}
    </div>
  );
}

function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-500">
        Nothing here.
      </div>
    );
  }
  return (
    <ul className="divide-y divide-stone-100 rounded-xl border border-stone-200 bg-white">
      {tasks.map((t) => {
        const overdue = !t.completed && isOverdue(t.due_date);
        return (
          <li key={t.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <form action={toggleTask}>
              <input type="hidden" name="id" value={t.id} />
              <input type="hidden" name="completed" value={String(t.completed)} />
              <button
                type="submit"
                aria-label={t.completed ? "Mark incomplete" : "Mark complete"}
                className={`flex h-5 w-5 items-center justify-center rounded border ${
                  t.completed
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-stone-300"
                }`}
              >
                {t.completed ? "✓" : ""}
              </button>
            </form>

            <div className="flex-1">
              <p
                className={`text-sm ${t.completed ? "text-stone-400 line-through" : "text-stone-800"}`}
              >
                {t.description ?? TASK_TYPE_LABELS[t.task_type] ?? t.task_type}
              </p>
              <p className="text-xs text-stone-400">
                {TASK_TYPE_LABELS[t.task_type] ?? t.task_type}
                {t.lead_id && (
                  <>
                    {" · "}
                    <Link
                      href={`/dashboard/leads/${t.lead_id}`}
                      className="text-brand hover:underline"
                    >
                      view lead
                    </Link>
                  </>
                )}
              </p>
            </div>

            <span className={overdue ? "text-sm font-medium text-red-600" : "text-sm text-stone-500"}>
              {formatDate(t.due_date)}
              {overdue && (
                <span className="ml-2 rounded bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-red-700">
                  Overdue
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
