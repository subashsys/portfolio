import { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "task-management-project",
    title: "WorkFlows",
    thumbnail: "/images/projects/taskproject.png",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Better Auth",
      "MongoDB",
      "Zod",
      "Docker",
      "Vitest",
    ],
    description:
      "A multi-tenant workspace app where teams create organizations, invite members by email and work together with role-based access, a shared message board and a ticket workflow.",
    content: `WorkFlows lets anyone sign up, create an organization and invite people as admins or members. Owners, admins and members have different permissions, and every rule is enforced on the server, not only in the interface.

Members share a message board, and admins can remove messages. Admins create tickets and assign them to members, who accept, reject or complete them. Each organization is isolated, so people outside it cannot open its data.

Built with Next.js App Router, TypeScript, Better Auth with its organization plugin, MongoDB running in Docker, and Zod for validation. Permission rules and server actions are covered by unit tests written with Vitest.`,

    liveUrl: "https://example.com",
    repoUrl: "https://github.com/subashsys/authentication",
  },
  {
  slug: "agents",
  title: "University AI Assistant",
  thumbnail: "/images/projects/agent.png",
  techStack: [
    "LangChain",
    "LangGraph",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "pgvector"
  ],
  description:
    "An intelligent university assistant powered by RAG and multi-agent AI to answer academic queries, retrieve university knowledge, manage schedules, and assist students with academic resources.",
  content: "Adding soon",
  repoUrl: "https://github.com/subashsys/authentication",
},
];
