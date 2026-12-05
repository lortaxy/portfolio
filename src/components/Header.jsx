import { useEffect, useState } from "react";
import { site } from "../data/site.js";

const links = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <a className="header__name" href="#top" onClick={() => setOpen(false)}>{site.name}</a>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="main-nav" aria-label="Main" className={open ? "open" : ""}>
        <ul>
          {links.map(([label, href]) => (
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
