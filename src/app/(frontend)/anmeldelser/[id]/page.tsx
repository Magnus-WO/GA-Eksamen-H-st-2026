import { getPayload } from "payload";
import config from "@payload-config";

import Image from "next/image";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import formatDate from "@/app/ts/formatDate";

export type AnmeldelsePageProps = {
  params: Promise<{ id: string }>;
};

export default async function AnmeldelsePage({ params }: AnmeldelsePageProps) {
  const { id } = await params;

  async function getReview() {
    try {
      const payload = await getPayload({ config });
      const review = await payload.findByID({
        collection: "anmeldelser",
        id: id,
      });
      return review;
    } catch (error) {
      return undefined;
    }
  }
  const review = await getReview();
  const directors = review?.quickFacts.director;
  const writers = review?.quickFacts.writer;

  function createDice(number: number) {
    let diceElements = [];
    for (let i = 0; i < number; i++) {
      diceElements.push(<span className="dicePip" key={i}></span>);
    }
    return diceElements;
  }

  return (
    <main className="page container DetailsPage">
      {typeof (await getReview()) === "undefined" && (
        <p>Kunne ikke hente anmeldelsen nå, prøv igjen senere.</p>
      )}
      {typeof review === "object" && (
        <>
          <section className="detailsPageHeader">
            <div className="title-container">
              <h1>{review.title}</h1>
              <p>{review.quote}</p>
              <div className="quickFacts">
                <p>Raske fakta:</p>
                <ul className="quickFacts-list">
                  <li>
                    <span>Terningkast:</span>{" "}
                    <div className="Dice">
                      <div className="diceFace">
                        {createDice(review.quickFacts.score)}
                      </div>
                    </div>
                  </li>
                  <li>
                    <span>Hovedroller:</span> {review.quickFacts.leadingRoles}
                  </li>

                  <li>
                    <ul>
                      {" "}
                      <span>Regissert av:</span>
                      {typeof directors !== "undefined" &&
                        directors.map(
                          (director) =>
                            typeof director !== "number" && (
                              <li key={director.id}>{director.directorName}</li>
                            ),
                        )}
                    </ul>
                  </li>
                  <li>
                    <ul>
                      <span>Skrevet av:</span>
                      {typeof writers !== "undefined" &&
                        writers.map(
                          (writer) =>
                            typeof writer !== "number" && (
                              <li key={writer.id}>{writer.writerName}</li>
                            ),
                        )}
                    </ul>
                  </li>
                  <li>
                    <span>Lengde:</span> {review.quickFacts.filmLength}
                  </li>
                  <li>
                    <span>Aldersgrense:</span> {review.quickFacts.age} år
                  </li>
                </ul>
              </div>
            </div>

            {typeof review.mainImage === "object" && review.mainImage?.url ? (
              <Image
                src={review.mainImage.url}
                alt={review.mainImage.alt}
                width={400}
                height={500}
              />
            ) : (
              <p>
                Beklager, vi kunne ikke hente bildet. Vennligst prøv igjen
                senere
              </p>
            )}
          </section>
          <RichText data={review.mainText} className="RichText" />
          <section className="authorInfo">
            {typeof review.writtenBy !== "number" && (
              <>
                <p>
                  Skrevet av:{" "}
                  <span>
                    <Link href={`/bidragsytere/${review.writtenBy.id}`}>
                      {review.writtenBy.firstName} {review.writtenBy.lastName}
                    </Link>
                  </span>
                </p>
              </>
            )}
            <p>
              Sist oppdatert: <span>{formatDate(review.updatedAt)}</span>{" "}
            </p>
            <p>
              Publisert: <span>{formatDate(review.createdAt)}</span>
            </p>
          </section>
        </>
      )}
    </main>
  );
}
