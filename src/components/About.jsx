import { site } from "../data/site.js";

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about__photo">
        {site.photo ? (
          <img src={site.photo} alt={`Portrait of ${site.name}`} width="480" height="600" loading="lazy" />
        ) : (
          <div className="about__placeholder" role="img" aria-label="Profile picture placeholder">
            {site.firstName[0]}{site.lastName[0]}
          </div>
        )}
      </div>
      <div className="about__text">
        <h2 id="about-title">A bit about me</h2>
        {site.about.map((p) => <p key={p}>{p}</p>)}
        <dl className="facts">
          {site.facts.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
