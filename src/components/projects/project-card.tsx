import { Calendar, CheckSquare, Clock } from "lucide-react";
import { formatShortDate } from "@/lib/storage";
import { ProjectStatusBadge } from "@/components/ui/status-badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  taskCount: number;
  completedTaskCount: number;
}

export function ProjectCard({
  project,
  taskCount,
  completedTaskCount,
}: ProjectCardProps) {
  const tone =
    project.status === "Completed"
      ? "emerald"
      : project.status === "On Hold"
        ? "amber"
        : project.status === "Planning"
          ? "zinc"
          : "accent";

  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111114] p-5 transition-colors hover:border-white/[0.16] hover:bg-[#141418]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-100 group-hover:text-white">
            {project.name}
          </h2>
          <ProjectStatusBadge status={project.status} />
        </div>

        <p className="mt-2 line-clamp-3 text-xs leading-5 text-zinc-400">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="mt-5 space-y-3 border-t border-white/[0.06] pt-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-400">Progress</span>
            <span className="font-mono font-medium text-zinc-200">
              {project.progress}%
            </span>
          </div>
          <ProgressBar
            value={project.progress}
            tone={tone}
            label={`${project.name} progress`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono text-zinc-300">
              {completedTaskCount}/{taskCount}
            </span>{" "}
            tasks
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatShortDate(project.dueDate)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {project.updatedAt}
          </span>
        </div>
      </div>
    </article>
  );
}
