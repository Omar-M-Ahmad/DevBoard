"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { useDevBoard } from "@/components/providers/devboard-provider";
import { DEVELOPER_PROFILE } from "@/lib/mock-data";
import type { TaskPriority, TaskStatus } from "@/lib/types";

const TASK_STATUSES: TaskStatus[] = ["Todo", "In Progress", "In Review", "Done"];
const TASK_PRIORITIES: TaskPriority[] = ["Low", "Medium", "High", "Urgent"];

interface CreateTaskModalProps {
  open: boolean;
  onClose: () => void;
}

export function CreateTaskModal({ open, onClose }: CreateTaskModalProps) {
  const { projects, addTask } = useDevBoard();
  const defaultProjectId = projects[0]?.id ?? "";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [projectId, setProjectId] = useState(defaultProjectId);
  const [status, setStatus] = useState<TaskStatus>("Todo");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [assignee, setAssignee] = useState(DEVELOPER_PROFILE.name);
  const [dueDate, setDueDate] = useState("2027-01-10");
  const [error, setError] = useState("");

  const resolvedProjectId =
    projects.some((p) => p.id === projectId) ? projectId : defaultProjectId;

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setProjectId(defaultProjectId);
    setStatus("Todo");
    setPriority("Medium");
    setAssignee(DEVELOPER_PROFILE.name);
    setDueDate("2027-01-10");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    addTask({
      title,
      description,
      projectId: resolvedProjectId,
      status,
      priority,
      assignee,
      dueDate,
    });

    resetForm();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Create new task"
      description="Add an actionable item and link it to a project."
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
            htmlFor="task-title"
            className="block text-xs font-medium text-zinc-300"
          >
            Task title
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Add Redis connection pool metrics"
            className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/60 focus:outline-none"
            required
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="task-description"
            className="block text-xs font-medium text-zinc-300"
          >
            Notes <span className="text-zinc-500">(optional)</span>
          </label>
          <textarea
            id="task-description"
            rows={2}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Acceptance criteria or technical details..."
            className="w-full resize-none rounded-lg border border-white/10 bg-[#0c0c0f] px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-indigo-500/60 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="task-project"
              className="block text-xs font-medium text-zinc-300"
            >
              Project
            </label>
            <select
              id="task-project"
              value={resolvedProjectId}
              onChange={(event) => setProjectId(event.target.value)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            >
              {projects.length === 0 ? (
                <option value="">No projects yet</option>
              ) : (
                projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-assignee"
              className="block text-xs font-medium text-zinc-300"
            >
              Assignee
            </label>
            <input
              id="task-assignee"
              type="text"
              value={assignee}
              onChange={(event) => setAssignee(event.target.value)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label
              htmlFor="task-status"
              className="block text-xs font-medium text-zinc-300"
            >
              Status
            </label>
            <select
              id="task-status"
              value={status}
              onChange={(event) => setStatus(event.target.value as TaskStatus)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            >
              {TASK_STATUSES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-priority"
              className="block text-xs font-medium text-zinc-300"
            >
              Priority
            </label>
            <select
              id="task-priority"
              value={priority}
              onChange={(event) => setPriority(event.target.value as TaskPriority)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            >
              {TASK_PRIORITIES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="task-due-date"
              className="block text-xs font-medium text-zinc-300"
            >
              Due date
            </label>
            <input
              id="task-due-date"
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#0c0c0f] px-3 text-sm text-zinc-100 focus:border-indigo-500/60 focus:outline-none"
            />
          </div>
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
            Create task
          </button>
        </div>
      </form>
    </Modal>
  );
}
