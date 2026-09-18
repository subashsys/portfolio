import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/shared/back-button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return notFound();

  return (
    <main className="page-container py-10 md:py-16">
      <BackButton />
      <div className="mt-8 max-w-2xl mx-auto">
        <div className="relative w-full aspect-video overflow-hidden mb-6">
          <Image src={project.thumbnail} alt={project.title} fill className="object-cover" />
        </div>

        <h1 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <Badge key={tech} variant="outline" className="text-xs font-normal border-border">
              {tech}
            </Badge>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-4 mb-8 text-sm">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Live demo-
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                Source code 
              </a>
            )}
          </div>
        )}

        <div className="whitespace-pre-line text-foreground/90 leading-relaxed">
          {project.content}
        </div>
      </div>
    </main>
  );
}