import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard — Overview & Velocity",
  description:
    "Explore sample projects, local task progress, priorities, and illustrative weekly workflow metrics.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dashboard — Overview & Velocity | DevBoard",
    description:
      "Explore sample projects, local task progress, priorities, and illustrative weekly workflow metrics.",
    url: "/",
  },
};

export default function HomePage() {
  return <DashboardView />;
}
