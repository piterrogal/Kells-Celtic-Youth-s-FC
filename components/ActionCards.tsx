import { siteData } from "@/app/site-data";

export function ActionCards() {
  return (
    <section className="section-space cards-section">
      <div className="section-shell">
        <div className="section-heading cards-section__heading">
          <span className="section-heading__kicker">Useful links</span>
          <h2>
            Everything you need to <span>get in touch.</span>
          </h2>
        </div>

        <div className="cards-grid">
          {siteData.cards.map((card) => (
            <article className="feature-card card" key={card.title}>
              <div className="feature-card__image-wrap">
                <img src={card.image} alt={card.title} className="feature-card__image" />
                <span className="feature-card__badge">{card.badge}</span>
              </div>
              <div className="feature-card__body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a href={card.actionHref} target={card.actionHref.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {card.actionLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
