import { Link } from "react-router-dom";
import { localizePath, messages } from "../../i18n/index.js";
import "./Footer.css";

/*
 * Footer — the site-wide footer.
 *
 * This used to be hard-coded at the bottom of Home.jsx. It was extracted into a
 * shared component so it can sit at the bottom of EVERY page and stay identical
 * everywhere — edit it once here and all pages update.
 *
 * Link types, matching the convention in Navbar.jsx:
 *   - <Link> for plain page routes (client-side, no reload).
 *   - <a href="/path#id"> for links into a specific section of a page, so the
 *     browser does a real navigation and natively scrolls to the anchor. These
 *     bypass the router, so localizePath keeps them in the current language.
 */
const t = messages.common.footer;

function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand-block">
          <div className="footer-brand">
            <span>NWVSA</span>
          </div>
          <p className="footer-tagline">{t.tagline}</p>
          <div style={{ marginTop: "20px" }}>
            <a
              href="mailto:eboard@nwvsa.org"
              style={{
                color: "var(--accent)",
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              eboard@nwvsa.org
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h4>{t.organization}</h4>
          <ul>
            <li>
              <Link to="/about">{t.mission}</Link>
            </li>
            <li>
              <Link to="/constitution">{t.constitution}</Link>
            </li>
            <li>
              <Link to="/policies">{t.policies}</Link>
            </li>
            <li>
              <a href="mailto:eboard@nwvsa.org">{t.contact}</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t.team}</h4>
          <ul>
            <li>
              <a href={localizePath("/teams#executive")}>{t.executive}</a>
            </li>
            <li>
              <a href={localizePath("/teams#cabinet")}>{t.cabinet}</a>
            </li>
            <li>
              <a href={localizePath("/teams#directors")}>{t.directors}</a>
            </li>
            <li>
              <Link to="/teams">{t.icc}</Link>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t.getInvolved}</h4>
          <ul>
            <li>
              <Link to="/events">{t.events}</Link>
            </li>
            <li>
              <Link to="/cpp">{t.cpp}</Link>
            </li>
            <li>
              <Link to="/opportunities">{t.opportunities}</Link>
            </li>
            <li>
              <Link to="/donations">{t.donate}</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-legal">
          <span>{t.copyright}</span>
          <a
            className="footer-powered-by"
            href="https://www.interserver.net"
            target="_blank"
            rel="noreferrer"
          >
            {t.poweredBy}
          </a>
        </div>
        <div className="footer-social">
          <a
            href="https://www.instagram.com/nwvsa"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.flickr.com/photos/138252133@N03/albums/"
            target="_blank"
            rel="noreferrer"
          >
            Flickr
          </a>
          <a href="mailto:northwestvsa@gmail.com">{t.email}</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
