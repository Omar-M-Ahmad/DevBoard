import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Workspace Dashboard",
  description:
    "Review project delivery, task priorities, workspace activity, and sample workflow metrics.",
  alternates: { canonical: "/workspace" },
  openGraph: {
    title: "Workspace Dashboard | DevBoard",
    description:
      "Review project delivery, task priorities, and workspace activity in the DevBoard demo.",
    url: "/workspace",
    images: [
      {
        url: "/images/devboard-dashboard.jpg",
        width: 1200,
        height: 675,
        alt: "DevBoard workspace dashboard",
      },
    ],
  },
};

export default function WorkspacePage() {
  return <DashboardView />;
}
