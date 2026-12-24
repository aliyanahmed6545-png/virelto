import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getArticles } from "@/lib/data/site";
import { ArticleCard } from "../blog/ArticleCard";

export async function BlogSection() {
  const articles = (await getArticles()).slice(0, 3);
  return (
    <section className="band bg-pale">
      <Container>
        <SectionHeading
          title="From the blog"
          text={articles.some((a) => a.isSample) ? "Sample articles, to show the layout." : undefined}
        />
        <Reveal className="grid grid-cols-3 gap-[clamp(18px,2.6vw,34px)] max-[860px]:grid-cols-1">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
