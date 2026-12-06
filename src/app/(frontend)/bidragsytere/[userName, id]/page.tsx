import Image from "next/image";
import { getPayload } from "payload";
import config from "@payload-config";
import { log } from "console";
import formatDate from "@/app/ts/formatDate";
import ArticleCard from "@/app/Components/ArticleCard";
import ReviewCard from "@/app/Components/ReviewCard";
import MovieNightCard from "@/app/Components/MovieNightCard";

export type BidragsyterPageProps = {
  params: Promise<{ userName: string; id: number }>;
};

export default async function BidragsyterPage({
  params,
}: BidragsyterPageProps) {
  const { userName, id } = await params;
  log(id);
  async function getUser() {
    try {
      const payload = getPayload({ config });
      const user = (await payload).findByID({
        collection: "users",
        id: id,
        depth: 2,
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
          <section className="authorPageHeader">
            {typeof user.profileImage === "object" && user.profileImage?.url ? (
              <Image
                className="authorPage--image"
                src={user.profileImage.url}
                alt={user.profileImage.alt}
                width={150}
                height={150}
              />
            ) : (
              <></>
            )}
            <h1>{user.username}</h1>
            <p>Ble med: {formatDate(user.createdAt)}</p>
          </section>
          <section>
            <h2>Artikler skrevet:</h2>
            <div className="grid">
              {user.articles?.docs?.map((article) =>
                typeof article !== "number" &&
                typeof article !== "undefined" ? (
                  <ArticleCard article={article} key={article.id} />
                ) : (
                  <p>{user.username} har ikke skrevet noen artikler ennå.</p>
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
                  <p>{user.username} har ikke skrevet noen anmeldelser ennå.</p>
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
                  <p>{user.username} har ikke holdt noen filmkvelder ennå.</p>
                ),
              )}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
