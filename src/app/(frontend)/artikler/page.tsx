import { getPayload } from "payload";
import config from "@payload-config";

import PageHeader from "@/app/Components/PageHeader";
import Pagination from "@/app/Components/Pagination";
import PageC2ABlock from "@/app/Components/blocks/PageC2ABlock";
import ArticleCard from "@/app/Components/ArticleCard";
import Sort from "../../Components/Sort";

export type ArtiklerPageProps = {
  searchParams: Promise<{ sort?: string }>;
};

export default async function ArtiklerPage({
  searchParams,
}: ArtiklerPageProps) {
  const { sort } = await searchParams;

  const payload = await getPayload({ config });
  const page = await payload.findGlobal({ slug: "artikler-side" });
  const articlesData = await payload.find({
    collection: "artikler",
    limit: 10,
    page: 1,
    sort: `${sort}`,
  });

  const collection = articlesData.docs;

  if (!page || !page.pageBlocks) {
    throw new Error("Kunne ikke hente siden nå. Beklager det :(");
  }

  const blocks = page.pageBlocks;

  return (
    <main className="page container">
      <PageHeader title={page.title} subtitle={page.subtitle} />

      {blocks.map((block) => {
        switch (block.blockType) {
          case "article-c2a-block": {
            return (
              <PageC2ABlock
                typeOfPage="artikler"
                title={block.title}
                text={page.subtitle}
                link={block.articleLink}
                image={block.image}
                key={block.id}
                variation={block.variation}
              />
            );
          }
        }
      })}
      <section>
        <h3>Alle artikler</h3>
        <Sort />
        <div className="grid">
          {collection.map((article) => (
            <ArticleCard article={article} key={article.id} />
          ))}
        </div>
      </section>
      <Pagination
        sideType="artikler"
        hasNextPage={articlesData.hasNextPage}
        hasPrevPage={articlesData.hasPrevPage}
        nextPage={articlesData.nextPage}
        prevPage={articlesData.prevPage}
        pageNumber={articlesData.page}
        totalPages={articlesData.totalPages}
      />
    </main>
  );
}
