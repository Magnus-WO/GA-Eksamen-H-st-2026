import { getPayload } from "payload";
import config from "@payload-config";

import PageC2ABlock from "@/app/Components/blocks/PageC2ABlock";
import ReviewCard from "@/app/Components/ReviewCard";
import PageHeader from "@/app/Components/PageHeader";
import Pagination from "@/app/Components/Pagination";
import Sort from "@/app/Components/Sort";

export type AnmeldelserPageProps = {
  searchParams: Promise<{ sort: string }>;
};

export default async function AnmeldelserPage({
  searchParams,
}: AnmeldelserPageProps) {
  const { sort } = await searchParams;

  const payload = await getPayload({ config });
  const reviewsData = await payload.find({
    collection: "anmeldelser",
    limit: 10,
    page: 1,
    sort: `${sort}`,
  });

  const collection = reviewsData.docs;

  const page = await payload.findGlobal({ slug: "anmeldelser-side" });

  if (!page || !page.pageBlocks) {
    throw new Error("Kunne ikke hente siden. Prøv igjen senere");
  }
  const blocks = page.pageBlocks;

  return (
    <main className="page container">
      <PageHeader title={page.title} subtitle={page.subtitle} />

      {blocks.map((block) => {
        switch (block.blockType) {
          case "new-review-block": {
            return (
              <PageC2ABlock
                typeOfPage="anmeldelser"
                title={block.title}
                text={block.text}
                link={block.review}
                image={block.image}
                key={block.id}
                variation={block.variation}
              />
            );
          }
        }
      })}
      <section>
        <h3>Alle anmeldelser</h3>
        <Sort />
        <div className="grid">
          {collection.map((review) => {
            return <ReviewCard review={review} key={review.id} />;
          })}
        </div>
      </section>
      <Pagination
        sideType="anmeldelser"
        pageNumber={reviewsData.page}
        hasNextPage={reviewsData.hasNextPage}
        hasPrevPage={reviewsData.hasPrevPage}
        prevPage={reviewsData.prevPage}
        nextPage={reviewsData.nextPage}
        totalPages={reviewsData.totalPages}
      />
    </main>
  );
}
