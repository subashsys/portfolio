import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/shared/article-card";
import { ScrollRail } from "@/components/shared/scroll-rail";

export function ArticlesSection() {
  return (
    <section className="page-container py-12 md:py-16">
      <h2 className="text-xl md:text-3xl font-bold mb-5 md:mb-8">Articles</h2>
      <ScrollRail mobileHeight={340} desktopHeight={220}>
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </ScrollRail>
    </section>
  );
}