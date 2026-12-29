"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Article } from "@/types/content";
import { ArticleCard } from "./ArticleCard";

export function ArticleList({ articles }: { articles: Article[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(articles.map((article) => article.category))];

  return (
    <>
      <div role="group" aria-label="Categories" className="mb-8 flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className={cn(
              "min-h-11 rounded-[10px] px-[18px] font-semibold transition-colors",
              category === name ? "bg-deep text-white" : "bg-pale hover:bg-sky",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <h2 className="sr-only">Articles</h2>
      <div className="grid grid-cols-3 gap-[clamp(18px,2.6vw,34px)] max-[860px]:grid-cols-1">
        {articles
          .filter((article) => category === "All" || article.category === category)
          .map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
      </div>
    </>
  );
}
