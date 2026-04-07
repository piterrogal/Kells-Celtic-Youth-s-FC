import { siteData } from "@/app/site-data";

export function Faq() {
  return (
    <section className="section-space" id="faq">
      <div className="section-shell faq-layout">
        <div className="section-heading">
          <span className="section-heading__kicker">FAQ</span>
          <h2>
            Club details at a <span>glance.</span>
          </h2>
          <p>
            A quick way to find the essentials before you get in touch or head to the ground.
          </p>
        </div>

        <div className="faq-list">
          {siteData.faq.map((item) => (
            <details className="faq-item card" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
