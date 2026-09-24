import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { BackButton } from "@/components/shared/back-button";
import { ComingSoonLink } from "@/components/shared/coming-soon";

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
    <main className="page-container py-12 md:py-[72px]">
      <div className="border-b border-border pb-6">
        <BackButton />
      </div>

      <div className="mt-10 max-w-[680px] mx-auto">
        <p className="section-label mb-4">Project</p>

        <h1 className="text-[28px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.03em] mb-5">
          {project.title}
        </h1>

        <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-muted mb-8">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 680px, calc(100vw - 48px)"
            priority
            className="object-cover"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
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

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-5 mb-9 text-sm">
            {project.liveUrl && (
              <ComingSoonLink label="Live demo" itemName="live demo" />
            )}
            {project.repoUrl && (
              <ComingSoonLink label="Source code" itemName="source code" />
            )}
          </div>
        )}

        <div className="whitespace-pre-line text-[17px] leading-[1.75] text-foreground/90">
          {project.content}
        </div>
      </div>
    </main>
  );
}
