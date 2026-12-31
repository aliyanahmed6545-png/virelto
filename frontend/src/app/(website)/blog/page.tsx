import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArticleList } from "@/components/website/blog/ArticleList";
import { PageHeader } from "@/components/website/PageHeader";
import { getArticles, getTexts } from "@/lib/data/site";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata("Blog", (await getTexts("pages")).blogText, "/blog");
}

export default async function BlogPage() {
  const [articles, texts] = await Promise.all([getArticles(), getTexts("pages")]);
  return (
    <>
      <PageHeader icon="blog" name="Blog" title={texts.blogTitle} text={texts.blogText} />
      <section className="band pt-[clamp(24px,3vw,44px)]!">
        <Container>
          {articles.some((article) => article.isSample) && (
            <p className="mb-5 text-muted">Sample articles, to show the layout.</p>
          )}
          {articles.length === 0 ? (
            <EmptyState icon="blog" title="No articles yet" text="New articles will appear here." />
          ) : (
            <ArticleList articles={articles.map(({ slug, title, excerpt, cover, category }) => ({ slug, title, excerpt, cover, category }))} />
          )}
        </Container>
      </section>
    </>
  );
}
