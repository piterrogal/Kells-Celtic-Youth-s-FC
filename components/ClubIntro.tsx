import { siteData } from "@/app/site-data";

export function ClubIntro() {
  return (
    <section className="section-space" id="club">
      <div className="section-shell intro-grid">
        <div>
          <div className="section-heading">
            <span className="section-heading__kicker">{siteData.intro.kicker}</span>
            <h2>
              Local football, <span>clear club details.</span>
            </h2>
            <p>{siteData.intro.body}</p>
          </div>

          <div className="intro-list card">
            <div>
              <strong>Club name</strong>
              <span>{siteData.name}</span>
            </div>
            <div>
              <strong>Ground</strong>
              <span>{siteData.address}</span>
            </div>
            <div>
              <strong>Contact</strong>
              <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
            </div>
            <div>
              <strong>Online</strong>
              <span>Facebook, Instagram and Clubforce</span>
            </div>
          </div>
        </div>

        <div className="intro-photo card">
          <img src="/images/action.jpg" alt="Young football player moving with the ball during a match" />
        </div>
      </div>
    </section>
  );
}
