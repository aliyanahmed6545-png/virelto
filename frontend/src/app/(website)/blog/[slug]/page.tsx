import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ArticleCard } from "@/components/website/blog/ArticleCard";
import { ArticleCover } from "@/components/website/blog/ArticleCover";
import { Breadcrumb } from "@/components/website/Breadcrumb";
import { SwooshBottom } from "@/components/ui/Swoosh";
import { cleanHtml, plainText } from "@/lib/clean-html";
import { getAlt, getArticleBySlug, getArticles } from "@/lib/data/site";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/metadata";
import { BLOG_DRAWINGS } from "@/types/content";

// These pages are built in advance. An article added later gets its page on the first visit.
export async function generateStaticParams() {
  return (await getArticles()).map(({ slug }) => ({ slug }));
}

const isPicture = (cover: string) => !BLOG_DRAWINGS.some((name) => name === cover);

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const picture = isPicture(article.cover) ? article.cover : undefined;
  return pageMetadata(article.seoTitle || article.title, article.seoDescription || article.excerpt, `/blog/${slug}`, picture);
}

function readingMinutes(html: string): number {
  const words = plainText(html).split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const others = (await getArticles()).filter((item) => item.slug !== slug).slice(0, 2);
  const date = formatDate(article.date, true);
  const alt = isPicture(article.cover) ? await getAlt(article.cover) : "";
  const tags = article.tags ?? [];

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
            {article.author}, <time dateTime={article.date}>{date}</time>, {readingMinutes(article.body)} min read
          </p>
        </div>
        <SwooshBottom />
      </header>
      <div className="band pt-[clamp(24px,3vw,44px)]!">
        <div className="mx-auto max-w-[820px]">
          <ArticleCover cover={article.cover} alt={alt} large className="mb-10 block w-full rounded-panel" />
          {/* cleanHtml leaves only simple text formatting, so no script can run here. */}
          <div className="article max-w-[68ch]" dangerouslySetInnerHTML={{ __html: cleanHtml(article.body) }} />
          {tags.length > 0 && (
            <ul aria-label="Tags" className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag}><Badge>{tag}</Badge></li>
              ))}
            </ul>
          )}
          {others.length > 0 && (
            <>
              <h2 className="mb-6 mt-16 text-[28px]">Read next</h2>
              <div className="grid grid-cols-2 gap-7 max-[600px]:grid-cols-1">
                {others.map((item) => (
                  <ArticleCard key={item.slug} article={item} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
