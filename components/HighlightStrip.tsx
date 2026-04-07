import { siteData } from "@/app/site-data";

export function HighlightStrip() {
  return (
    <section className="highlight-strip" aria-label="Club highlights">
      <div className="highlight-strip__track">
        {siteData.highlights.map((item) => (
          <span key={item} className="highlight-strip__item">
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
