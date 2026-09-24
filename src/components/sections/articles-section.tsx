import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/shared/article-card";
import { ScrollRail } from "@/components/shared/scroll-rail";

export function ArticlesSection() {
  return (
    <section className="page-container py-12 md:py-16">
      <h2 className="text-xl md:text-3xl font-bold mb-5 md:mb-8">Blogs</h2>
      <ScrollRail>
        {articles.map((article, index) => (
          <ArticleCard key={article.slug} article={article} priority={index === 0} />
        ))}
      </ScrollRail>
    </section>
  );
}