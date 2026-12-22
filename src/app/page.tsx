import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard — Overview & Velocity",
  description:
    "Monitor total projects, active and completed tasks, productivity score, weekly velocity, and real-time workspace activity.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dashboard — Overview & Velocity | DevBoard",
    description:
      "Monitor total projects, active and completed tasks, productivity score, weekly velocity, and real-time workspace activity.",
    url: "/",
  },
};

export default function HomePage() {
  return <DashboardView />;
}
