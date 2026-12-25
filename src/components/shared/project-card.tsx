import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/content";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className=" mb-10 h-full group flex flex-col overflow-hidden bg-background transition-colors md:flex-row md:items-center md:gap-5"
    >
      <div className="relative h-50 w-full shrink-0 overflow-hidden bg-muted md:aspect-video md:h-auto md:w-80">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 320px, calc(100vw - 48px)"
          priority={priority}
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 md:gap-2.5 p-3 md:p-4">
        <span className="section-label">Project</span>

        <h3 className="line-clamp-1 md:line-clamp-2 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] transition-colors group-hover:text-foreground">
          {project.title}
        </h3>

        <p className="line-clamp-2 text-[15px] leading-[1.6] text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="rounded-full border-border px-3 text-xs font-normal text-muted-foreground"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex w-fit items-center gap-1 border-b border-foreground pb-0.5 text-sm font-medium text-foreground transition-opacity duration-150 group-hover:opacity-60">
          Click to know finding
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}
