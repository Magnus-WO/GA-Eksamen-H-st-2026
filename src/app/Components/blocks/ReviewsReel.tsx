import { type Anmeldelser } from "@/payload-types";

import Link from "next/link";
import ReviewCard from "../ReviewCard";

export type ReviewsReelProps = {
  reviews: Anmeldelser[];
  heading: string;
  variation?: ("--green" | "--grey" | "--orange" | "--black") | null;
};

export default function ReviewsReel({
  reviews,
  heading,
  variation,
}: ReviewsReelProps) {
  return (
    <div className={`reviewsReel-bg block block${variation}`}>
      <section className="ReviewsReel-container container">
        <h2>
          <Link href={`/anmeldelser`} title="Se alle anmeldelser">
            {heading}
          </Link>
        </h2>
        {typeof reviews !== "number" && (
          //
          <div className="reel">
            {reviews.map((review: Anmeldelser) => (
              <ReviewCard review={review} key={review.id} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
