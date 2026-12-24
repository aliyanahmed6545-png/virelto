import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/website/blog/ArticleCard";
import { ArticleCover } from "@/components/website/blog/ArticleCover";
import { Breadcrumb } from "@/components/website/Breadcrumb";
import { SwooshBottom } from "@/components/ui/Swoosh";
import { getArticleBySlug, getArticles } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";
import type { Article } from "@/types/content";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  return article ? pageMetadata(article.title, article.excerpt, `/blog/${slug}`) : {};
}

function readingMinutes(article: Article): number {
  const words = article.body.map((part) => `${part.heading ?? ""} ${part.text}`).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const others = (await getArticles()).filter((item) => item.slug !== slug).slice(0, 2);
  const date = new Date(`${article.date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

  return (
    <article>
      <header className="relative overflow-clip bg-navy px-[max(5vw,18px)] pb-[clamp(100px,12vw,170px)] pt-[clamp(28px,4vw,54px)] text-white">
        <div className="mx-auto max-w-[820px]">
          <Breadcrumb trail={[{ name: "Blog", href: "/blog" }]} current={article.title} className="mb-6" />
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge>{article.category}</Badge>
            {article.isSample && <Badge tone="orange">Sample article</Badge>}
          </div>
          <h1 className="text-[clamp(32px,4.4vw,54px)]">{article.title}</h1>
          <p className="mt-5 text-on-navy">
            {article.author}, <time dateTime={article.date}>{date}</time>, {readingMinutes(article)} min read
          </p>
        </div>
        <SwooshBottom />
      </header>
      <div className="band pt-[clamp(24px,3vw,44px)]!">
        <div className="mx-auto max-w-[820px]">
          <ArticleCover cover={article.cover} className="mb-10 block w-full rounded-panel" />
          {article.body.map((part) => (
            <section key={part.text} className="mb-7 max-w-[68ch]">
              {part.heading && <h2 className="mb-2.5 text-[26px]">{part.heading}</h2>}
              <p className="text-lg leading-relaxed">{part.text}</p>
            </section>
          ))}
          <h2 className="mb-6 mt-16 text-[28px]">Read next</h2>
          <div className="grid grid-cols-2 gap-7 max-[600px]:grid-cols-1">
            {others.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
