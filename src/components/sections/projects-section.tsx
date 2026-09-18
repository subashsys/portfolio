import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/shared/project-card";
import { ScrollRail } from "@/components/shared/scroll-rail";

export function ProjectsSection() {
  return (
    <section className="page-container py-12 md:py-16">
      <h2 className="text-xl md:text-3xl font-bold mb-5 md:mb-8">Projects</h2>
      <ScrollRail mobileHeight={460} desktopHeight={220}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ScrollRail>
    </section>
  );
}