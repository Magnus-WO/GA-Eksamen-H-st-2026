import { getPayload } from "payload";
import config from "@payload-config";
import Image from "next/image";
import { log } from "console";
import { RichText } from "@payloadcms/richtext-lexical/react";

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
                <h1>{movieNight.eventName}</h1>
                <ul>
                  <li>
                    Klokkeslett: <span>{movieNight.eventTime}</span>
                  </li>
                  <li>
                    Dato: <span>{movieNight.eventDate}</span>
                  </li>
                  <li>
                    Adresse: <span>{movieNight.eventAddress}</span>
                  </li>
                </ul>
              </article>
              {/* Skal være komponent! */}
              <form action="">
                <fieldset>
                  <legend>Påmelding:</legend>
                  <label>
                    {" "}
                    Fullt navn:
                    <input type="text" required />
                  </label>
                  <label>
                    Alder:
                    <input type="number" required min={0} />
                  </label>
                  <label>
                    Epost:
                    <input type="email" required />
                  </label>
                </fieldset>
              </form>
              {/* Skal være komponent! */}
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
            <p>Opprettet av: {movieNight.eventCreatedBy.username}</p>
          )}
        </>
      )}
    </main>
  );
}
