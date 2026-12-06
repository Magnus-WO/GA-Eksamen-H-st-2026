import { getPayload } from "payload";
import config from "@payload-config";

import Image from "next/image";
import Link from "next/link";
import { RichText } from "@payloadcms/richtext-lexical/react";
import formatDate from "@/app/ts/formatDate";

export type ArtikkelPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ArtikkelPage({ params }: ArtikkelPageProps) {
  const { id } = await params;

  async function getArticle() {
    try {
      const payload = await getPayload({ config });

      const article = await payload.findByID({
        collection: "artikler",
        id: id,
      });

      return article;
    } catch (error) {
      return undefined;
    }
  }

  const article = await getArticle();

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
                <p>
                  Skrevet av:{" "}
                  <span>
                    <Link href={`/bidragsytere/${article.createdBy.id}`}>
                      {article.createdBy.firstName} {article.createdBy.lastName}
                    </Link>
                  </span>
                </p>
              </>
            )}
            <p>
              Sist oppdatert: <span>{formatDate(article.updatedAt)}</span>
            </p>
            <p>
              Publisert: <span>{formatDate(article.createdAt)}</span>
            </p>
          </section>
        </>
      )}
    </main>
  );
}
