import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/content";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:flex-row"
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden md:aspect-auto md:h-52 md:w-80">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 md:gap-3 p-4 md:p-6">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Project
        </span>

        <h3 className="text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-foreground md:text-xl">
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground md:max-w-2xl">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="text-xs font-normal text-muted-foreground border-border"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-1 text-sm font-medium text-accent transition-colors">
          Click to know finding
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}