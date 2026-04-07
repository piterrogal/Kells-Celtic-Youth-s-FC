import { siteData } from "@/app/site-data";

export function ContactSection() {
  return (
    <section className="section-space" id="contact">
      <div className="section-shell contact-grid">
        <div className="contact-copy">
          <div className="section-heading">
            <span className="section-heading__kicker">Contact & location</span>
            <h2>
              Reach the club and find <span>The Grange.</span>
            </h2>
            <p>
              Use the club email for enquiries, follow the official social pages for updates, or open the map before you travel.
            </p>
          </div>

          <div className="contact-card card">
            <div>
              <strong>Email</strong>
              <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
            </div>
            <div>
              <strong>Ground</strong>
              <span>{siteData.address}</span>
            </div>
            <div>
              <strong>Official pages</strong>
              <span>
                <a href={siteData.facebook} target="_blank" rel="noreferrer">Facebook</a>
                {" · "}
                <a href={siteData.instagram} target="_blank" rel="noreferrer">Instagram</a>
                {" · "}
                <a href={siteData.clubforce} target="_blank" rel="noreferrer">Clubforce</a>
              </span>
            </div>
          </div>

          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${siteData.email}`}>
              Email the Club
            </a>
            <a className="btn btn--ghost" href={siteData.mapLink} target="_blank" rel="noreferrer">
              Open Directions
            </a>
          </div>
        </div>

        <div className="map-wrap card" aria-label="Map showing the club location">
          <iframe
            title={`${siteData.name} map`}
            src={siteData.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
