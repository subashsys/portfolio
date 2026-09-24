import Link from "next/link";
import Image from "next/image";
import { Article } from "@/types/content";

export function ArticleCard({
  article,
  priority = false,
}: {
  article: Article;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col overflow-hidden bg-background transition-colors md:flex-row md:items-center md:gap-5"
    >
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-muted md:aspect-video md:h-auto md:w-80">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          sizes="(min-width: 768px) 320px, calc(100vw - 48px)"
          priority={priority}
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 md:gap-2.5 p-3 md:p-4">
        <div className="flex items-center justify-between gap-4">
          <span className="section-label">Blog</span>
          <span className="shrink-0 text-xs tracking-[0.04em] text-muted-foreground">
            {article.date}
          </span>
        </div>

        <h3 className="line-clamp-1 md:line-clamp-2 text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] transition-colors group-hover:text-foreground">
  {article.title}
</h3>

        <p className="line-clamp-2 text-[15px] leading-[1.6] text-muted-foreground">
          {article.excerpt}
        </p>

        <div className="flex w-fit items-center gap-1 border-b border-foreground pb-0.5 text-sm font-medium text-foreground transition-opacity duration-150 group-hover:opacity-60">
          Read article
          <span>→</span>
        </div>
      </div>
    </Link>
  );
}