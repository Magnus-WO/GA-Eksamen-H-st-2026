import PageC2ABlock from "@/app/Components/blocks/PageC2ABlock";
import { getPayload } from "payload";
import config from "@payload-config";
import PageHeader from "@/app/Components/PageHeader";
import MovieNightCard from "@/app/Components/MovieNightCard";
import Pagination from "@/app/Components/Pagination";

export default async function FilmkvelderPage() {
  const payload = await getPayload({ config });
  const movieNightsData = await payload.find({
    collection: "filmkvelder",
    limit: 9,
    page: 1,
  });
  const page = await payload.findGlobal({ slug: "filmkvelder-side" });
  const collection = movieNightsData.docs;
  if (!page || !page.pageBlocks) {
    throw new Error("Kunne ikke hente siden. Prøv igjen senere");
  }

  const blocks = page.pageBlocks;

  return (
    <main className="page container">
      <PageHeader title={page.title} subtitle={page.subtitle} />

      {blocks.map((block) => {
        switch (block.blockType) {
          case "call-to-action-block": {
            return (
              <PageC2ABlock
                title={block.title}
                text={block.text}
                link={block.eventLink}
                image={block.image}
                variation={block.variation}
                typeOfPage={`filmkvelder`}
                key={block.id}
              />
            );
          }
        }
      })}
      <section>
        <h2>Alle filmkvelder</h2>
        <div className="grid">
          {collection.map((movieNight) => {
            return (
              <MovieNightCard movieNight={movieNight} key={movieNight.id} />
            );
          })}
        </div>
      </section>
      <Pagination
        sideType="filmkvelder"
        pageNumber={movieNightsData.page}
        hasNextPage={movieNightsData.hasNextPage}
        hasPrevPage={movieNightsData.hasPrevPage}
        prevPage={movieNightsData.prevPage}
        nextPage={movieNightsData.nextPage}
        totalPages={movieNightsData.totalPages}
      />
    </main>
  );
}
