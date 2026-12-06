import Image from "next/image";
import { getPayload } from "payload";
import config from "@payload-config";

import formatDate from "@/app/ts/formatDate";
import ArticleCard from "@/app/Components/ArticleCard";
import ReviewCard from "@/app/Components/ReviewCard";
import MovieNightCard from "@/app/Components/MovieNightCard";

export type BidragsyterPageProps = {
  params: Promise<{ id: number }>;
};

export default async function BidragsyterPage({
  params,
}: BidragsyterPageProps) {
  const { id } = await params;
  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }

  async function getUser() {
    try {
      const payload = await getPayload({ config });
      const user = await payload.findByID({
        collection: "users",
        id: id,
        depth: 3,
      });
      return user;
    } catch (error) {
      return undefined;
    }
  }

  const user = await getUser();

  return (
    <main className="page container UserPage">
      {typeof user === "undefined" && (
        <p>Kunne ikke hente bidragsyteren akkurat nå, prøv igjen senere</p>
      )}
      {typeof user === "object" && (
        <>
          <section className="userPageHeader">
            {typeof user.profileImage === "object" && user.profileImage?.url ? (
              <Image
                src={user.profileImage.url}
                alt={user.profileImage.alt}
                width={150}
                height={150}
              />
            ) : (
              <></>
            )}
            <h1>{user.firstName}</h1>
            <p>Medlem siden: {formatDate(user.createdAt)}</p>
          </section>
          <section>
            <h2>Artikler skrevet:</h2>
            <div className="grid">
              {user.articles?.docs?.map((article) =>
                typeof article !== "number" &&
                typeof article !== "undefined" ? (
                  <ArticleCard article={article} key={article.id} />
                ) : (
                  <p>{user.firstName} har ikke skrevet noen artikler ennå.</p>
                ),
              )}
            </div>
          </section>
          <section>
            <h2>Anmeldelser skrevet:</h2>
            <div className="grid">
              {user.reviews?.docs?.map((review) =>
                typeof review !== "number" && typeof review !== "undefined" ? (
                  <ReviewCard review={review} key={review.id} />
                ) : (
                  <p>
                    {user.firstName} har ikke skrevet noen anmeldelser ennå.
                  </p>
                ),
              )}
            </div>
          </section>
          <section>
            <h2>Filmkvelder holdt:</h2>
            <div className="grid">
              {user.events?.docs?.map((event) =>
                typeof event !== "number" && typeof event !== "undefined" ? (
                  <MovieNightCard movieNight={event} key={event.id} />
                ) : (
                  <p>{user.firstName} har ikke holdt noen filmkvelder ennå.</p>
                ),
              )}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
