import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page container notFoundPage">
      <p>Siden du leter etter finnes ikke</p>
      <Link href={`/`}>Trykk her for å gå til hjemmesiden.</Link>
    </main>
  );
}
