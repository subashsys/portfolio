import Link from "next/link";
import Image from "next/image";
import { Article } from "@/types/content";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex h-full flex-col overflow-hidden border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md md:flex-row"
    >
      <div className="relative aspect-video w-full shrink-0 overflow-hidden md:aspect-auto md:h-52 md:w-80">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-4 md:p-6">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Article
          </span>

          <span className="shrink-0 text-xs text-muted-foreground">
            {article.date}
          </span>
        </div>

        <h3 className="text-base font-semibold leading-snug tracking-tight transition-colors group-hover:text-foreground md:text-xl">
          {article.title}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground md:max-w-2xl">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          Read article
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </Link>
  );
}