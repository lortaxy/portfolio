import { useRef } from "react";
import { site } from "../data/site.js";

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const name = useRef(null);

  // The name's letterforms narrow and widen as the pointer moves across the page.
  const onMove = (e) => {
    if (reduceMotion() || !name.current) return;
    const ratio = e.clientX / window.innerWidth;
    name.current.style.setProperty("--wdth", String(75 + 25 * ratio));
  };

  return (
    <section id="top" className="hero" onPointerMove={onMove}>
      <h1 className="hero__name" ref={name} aria-label={site.name}>
        <span className="line" aria-hidden="true"><span style={{ "--i": 0 }}>{site.firstName}</span></span>
        <span className="line" aria-hidden="true"><span style={{ "--i": 1 }}>{site.lastName}</span></span>
      </h1>
      <div className="hero__foot">
        <p className="hero__headline">{site.headline}</p>
        <p className="hero__intro">{site.role}. {site.intro}</p>
        <div className="hero__cta">
          <a className="btn btn--solid" href="#projects">See the projects</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
