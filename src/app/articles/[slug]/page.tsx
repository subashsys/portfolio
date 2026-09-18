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
    <main className="page-container py-10 md:py-16">
      <BackButton />
      <div className="mt-8 max-w-2xl mx-auto">
        <div className="relative w-full aspect-video overflow-hidden mb-6">
          <Image src={article.thumbnail} alt={article.title} fill className="object-cover" />
        </div>
        <p className="text-xs text-muted-foreground mb-2">{article.date}</p>
        <h1 className="text-2xl md:text-3xl font-medium mb-6">{article.title}</h1>
        <div className="whitespace-pre-line text-foreground/90 leading-relaxed">
          {article.content}
        </div>
      </div>
    </main>
  );
}