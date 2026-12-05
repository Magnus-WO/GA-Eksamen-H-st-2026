import { Filmkvelder } from "@/payload-types";
import Link from "next/link";
import Image from "next/image";

export type MovieNightCardProps = {
  movieNight: Filmkvelder;
};

export default function MovieNightCard({ movieNight }: MovieNightCardProps) {
  return (
    <article className={`Card noise-texture`} key={movieNight.id}>
      {typeof movieNight.eventImage === "object" &&
        movieNight.eventImage?.url && (
          <Image
            src={movieNight.eventImage.url}
            alt={movieNight.eventImage.alt}
            width={300}
            height={300}
          />
        )}
      <div className="content">
        <h3>{movieNight.title}</h3>

        <Link
          href={`/filmkvelder/${movieNight.id}`}
          title={`Gå til ${movieNight.title}`}
          className="TertiaryBtn"
        >
          Gå til filmkveld
        </Link>
      </div>
    </article>
  );
}
