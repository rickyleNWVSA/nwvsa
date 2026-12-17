import { useState } from "react";
import { Link } from "react-router-dom";
import { messages } from "../../i18n/index.js";
import LanguageToggle from "../LanguageToggle/LanguageToggle.jsx";
import "./Navbar.css";

/*
 * Navbar — the site's top navigation bar.
 *
 * Link types used here, and why:
 *   - Logo + "Meet the Team" use <Link> because they point to ROUTES (pages).
 *     <Link> swaps pages client-side with no full reload.
 *   - The "Explore" dropdown groups the section links. Since the homepage's
 *     content moved onto dedicated pages, each item now points at the page +
 *     section where that content lives (e.g. "/about#goals"). They stay <a> on
 *     purpose so the browser navigates to the page and natively scrolls to the
 *     hash target.
 *
 * Below 1200px, .nav-links has no room to fit inline (eight links + logo +
 * language toggle + CTA need ~1180px in English, the longer of the two
 * languages), so a burger button reveals the same links in a full-width
 * dropdown instead. The language toggle stays in the bar at every width. Every page mounts its own
 * <Navbar/>, so `open` naturally resets to closed on each navigation — no
 * extra effect needed for that.
 */

const t = messages.common.nav;

const NAV_LINKS = [
  { to: "/about", label: t.about },
  { to: "/constitution", label: t.constitution },
  { to: "/policies", label: t.policies },
  { to: "/events", label: t.events },
  { to: "/cpp", label: t.cpp },
  { to: "/opportunities", label: t.opportunities },
  { to: "/teams", label: t.teams },
  { to: "/donations", label: t.donations },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <Link to="/" className="nav-logo">
        <img
          src="/images/nwvsa-logo-160x157-with-white-outline-150x150.webp"
          alt={t.logoAlt}
          className="nav-logo-img"
        />
      </Link>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link.to}>
            <Link to={link.to}>{link.label}</Link>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <LanguageToggle />

        <a href="mailto:eboard@nwvsa.org" className="nav-cta">
          {t.contact}
        </a>

        <button
          type="button"
          className="nav-burger"
          aria-expanded={open}
          aria-label={t.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div className="nav-menu">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:eboard@nwvsa.org"
            className="nav-menu-cta"
            onClick={() => setOpen(false)}
          >
            {t.contact}
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
