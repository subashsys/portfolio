import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import Image from "next/image";
import { BackButton } from "@/components/shared/back-button";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) return notFound();

  return (
    <main className="page-container py-12 md:py-[72px]">
      <div className="border-b border-border pb-6">
        <BackButton />
      </div>

      <div className="mt-10 max-w-[680px] mx-auto">
        <p className="section-label mb-4">{article.date}</p>

        <h1 className="text-[28px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.03em] mb-6">
          {article.title}
        </h1>

        <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-muted mb-8">
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            sizes="(min-width: 768px) 680px, calc(100vw - 48px)"
            priority
            className="object-cover"
          />
        </div>

        <div className="whitespace-pre-line text-[17px] leading-[1.75] text-foreground/90">
          {article.content}
        </div>
        
      </div>
    </main>
  );
}
