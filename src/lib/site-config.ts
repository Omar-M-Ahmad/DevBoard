export const SITE_CONFIG = {
  name: "DevBoard",
  shortName: "DevBoard",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://devboard.dev",
  title: "DevBoard — Modern Developer Dashboard",
  description:
    "A fast, local-first developer dashboard for tracking engineering projects, active tasks, priorities, and weekly velocity — inspired by Linear and Vercel.",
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
  author: "Omar Hassan",
  themeColor: "#09090b",
  backgroundColor: "#09090b",
  locale: "en_US",
} as const;
