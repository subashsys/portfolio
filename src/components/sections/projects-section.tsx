import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/shared/project-card";
import { ScrollRail } from "@/components/shared/scroll-rail";

export function ProjectsSection() {
  return (
    <section className="page-container py-12 md:py-16">
      <h2 className="text-3xl md:text-5xl font-bold mb-5 md:mb-8">Projects</h2>
      <ScrollRail>
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index === 0} />
        ))}
      </ScrollRail>
    </section>
  );
}