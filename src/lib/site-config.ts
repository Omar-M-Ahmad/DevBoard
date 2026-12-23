export const SITE_CONFIG = {
  name: "DevBoard",
  shortName: "DevBoard",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://oma-devboard.vercel.app",
  title: "DevBoard — Project Delivery Workspace",
  description:
    "A project delivery workspace demo by Omar Ahmad (OMA) for organizing engineering projects, task priorities, progress, and delivery activity.",
  keywords: [
    "developer dashboard",
    "project management",
    "task tracker",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS",
    "engineering productivity",
    "local-first web app",
    "DevBoard",
  ],
  author: "Omar Ahmad (OMA)",
  themeColor: "#09090b",
  backgroundColor: "#09090b",
  locale: "en_US",
} as const;
