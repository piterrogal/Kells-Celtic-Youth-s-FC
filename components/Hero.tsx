import { siteData } from "@/app/site-data";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <img src="/images/hero.jpg" alt="Youth football coaching session on a sunny pitch" />
        <div className="hero__overlay" />
        <div className="grid-lines" />
      </div>

      <div className="section-shell hero__content">
        <div className="hero__copy">
          <span className="hero__eyebrow">{siteData.hero.eyebrow}</span>
          <h1>{siteData.hero.title}</h1>
          <p>{siteData.hero.description}</p>

          <div className="btn-row">
            <a className="btn btn--primary" href={siteData.hero.primaryCta.href}>
              {siteData.hero.primaryCta.label}
            </a>
            <a
              className="btn btn--ghost"
              href={siteData.hero.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
            >
              {siteData.hero.secondaryCta.label}
            </a>
          </div>

          <div className="stat-pills hero__pills">
            <span className="stat-pill">
              <span className="stat-pill__dot" />
              {siteData.locationLabel}
            </span>
            <span className="stat-pill">
              <span className="stat-pill__dot" />
              Email contact available
            </span>
            <span className="stat-pill">
              <span className="stat-pill__dot" />
              Facebook & Instagram
            </span>
          </div>
        </div>

        <aside className="hero__panel card">
          <p className="hero__panel-label">Club details</p>
          <div className="hero__panel-group">
            <span className="hero__panel-title">Ground</span>
            <span>{siteData.address}</span>
          </div>
          <div className="hero__panel-group">
            <span className="hero__panel-title">Email</span>
            <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
          </div>
          <div className="hero__panel-group">
            <span className="hero__panel-title">Follow</span>
            <div className="hero__panel-links">
              <a href={siteData.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={siteData.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={siteData.clubforce} target="_blank" rel="noreferrer">
                Clubforce
              </a>
            </div>
          </div>
          <a className="btn btn--primary hero__panel-btn" href={siteData.mapLink} target="_blank" rel="noreferrer">
            Open Directions
          </a>
        </aside>
      </div>
    </section>
  );
}
