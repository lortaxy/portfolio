import { useState } from "react";
import { projects } from "../data/projects.js";

function Preview({ project }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="preview" style={{ "--tint": project.color }}>
      {project.image && !failed ? (
        <img src={`${import.meta.env.BASE_URL}${project.image.replace(/^\//, "")}`} alt={`Screenshot of ${project.title}`} width="800" height="600" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className={`preview__art preview__art--${project.shape}`} aria-hidden="true">
          <span>{project.title[0]}</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title" className="big">Selected work</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <article key={p.id} className={`project ${i % 2 ? "project--flip" : ""}`}>
            <Preview project={p} />
            <div className="project__body">
              <p className="project__year">{[p.repo, p.year].filter(Boolean).join(" · ")}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              {p.highlights && (
                <ul className="highlights">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              )}
              {p.tech.length > 0 && (
                <ul className="tags" aria-label="Technologies">
                  {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
              <p className="project__links">
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  GitHub<span className="sr"> repository for {p.title} (opens in a new tab)</span>
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer">
                    Live demo<span className="sr"> of {p.title} (opens in a new tab)</span>
                  </a>
                )}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
