"use client";

import { useMemo, useState } from "react";
import { FolderKanban, Plus, Search, X } from "lucide-react";
import { useDevBoard } from "@/components/providers/devboard-provider";
import { EmptyState } from "@/components/ui/empty-state";
import { ProjectCard } from "@/components/projects/project-card";
import { CreateProjectModal } from "@/components/projects/create-project-modal";
import type { ProjectStatus } from "@/lib/types";

const STATUS_FILTERS: Array<"All" | ProjectStatus> = [
  "All",
  "Active",
  "Planning",
  "On Hold",
  "Completed",
];

export function ProjectsView() {
  const { projects, tasks, globalSearch, setGlobalSearch } = useDevBoard();
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ProjectStatus>("All");
  const [modalOpen, setModalOpen] = useState(false);

  const effectiveQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesStatus =
        statusFilter === "All" || project.status === statusFilter;
      if (!matchesStatus) return false;

      if (!effectiveQuery) return true;
      return (
        project.name.toLowerCase().includes(effectiveQuery) ||
        project.description.toLowerCase().includes(effectiveQuery) ||
        project.tags.some((tag) => tag.toLowerCase().includes(effectiveQuery))
      );
    });
  }, [projects, statusFilter, effectiveQuery]);

  const taskStatsByProject = useMemo(() => {
    const map = new Map<string, { total: number; done: number }>();
    for (const task of tasks) {
      const entry = map.get(task.projectId) ?? { total: 0, done: 0 };
      entry.total += 1;
      if (task.status === "Done") entry.done += 1;
      map.set(task.projectId, entry);
    }
    return map;
  }, [tasks]);

  const clearFilters = () => {
    setLocalSearch("");
    setGlobalSearch("");
    setStatusFilter("All");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            Projects
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Track milestones, progress, and technical stacks across {projects.length}{" "}
            projects.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-indigo-500 px-3.5 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
        >
          <Plus className="h-4 w-4" />
          New Project
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-[#111114] p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={localSearch}
            onChange={(event) => setLocalSearch(event.target.value)}
            placeholder="Filter by name, description, or tag..."
            aria-label="Filter projects"
            className="h-9 w-full rounded-lg border border-white/[0.08] bg-[#0c0c0f] pr-8 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-indigo-500/60 focus:outline-none"
          />
          {localSearch ? (
            <button
              type="button"
              onClick={() => setLocalSearch("")}
              aria-label="Clear project filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter projects by status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            const count =
              status === "All"
                ? projects.length
                : projects.filter((p) => p.status === status).length;

            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                aria-pressed={active}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-200"
                    : "border-white/[0.06] bg-white/[0.02] text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200"
                }`}
              >
                {status}
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const stats = taskStatsByProject.get(project.id) ?? {
              total: 0,
              done: 0,
            };
            return (
              <ProjectCard
                key={project.id}
                project={project}
                taskCount={stats.total}
                completedTaskCount={stats.done}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={<FolderKanban className="h-5 w-5" />}
          title="No matching projects"
          description="Try adjusting your search query or status filter, or create a brand new project."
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
                New Project
              </button>
            </div>
          }
        />
      )}

      <CreateProjectModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
