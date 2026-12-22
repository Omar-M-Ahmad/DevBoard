import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects/projects-view";

export const metadata: Metadata = {
  title: "Projects — Roadmaps & Stacks",
  description:
    "Browse, search, and filter engineering projects by status, track delivery progress and technology tags, and create new projects with local persistence.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects — Roadmaps & Stacks | DevBoard",
    description:
      "Browse, search, and filter engineering projects by status, track delivery progress and technology tags, and create new projects with local persistence.",
    url: "/projects",
    images: [
      {
        url: "/images/devboard-projects.jpg",
        width: 1200,
        height: 675,
        alt: "DevBoard projects grid view",
      },
    ],
  },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
