import { siteData } from "@/app/site-data";

export function Header() {
  return (
    <header className="header">
      <div className="section-shell header__inner">
        <a className="brand" href="#top" aria-label={`${siteData.name} home`}>
          <span className="brand__mark">KC</span>
          <span>
            <strong>{siteData.shortName}</strong>
            <small>Youths FC</small>
          </span>
        </a>

        <nav className="header__nav" aria-label="Primary navigation">
          <a href="#club">Club</a>
          <a href="#contact">Contact</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="header__actions">
          <a className="header__link" href={siteData.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a className="btn btn--primary" href={`mailto:${siteData.email}`}>
            Email Club
          </a>
        </div>
      </div>
    </header>
  );
}
