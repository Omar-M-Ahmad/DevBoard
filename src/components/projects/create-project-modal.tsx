"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useDevBoard } from "@/components/providers/devboard-provider";
import type { ProjectStatus } from "@/lib/types";

const PROJECT_STATUSES: ProjectStatus[] = [
  "Planning",
  "Active",
  "On Hold",
  "Completed",
];

interface CreateProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateProjectModal({ open, onClose }: CreateProjectModalProps) {
  const { addProject } = useDevBoard();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProjectStatus>("Active");
  const [progress, setProgress] = useState(15);
  const [tagsInput, setTagsInput] = useState("TypeScript, Next.js");
  const [dueDate, setDueDate] = useState("2027-02-15");
  const [error, setError] = useState("");

  const resetForm = () => {
    setName("");
    setDescription("");
    setStatus("Active");
    setProgress(15);
    setTagsInput("TypeScript, Next.js");
    setDueDate("2027-02-15");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Please enter a project name.");
      return;
    }
    if (!description.trim()) {
      setError("Please add a short project description.");
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean)
      .slice(0, 5);

    addProject({
      name,
      description,
      status,
      progress: status === "Completed" ? 100 : progress,
      tags: tags.length > 0 ? tags : ["General"],
      dueDate,
    });

    resetForm();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Create new project"
      description="Add a new engineering project to your local DevBoard workspace."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
          >
            {error}
          </p>
        ) : null}

        <div className="space-y-1.5">
          <label
            htmlFor="project-name"
            className="block text-xs font-medium text-zinc-300"
          >
            Project name
          </label>
          <input
            id="project-name"
            type="text"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Realtime Notifications Engine"
            className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/60 focus:outline-none"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="project-description"
            className="block text-xs font-medium text-zinc-300"
          >
            Description
          </label>
          <textarea
            id="project-description"
            rows={3}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              if (error) setError("");
            }}
            placeholder="Summarize scope, architecture, or target outcome..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#0c0c0f] px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/60 focus:outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="project-status"
              className="block text-xs font-medium text-zinc-300"
            >
              Status
            </label>
            <select
              id="project-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as ProjectStatus)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            >
              {PROJECT_STATUSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="project-due-date"
              className="block text-xs font-medium text-zinc-300"
            >
              Target date
            </label>
            <input
              id="project-due-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="project-progress" className="font-medium text-zinc-300">
              Initial progress
            </label>
            <span className="font-mono text-zinc-400">
              {status === "Completed" ? 100 : progress}%
            </span>
          </div>
          <input
            id="project-progress"
            type="range"
            min={0}
            max={100}
            value={status === "Completed" ? 100 : progress}
            disabled={status === "Completed"}
            onChange={(event) => setProgress(Number(event.target.value))}
            className="w-full accent-indigo-500 disabled:opacity-50"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="project-tags"
            className="block text-xs font-medium text-zinc-300"
          >
            Technology tags
          </label>
          <input
            id="project-tags"
            type="text"
            value={tagsInput}
            onChange={(event) => setTagsInput(event.target.value)}
            placeholder="Comma-separated, e.g. React, Go, Postgres"
            className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/60 focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.06] pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="h-9 rounded-lg border border-white/10 bg-transparent px-4 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-zinc-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-9 rounded-lg bg-indigo-500 px-4 text-xs font-medium text-white transition-colors hover:bg-indigo-400"
          >
            Create project
          </button>
        </div>
      </form>
    </Modal>
  );
}
