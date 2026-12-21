import { useEffect, useState } from "react";
import { navLinks, profile } from "../data/portfolioData";
import { ThemeButton } from "./ExperienceUI";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Navbar({ activeId, onCommand }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <nav className="container navbar__inner" aria-label="Primary">
        <a className="navbar__brand" href="#top" onClick={closeMenu} aria-label={`${profile.name} – back to top`}>
          <span className="navbar__logo" aria-hidden="true">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </a>

        <div className="nav-tools"><button className="utility-button command-trigger" onClick={onCommand} aria-label="Open quick navigation">⌘ K</button><ThemeButton />
        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="primary-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button></div>

        <ul id="primary-menu" className={`navbar__links ${open ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                className="navbar__link"
                href={`#${link.id}`}
                aria-current={activeId === link.id ? "location" : undefined}
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="btn btn--primary btn--sm navbar__cta"
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              onClick={closeMenu}
            >
              Résumé
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}