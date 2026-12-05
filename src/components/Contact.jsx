import { useState } from "react";
import { site } from "../data/site.js";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Have something in mind? Let's talk.</h2>
      <a className="contact__mail" href={`mailto:${site.email}`}>{site.email}</a>
      <div className="contact__row">
        <button type="button" className="btn btn--accent" onClick={copy}>Copy email</button>
        <span role="status" className="contact__status">{copied ? "Copied" : ""}</span>
        <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <p className="contact__foot">© {new Date().getFullYear()} {site.name}</p>
    </section>
  );
}
