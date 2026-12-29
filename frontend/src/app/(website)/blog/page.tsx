import { Container } from "@/components/ui/Container";
import { ArticleList } from "@/components/website/blog/ArticleList";
import { PageHeader } from "@/components/website/PageHeader";
import { getArticles } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

const TEXT = "Short, practical articles about dialers, lists and phone lines.";

export const metadata = pageMetadata("Blog", TEXT, "/blog");

export default async function BlogPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHeader icon="blog" name="Blog" title="From the blog" text={TEXT} />
      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {articles.some((article) => article.isSample) && (
            <p className="mb-5 text-muted">Sample articles, to show the layout.</p>
          )}
          <ArticleList articles={articles} />
        </Container>
      </section>
    </>
  );
}
