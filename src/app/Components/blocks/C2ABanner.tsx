import Link from "next/link";
import Image from "next/image";
import type { Filmkvelder, Media } from "@/payload-types";

export type C2AProps = {
  title: string;
  text: string;
  event: Filmkvelder | number;
  image: Media | number;
  variation?: ("--green" | "--grey" | "--orange" | "--black") | null;
};

export default function C2ABanner({
  title,
  text,
  event,
  image,
  variation,
}: C2AProps) {
  return (
    <div className={`C2ABanner-container block block${variation}`}>
      <article className="C2ABanner container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
          {typeof event !== "number" ? (
            <Link
              href={`/filmkvelder/${event.id}`}
              className="Button"
              title={`Gå til ${event.eventName}`}
            >
              Gå til filmkveld
            </Link>
          ) : (
            <p>Kunne ikke hente linken</p>
          )}
        </div>
        {typeof image !== "number" &&
          typeof image === "object" &&
          image.url && (
            <Image
              src={image.url}
              alt={image.alt}
              width={300}
              height={300}
              className="C2AImage"
            ></Image>
          )}
      </article>
    </div>
  );
}
