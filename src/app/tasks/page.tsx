import type { Metadata } from "next";
import { TasksView } from "@/components/tasks/tasks-view";

export const metadata: Metadata = {
  title: "Tasks — Tracker & Priorities",
  description:
    "Organize engineering tasks by status and priority, link work items to projects, update progress inline, and manage deletions smoothly.",
  alternates: {
    canonical: "/tasks",
  },
  openGraph: {
    title: "Tasks — Tracker & Priorities | DevBoard",
    description:
      "Organize engineering tasks by status and priority, link work items to projects, update progress inline, and manage deletions smoothly.",
    url: "/tasks",
    images: [
      {
        url: "/images/devboard-tasks.jpg",
        width: 1200,
        height: 675,
        alt: "DevBoard tasks management view",
      },
    ],
  },
};

export default function TasksPage() {
  return <TasksView />;
}
