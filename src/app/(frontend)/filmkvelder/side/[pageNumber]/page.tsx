import { getPayload } from "payload";
import config from "@payload-config";
import PageHeader from "@/app/Components/PageHeader";
import MovieNightCard from "@/app/Components/MovieNightCard";
import TooManyPagesError from "@/app/Components/TooManyPagesError";
import Pagination from "@/app/Components/Pagination";

export type PaginatedFilmkvelderPageProps = {
  params: Promise<{ pageNumber: string }>;
};

export default async function FilmkvelderPage({
  params,
}: PaginatedFilmkvelderPageProps) {
  const { pageNumber } = await params;

  const payload = await getPayload({ config });
  const movieNightsData = await payload.find({
    collection: "filmkvelder",
    limit: 9,
    page: Number(pageNumber),
  });
  const page = await payload.findGlobal({ slug: "filmkvelder-side" });

  const collection = movieNightsData.docs;

  if (!page || !page.pageBlocks) {
    throw new Error("Kunne ikke hente siden. Prøv igjen senere");
  }

  return (
    <main className="page container">
      <PageHeader title={page.title} subtitle={page.subtitle} />
      {Number(pageNumber) > movieNightsData.totalPages && (
        <TooManyPagesError collectionName="filmkvelder" />
      )}
      <section className="grid">
        {collection.map((movieNight) => {
          return <MovieNightCard movieNight={movieNight} key={movieNight.id} />;
        })}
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
