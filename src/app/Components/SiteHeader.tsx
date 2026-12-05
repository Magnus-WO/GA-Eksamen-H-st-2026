import Link from "next/link";

export default function SiteHeader() {
  return (
    <>
      <header className="Header ">
        <div className="header-top container">
          <p>Filmen er slutt.</p>
          <Link href={`/`} className="site-heading-link" title="Gå til forside">
            <h1 className="site-header">FILMKLUBBEN RULLETEKST</h1>
          </Link>
          <p>Samtalen begynner.</p>
        </div>
      </header>
      <nav className="navbar container">
        <input type="checkbox" id="navigation" />
        <label htmlFor="navigation" className="hamburger">
          <span></span>
        </label>
        <ul className="navlinks">
          <li className="homePageLink">
            <Link href={`/`}>Forside</Link>
          </li>
          <li>
            <Link href={`/anmeldelser`}>Anmeldelser</Link>
          </li>
          <li>
            <Link href={`/artikler`}>Artikler</Link>
          </li>
          <li>
            <Link href={`/filmkvelder`}>Filmkvelder</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
