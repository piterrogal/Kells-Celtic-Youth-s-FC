import { siteData } from "@/app/site-data";

export function WhyChoose() {
  return (
    <section className="section-space why-section">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-heading__kicker">Why the club stands out</span>
          <h2>
            A strong local football base in <span>Kells.</span>
          </h2>
        </div>

        <div className="reason-grid">
          {siteData.reasons.map((reason) => (
            <article className="reason-card card" key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
