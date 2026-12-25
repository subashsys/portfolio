import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/shared/article-card";
import { ScrollRail } from "@/components/shared/scroll-rail";

export function ArticlesSection() {
  return (
    <section className="page-container py-12 md:py-16">
      <h2 className="text-3xl md:text-5xl font-bold md:mb-8">Blogs</h2>
      <ScrollRail>
        {articles.map((article, index) => (
          <ArticleCard key={article.slug} article={article} priority={index === 0} />
        ))}
      </ScrollRail>
    </section>
  );
}