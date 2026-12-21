"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/lib/mock-data";
import { formatShortDate } from "@/lib/storage";
import { useDevBoard } from "@/components/providers/devboard-provider";
import { ProjectStatusBadge, TaskStatusBadge } from "@/components/ui/status-badge";
import { PriorityBadge } from "@/components/ui/priority-badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { VelocityChart } from "@/components/dashboard/velocity-chart";
import type { ActivityType, TaskStatus } from "@/lib/types";

const ACTIVITY_ICON_STYLES: Record<ActivityType, { bg: string; color: string }> = {
  project_created: { bg: "bg-indigo-500/15", color: "text-indigo-300" },
  task_created: { bg: "bg-sky-500/15", color: "text-sky-300" },
  task_completed: { bg: "bg-emerald-500/15", color: "text-emerald-300" },
  task_updated: { bg: "bg-amber-500/15", color: "text-amber-300" },
  task_deleted: { bg: "bg-rose-500/15", color: "text-rose-300" },
};

function ActivityIcon({ type }: { type: ActivityType }) {
  switch (type) {
    case "project_created":
      return <FolderKanban className="h-3.5 w-3.5" />;
    case "task_completed":
      return <CheckCircle2 className="h-3.5 w-3.5" />;
    case "task_deleted":
      return <Trash2 className="h-3.5 w-3.5" />;
    case "task_created":
      return <Plus className="h-3.5 w-3.5" />;
    default:
      return <Activity className="h-3.5 w-3.5" />;
  }
}

export function DashboardView() {
  const { projects, tasks, activity, updateTaskStatus } = useDevBoard();

  const totalProjects = projects.length;
  const activeProjects = projects.filter((p) => p.status === "Active").length;
  const completedTasks = tasks.filter((t) => t.status === "Done").length;
  const activeTasks = tasks.length - completedTasks;
  const productivity =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const statusBreakdown: { status: TaskStatus; count: number; color: string }[] = [
    {
      status: "Todo",
      count: tasks.filter((t) => t.status === "Todo").length,
      color: "bg-zinc-400",
    },
    {
      status: "In Progress",
      count: tasks.filter((t) => t.status === "In Progress").length,
      color: "bg-indigo-500",
    },
    {
      status: "In Review",
      count: tasks.filter((t) => t.status === "In Review").length,
      color: "bg-amber-400",
    },
    {
      status: "Done",
      count: completedTasks,
      color: "bg-emerald-500",
    },
  ];

  const recentProjects = projects.slice(0, 4);
  const overviewTasks = tasks.slice(0, 5);
  const projectMap = new Map(projects.map((p) => [p.id, p.name]));

  const statCards = [
    {
      label: "Total Projects",
      value: totalProjects,
      sublabel: `${activeProjects} currently active`,
      icon: FolderKanban,
      accent: "text-indigo-400",
      bg: "bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: "Active Tasks",
      value: activeTasks,
      sublabel: `${tasks.filter((t) => t.priority === "Urgent" || t.priority === "High").length} high priority`,
      icon: ListTodo,
      accent: "text-sky-400",
      bg: "bg-sky-500/10 border-sky-500/20",
    },
    {
      label: "Completed Tasks",
      value: completedTasks,
      sublabel: `Out of ${tasks.length} total tasks`,
      icon: CheckCircle2,
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Productivity",
      value: `${productivity}%`,
      sublabel: "Completion rate this cycle",
      icon: TrendingUp,
      accent: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            Welcome back, {DEVELOPER_PROFILE.name.split(" ")[0]}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Here is your engineering snapshot across {activeProjects} active projects and{" "}
            {activeTasks} open tasks.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/projects"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.07]"
          >
            <FolderKanban className="h-3.5 w-3.5 text-zinc-400" />
            View Projects
          </Link>
          <Link
            href="/tasks"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage Tasks
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <section
        aria-label="Key metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.14] hover:bg-[#141418]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-zinc-400">{card.label}</span>
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border ${card.bg} ${card.accent}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 font-mono text-2xl font-semibold tracking-tight text-zinc-100">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500">{card.sublabel}</p>
            </div>
          );
        })}
      </section>

      {/* Main Analytics & Activity Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <VelocityChart />

          {/* Recent Projects */}
          <section
            aria-labelledby="recent-projects-title"
            className="rounded-xl border border-white/[0.08] bg-[#111114] p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2
                  id="recent-projects-title"
                  className="text-sm font-semibold tracking-tight text-zinc-100"
                >
                  Recent projects
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Progress across active engineering tracks
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
              >
                All projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href="/projects"
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.04]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium text-zinc-100 group-hover:text-white">
                        {project.name}
                      </h3>
                      <ProjectStatusBadge status={project.status} />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-zinc-500">
                        Due {formatShortDate(project.dueDate)}
                      </span>
                      <span className="font-mono text-zinc-300">{project.progress}%</span>
                    </div>
                    <ProgressBar
                      value={project.progress}
                      tone={
                        project.status === "Completed"
                          ? "emerald"
                          : project.status === "On Hold"
                            ? "amber"
                            : "accent"
                      }
                      label={`${project.name} progress`}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Activity Timeline */}
        <section
          aria-labelledby="recent-activity-title"
          className="flex flex-col rounded-xl border border-white/[0.08] bg-[#111114] p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2
                id="recent-activity-title"
                className="text-sm font-semibold tracking-tight text-zinc-100"
              >
                Recent activity
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Latest updates in your workspace
              </p>
            </div>
            <Activity className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          </div>

          <ol className="relative flex-1 space-y-4 border-l border-white/[0.08] pl-5">
            {activity.slice(0, 7).map((item) => {
              const iconStyle = ACTIVITY_ICON_STYLES[item.type];
              return (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-0.5 -left-[33px] flex h-6 w-6 items-center justify-center rounded-full border border-[#111114] ${iconStyle.bg} ${iconStyle.color}`}
                  >
                    <ActivityIcon type={item.type} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs leading-5 text-zinc-300">
                      <span className="font-medium text-zinc-100">{item.actor}</span>{" "}
                      <span className="text-zinc-400">{item.title.toLowerCase()}</span>{" "}
                      <span className="font-medium text-zinc-200">{item.target}</span>
                    </p>
                    <time className="mt-0.5 block font-mono text-[11px] text-zinc-500">
                      {item.timestamp}
                    </time>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>

      {/* Task Overview Section */}
      <section
        aria-labelledby="task-overview-title"
        className="rounded-xl border border-white/[0.08] bg-[#111114] p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="task-overview-title"
              className="text-sm font-semibold tracking-tight text-zinc-100"
            >
              Task overview
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Status distribution and quick toggle for recent work items
            </p>
          </div>
          <Link
            href="/tasks"
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            View all tasks
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Status Bar Breakdown */}
        <div className="mb-5 space-y-2.5">
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
            {statusBreakdown.map((item) => {
              const pct = tasks.length > 0 ? (item.count / tasks.length) * 100 : 0;
              if (pct === 0) return null;
              return (
                <div
                  key={item.status}
                  className={`${item.color} transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                  title={`${item.status}: ${item.count}`}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            {statusBreakdown.map((item) => (
              <div key={item.status} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${item.color}`} aria-hidden="true" />
                <span className="text-zinc-400">{item.status}</span>
                <span className="font-mono text-zinc-200">{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Task Rows */}
        <div className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.06]">
          {overviewTasks.map((task) => {
            const isDone = task.status === "Done";
            return (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-3 bg-white/[0.01] px-4 py-3 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-start gap-3 sm:items-center">
                  <button
                    type="button"
                    onClick={() => updateTaskStatus(task.id, isDone ? "Todo" : "Done")}
                    aria-label={`Mark "${task.title}" as ${isDone ? "Todo" : "Done"}`}
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors sm:mt-0 ${
                      isDone
                        ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                        : "border-white/20 hover:border-indigo-400"
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="h-3 w-3" /> : null}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-medium ${
                        isDone ? "text-zinc-500 line-through" : "text-zinc-100"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="truncate text-xs text-zinc-500">
                      {projectMap.get(task.projectId) ?? "Unassigned project"} ·{" "}
                      {task.assignee}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-7 sm:pl-0">
                  <PriorityBadge priority={task.priority} />
                  <TaskStatusBadge status={task.status} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
