import { siteData } from "@/app/site-data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer__inner">
        <div>
          <strong>{siteData.name}</strong>
          <p>{siteData.tagline}</p>
        </div>
        <div className="footer__links">
          <a href={siteData.facebook} target="_blank" rel="noreferrer">Facebook</a>
          <a href={siteData.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={`mailto:${siteData.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
