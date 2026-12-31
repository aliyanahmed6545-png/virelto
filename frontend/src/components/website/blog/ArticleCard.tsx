import Link from "next/link";
import type { Article } from "@/types/content";
import { ArticleCover } from "./ArticleCover";

export type ArticleSummary = Pick<Article, "slug" | "title" | "excerpt" | "cover" | "category">;

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link href={`/blog/${article.slug}`} className="group block no-underline">
      <ArticleCover
        cover={article.cover}
        className="mb-4 block w-full rounded-card transition-transform duration-500 ease-brand group-hover:-translate-y-1.5 group-hover:-rotate-1"
      />
      <h3 className="underline-offset-4 group-hover:underline">{article.title}</h3>
      <p className="mt-1.5 text-muted">{article.excerpt}</p>
    </Link>
  );
}
