import C2ABanner from "../Components/blocks/C2ABanner";
import { getPayload } from "payload";

import config from "@payload-config";
import ReviewsReel from "../Components/blocks/ReviewsReel";
import ArticlesReel from "../Components/blocks/ArticlesReelBlock";
import EventsBlock from "../Components/blocks/EventsBockComponent";

export default async function HomePage() {
  const payload = await getPayload({ config });
  const page = await payload.findGlobal({
    slug: "landing-page",
    depth: 2,
  });

  if (!page || !page.layout) {
    throw new Error("Kunne ikke hente siden");
  }

  const blocks = page.layout;

  return (
    <main className="page ">
      {blocks.map((block) => {
        switch (block.blockType) {
          case "call-to-action-block": {
            return (
              <C2ABanner
                key={block.id}
                title={block.title}
                text={block.text}
                event={block.eventLink}
                image={block.image}
                variation={block.variation}
              ></C2ABanner>
            );
          }
          case "anmeldelser-reel": {
            const reviews = block.reviews.filter(
              (review) => typeof review === "object" && review !== null,
            );
            return (
              <ReviewsReel
                reviews={reviews}
                heading={block.heading}
                key={block.id}
                variation={block.variation}
              />
            );
          }
          case "artikler-reel": {
            const articles = block.articles.filter(
              (article) => typeof article === "object" && article !== null,
            );
            return (
              <ArticlesReel
                heading={block.heading}
                key={block.id}
                articles={articles}
                variation={block.variation}
              />
            );
          }
          case "filmkvelder-blokk": {
            return (
              <EventsBlock
                eventsBlock={block}
                key={block.id}
                variation={block.variation}
              />
            );
          }
        }
      })}
    </main>
  );
}
