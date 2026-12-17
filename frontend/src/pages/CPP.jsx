import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";
import "./CPP.css";

/*
 * CPP — the Collective Philanthropy Project.
 *
 * Content mirrors northwestvsa.com/cpp. CPP is NWVSA's philanthropy initiative
 * run in partnership with UNAVSA: it helps North American Vietnamese nonprofits
 * achieve their mission through collective, collaborative fundraising. The page
 * reuses the homepage design-system classes (about layout, goals grid, event
 * cards) so it matches the rest of the site.
 */

// Beneficiary organizations by cycle (most recent first). `logo: true` means
// the image is a brand mark (contained on white) rather than a program photo.
// Each card links out to the organization's own site. Names and descriptions
// are in i18n/<language>/cpp.jsx under beneficiaries.<id>.
const BENEFICIARIES = [
  {
    id: "vnah",
    year: "2025–2026",
    img: "/images/Sponsorships/VNANH-Logo.png",
    logo: true,
    link: "https://www.vnah-hev.org/",
    linkLabel: "vnah-hev.org",
  },
  {
    id: "vhc",
    year: "2024–2025",
    img: "/images/Sponsorships/VietnamHealthClinic.png",
    logo: true,
    link: "https://vnhealthclinic.org",
    linkLabel: "vnhealthclinic.org",
  },
  {
    id: "rps",
    year: "2023–2024",
    img: "/images/00RPSLogo1_Small-1024x571-1-400x223.webp",
    logo: true,
    link: "https://rockpaperscissorschildrensfund.org",
    linkLabel: "rockpaperscissorschildrensfund.org",
  },
];

const t = messages.cpp;

function CPP() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      {/* INTRO */}
      <section id="cpp" className="section--tint">
        <div className="section-wrap">
          <div className="about reveal">
            <div>
              <div className="section-eyebrow">{t.eyebrow}</div>
              <h2 className="section-title">
                {t.title}
              </h2>
              <p className="section-body">{t.intro}</p>
              <div style={{ marginTop: "36px" }}>
                <Link
                  to="/cpp/learn-more"
                  className="btn-primary"
                  style={{ fontSize: "14px", padding: "12px 28px" }}
                >
                  {t.learnMore}
                </Link>
              </div>
              <div
                style={{
                  marginTop: "32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--mid-gray)",
                  }}
                >
                  {t.partnership}
                </span>
                <img
                  src="/images/unnamed-400x400.webp"
                  alt={t.partnerLogoAlt}
                  style={{ height: "38px", width: "auto" }}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="about-visual">
              <div className="about-card">
                <div className="about-card-accent"></div>
                <p className="about-card-text">{t.quote}</p>
                <div className="about-card-footer">{t.quoteSource}</div>
              </div>
              <div className="about-year-badge">CPP</div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW CPP WORKS */}
      <section className="goals-section">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.stepsEyebrow}</div>
          <h2
            className="section-title"
            style={{ margin: "0 auto", textAlign: "center" }}
          >
            {t.stepsTitle}
          </h2>
        </div>
        <div className="goals-grid goals-grid--2x2 reveal">
          {t.steps.map((c) => (
            <div className="goal-card" key={c.title}>
              <h3 className="goal-title">{c.title}</h3>
              <p className="goal-desc">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FELLOWSHIP */}
      <section className="mission-section">
        <div className="mission-quote reveal">{t.fellowship}</div>
        <div className="mission-attr reveal" style={{ animationDelay: "0.2s" }}>{t.fellowshipOpenTo}</div>
      </section>

      {/* BENEFICIARIES */}
      <section className="events-section">
        <div className="events-header reveal">
          <div>
            <div className="section-eyebrow">{t.beneficiariesEyebrow}</div>
            <h2 className="section-title">
              {t.beneficiariesTitle}
            </h2>
          </div>
        </div>
        <div className="events-grid reveal">
          {BENEFICIARIES.map((b) => (
            <a
              className="event-card"
              href={b.link}
              target="_blank"
              rel="noreferrer"
              key={b.id}
            >
              <img
                className={`event-photo${b.logo ? " event-photo--logo" : ""}`}
                src={b.img}
                alt={t.beneficiaries[b.id].alt}
                loading="lazy"
              />
              <div className="event-card-top">
                <span className="event-tag">{b.year}</span>
                <h3 className="event-title">{t.beneficiaries[b.id].name}</h3>
                <p className="event-desc">{t.beneficiaries[b.id].desc}</p>
              </div>
              <div className="event-card-bottom">
                <span style={{ fontSize: "13px", color: "var(--mid-gray)" }}>
                  {b.linkLabel}
                </span>
                <div className="event-arrow">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CPP;
