import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import SignUpForm from "@/app/Components/Form";
import { RichText } from "@payloadcms/richtext-lexical/react";
import formatDate from "@/app/ts/formatDate";
import Link from "next/link";

export type FilmkveldPageProps = {
  params: Promise<{ id: string }>;
};

export default async function FilmkveldPage({ params }: FilmkveldPageProps) {
  const { id } = await params;

  async function getMovieNight() {
    try {
      const payload = await getPayload({ config });
      const movieNight = await payload.findByID({
        collection: "filmkvelder",
        id: Number(id),
      });

      return movieNight;
    } catch (error) {
      return undefined;
    }
  }

  const movieNight = await getMovieNight();

  return (
    <main className="page container DetailsPage">
      {typeof movieNight === "undefined" && (
        <p>Kunne ikke hente arrangementet nå, prøv igjen senere</p>
      )}
      {typeof movieNight === "object" && (
        <>
          <section className="detailsPageHeader">
            <div>
              <article>
                <h1>{movieNight.title}</h1>
                <ul>
                  <li>
                    Klokkeslett: <span>{movieNight.eventTime}</span>
                  </li>
                  <li>
                    Dato: <span>{formatDate(movieNight.eventDate)}</span>
                  </li>
                  <li>
                    Adresse: <span>{movieNight.eventAddress}</span>
                  </li>
                  <li>
                    Aldersgrense: <span>{movieNight.eventAge}</span>
                  </li>
                </ul>
              </article>
              <SignUpForm eventId={movieNight.id} />
            </div>
            {typeof movieNight.eventImage === "object" &&
            movieNight.eventImage?.url ? (
              <Image
                src={movieNight.eventImage.url}
                alt={movieNight.eventImage.alt}
                width={300}
                height={400}
              ></Image>
            ) : (
              <p>
                Beklager, vi kunne ikke hentet bildet for filmkvelden akkurat
                nå. Vennligst prøv igjen senere
              </p>
            )}
          </section>
          <section>
            <h2>Informasjon</h2>
            <RichText data={movieNight.eventInfo} />
          </section>
          {typeof movieNight.eventCreatedBy !== "number" && (
            <p>
              Skrevet av:{" "}
              <span>
                <Link href={`/bidragsytere/${movieNight.eventCreatedBy.id}`}>
                  {movieNight.eventCreatedBy.firstName}{" "}
                  {movieNight.eventCreatedBy.lastName}
                </Link>
              </span>
            </p>
          )}
        </>
      )}
    </main>
  );
}
