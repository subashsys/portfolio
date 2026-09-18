import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "portfolio-site",
    title: "Personal Portfolio",
    thumbnail: "/images/hero/profile.png",
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    description: "A minimal developer portfolio built with the App Router, featuring a custom scroll-snap article and project feed.",
    content: `Write the full project write-up here.`,
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/subashsys/authentication",
  },
  {
    slug: "task-tracker-api",
    title: "Task Tracker API",
    thumbnail: "/images/hero/profile.png",
    techStack: ["Express", "Prisma", "Zod", "PostgreSQL"],
    description: "A REST API for managing tasks with schema validation, auth, and typed database access.",
    content: `Write the full project write-up here.`,
    repoUrl: "https://github.com/subashsys/authentication",
  },
];