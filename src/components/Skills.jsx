import { site } from "../data/site.js";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="big">Tools I reach for</h2>
      <div className="skills">
        {Object.entries(site.skills).map(([group, items]) => (
          <div className="skills__group" key={group}>
            <h3>{group}</h3>
            <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
