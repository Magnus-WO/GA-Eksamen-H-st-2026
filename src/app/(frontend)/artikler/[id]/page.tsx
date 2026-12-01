import { getPayload } from "payload";
import config from "@payload-config";
import { log } from "console";
import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";

export type ArtikkelPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArtikkelPage({ params }: ArtikkelPageProps) {
  const { id } = await params;

  async function getArticle() {
    try {
      const payload = await getPayload({ config });

      let article = await payload.findByID({
        collection: "artikler",
        id: id,
      });

      return article;
    } catch (error) {
      return undefined;
    }
  }
  log(await getArticle());

  const article = await getArticle();
  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("nb-NO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "Europe/Oslo",
    });
  }

  return (
    <main className="page container DetailsPage">
      {typeof (await getArticle()) === "undefined" && (
        <p>Kunne ikke hente artikkelen nå</p>
      )}
      {typeof article === "object" && (
        <>
          <section className="detailsPageHeader">
            <div className="title-container">
              <h1>{article.title}</h1>
              <p>{article.subtitle}</p>
            </div>
            {typeof article.mainImage === "object" && article.mainImage?.url ? (
              <Image
                src={article.mainImage.url}
                alt={article.mainImage.alt}
                width={300}
                height={400}
              />
            ) : (
              <p>
                Beklager, vi kunne ikke hente bildet for artikkelen akkurat nå.
                Vennligst prøv igjen senere
              </p>
            )}
          </section>
          <RichText data={article.content} />
          <section className="authorInfo">
            {typeof article.createdBy !== "number" && (
              <>
                <p>Skrevet av: {article.createdBy.username}</p>
              </>
            )}
            <p>Sist oppdatert: {formatDate(article.updatedAt)}</p>
            <p>Publisert: {formatDate(article.createdAt)}</p>
          </section>
        </>
      )}
    </main>
  );
}
