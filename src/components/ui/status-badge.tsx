import type { ProjectStatus, TaskStatus } from "@/lib/types";

const PROJECT_STATUS_STYLES: Record<
  ProjectStatus,
  { badge: string; dot: string }
> = {
  Active: {
    badge: "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
    dot: "bg-indigo-400",
  },
  Completed: {
    badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  "On Hold": {
    badge: "border-amber-500/25 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  Planning: {
    badge: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
    dot: "bg-zinc-400",
  },
};

const TASK_STATUS_STYLES: Record<TaskStatus, { badge: string; dot: string }> = {
  Todo: {
    badge: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
    dot: "bg-zinc-400",
  },
  "In Progress": {
    badge: "border-indigo-500/25 bg-indigo-500/10 text-indigo-300",
    dot: "bg-indigo-400",
  },
  "In Review": {
    badge: "border-amber-500/25 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
  Done: {
    badge: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const styles = PROJECT_STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
}

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const styles = TASK_STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${styles.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
}
