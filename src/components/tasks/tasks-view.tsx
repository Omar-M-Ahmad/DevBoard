"use client";

import { useMemo, useState } from "react";
import {
  CheckSquare,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { formatShortDate } from "@/lib/storage";
import { useDevBoard } from "@/components/providers/devboard-provider";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { CreateTaskModal } from "@/components/tasks/create-task-modal";
import type { TaskPriority, TaskStatus } from "@/lib/types";

const STATUS_OPTIONS: TaskStatus[] = ["Todo", "In Progress", "In Review", "Done"];
const PRIORITY_OPTIONS: TaskPriority[] = ["Low", "Medium", "High", "Urgent"];

export function TasksView() {
  const {
    projects,
    tasks,
    globalSearch,
    setGlobalSearch,
    updateTaskStatus,
    deleteTask,
  } = useDevBoard();

  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | TaskStatus>("All");
  const [priorityFilter, setPriorityFilter] = useState<"All" | TaskPriority>("All");
  const [modalOpen, setModalOpen] = useState(false);

  const projectMap = useMemo(
    () => new Map(projects.map((p) => [p.id, p.name])),
    [projects]
  );

  const effectiveQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (statusFilter !== "All" && task.status !== statusFilter) return false;
      if (priorityFilter !== "All" && task.priority !== priorityFilter) return false;
      if (!effectiveQuery) return true;
      const projectName = projectMap.get(task.projectId) ?? "";
      return (
        task.title.toLowerCase().includes(effectiveQuery) ||
        task.description.toLowerCase().includes(effectiveQuery) ||
        task.assignee.toLowerCase().includes(effectiveQuery) ||
        projectName.toLowerCase().includes(effectiveQuery)
      );
    });
  }, [tasks, statusFilter, priorityFilter, effectiveQuery, projectMap]);

  const clearFilters = () => {
    setLocalSearch("");
    setGlobalSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
  };

  const completedCount = tasks.filter((t) => t.status === "Done").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            Tasks
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {tasks.length - completedCount} open · {completedCount} completed across{" "}
            {projects.length} projects.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
        >
          <Plus className="h-4 w-4" />
          New Task
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(event) => setLocalSearch(event.target.value)}
            placeholder="Search tasks, assignees, projects..."
            aria-label="Filter tasks"
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#0c0c0f] pr-8 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500/60 focus:outline-none"
          />
          {localSearch ? (
            <button
              type="button"
              onClick={() => setLocalSearch("")}
              aria-label="Clear task filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="filter-status">
            Filter by status
          </label>
          <select
            id="filter-status"
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as "All" | TaskStatus)
            }
            className="h-9 rounded-lg border border-white/[0.08] bg-[#0c0c0f] px-3 text-xs text-zinc-200 focus:border-indigo-500/60 focus:outline-none"
          >
            <option value="All">All statuses</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <label className="sr-only" htmlFor="filter-priority">
            Filter by priority
          </label>
          <select
            id="filter-priority"
            value={priorityFilter}
            onChange={(event) =>
              setPriorityFilter(event.target.value as "All" | TaskPriority)
            }
            className="h-9 rounded-lg border border-white/[0.08] bg-[#0c0c0f] px-3 text-xs text-zinc-200 focus:border-indigo-500/60 focus:outline-none"
          >
            <option value="All">All priorities</option>
            {PRIORITY_OPTIONS.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>

          {(statusFilter !== "All" ||
            priorityFilter !== "All" ||
            effectiveQuery.length > 0) && (
            <button
              type="button"
              onClick={clearFilters}
              className="h-9 rounded-lg border border-white/[0.08] px-3 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-zinc-200"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Table / Responsive Cards */}
      {filteredTasks.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#111114]">
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.06] bg-white/[0.02] text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                  <th scope="col" className="px-4 py-3">
                    Task
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Project
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Priority
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Assignee
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Due date
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredTasks.map((task) => {
                  const isDone = task.status === "Done";
                  return (
                    <tr
                      key={task.id}
                      className="group transition-colors hover:bg-white/[0.025]"
                    >
                      <td className="max-w-xs px-4 py-3.5">
                        <p
                          className={`truncate text-sm font-medium ${
                            isDone ? "text-zinc-500 line-through" : "text-zinc-100"
                          }`}
                        >
                          {task.title}
                        </p>
                        {task.description ? (
                          <p className="mt-0.5 truncate text-xs text-zinc-500">
                            {task.description}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-xs text-zinc-300 whitespace-nowrap">
                          {projectMap.get(task.projectId) ?? "Unassigned"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <label className="sr-only" htmlFor={`status-${task.id}`}>
                          Status for {task.title}
                        </label>
                        <select
                          id={`status-${task.id}`}
                          value={task.status}
                          onChange={(event) =>
                            updateTaskStatus(
                              task.id,
                              event.target.value as TaskStatus
                            )
                          }
                          className="h-7 rounded-md border border-white/10 bg-[#0c0c0f] px-2 text-xs font-medium text-zinc-200 focus:border-indigo-500/60 focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <PriorityBadge priority={task.priority} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-zinc-300 whitespace-nowrap">
                        {task.assignee}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-zinc-400 whitespace-nowrap">
                        {formatShortDate(task.dueDate)}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => deleteTask(task.id)}
                          aria-label={`Delete task "${task.title}"`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-white/[0.06] md:hidden">
            {filteredTasks.map((task) => {
              const isDone = task.status === "Done";
              return (
                <div key={task.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isDone ? "text-zinc-500 line-through" : "text-zinc-100"
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {projectMap.get(task.projectId) ?? "Unassigned"} ·{" "}
                        {task.assignee}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      aria-label={`Delete task "${task.title}"`}
                      className="shrink-0 rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <label className="sr-only" htmlFor={`m-status-${task.id}`}>
                        Status for {task.title}
                      </label>
                      <select
                        id={`m-status-${task.id}`}
                        value={task.status}
                        onChange={(event) =>
                          updateTaskStatus(
                            task.id,
                            event.target.value as TaskStatus
                          )
                        }
                        className="h-7 rounded-md border border-white/10 bg-[#0c0c0f] px-2 text-xs font-medium text-zinc-200 focus:border-indigo-500/60 focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <PriorityBadge priority={task.priority} />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {formatShortDate(task.dueDate)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<CheckSquare className="h-5 w-5" />}
          title="No matching tasks"
          description="No tasks match your current filters. Reset the filters or create a new task."
          action={
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={clearFilters}
                className="h-8 rounded-lg border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.07]"
              >
                Clear filters
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="h-8 rounded-lg bg-indigo-500 px-3 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
              >
                New Task
              </button>
            </div>
          }
        />
      )}

      <CreateTaskModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
