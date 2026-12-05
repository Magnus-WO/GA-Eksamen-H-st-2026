import { log } from "console";
import Link from "next/link";

export type PaginationProps = {
  pageNumber?: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextPage: number | null | undefined;
  prevPage: number | null | undefined;
  totalPages: number;
  sideType: "artikler" | "anmeldelser" | "filmkvelder";
};

export default function Pagination({
  pageNumber,
  hasNextPage,
  hasPrevPage,
  nextPage,
  prevPage,
  totalPages,
  sideType,
}: PaginationProps) {
  log("forrige side er", prevPage);
  return (
    <nav className="Pagination">
      <div>
        {hasPrevPage && typeof prevPage === "number" && prevPage > 1 && (
          <Link href={`/${sideType}/side/${prevPage}`}>Forrige</Link>
        )}
        {hasPrevPage && typeof prevPage === "number" && prevPage === 1 && (
          <Link href={`/${sideType}`}>Forrige</Link>
        )}
      </div>
      {pageNumber && (
        <div>
          <p>
            {pageNumber}/{totalPages}
          </p>
        </div>
      )}
      <div>
        {hasNextPage && (
          <Link href={`/${sideType}/side/${nextPage}`}>Neste</Link>
        )}
      </div>
    </nav>
  );
}
