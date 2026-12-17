import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";
import "./About.css";

/*
 * About — "who we are" and "what we do".
 *
 * This page collects the identity-focused content that used to live on the
 * homepage: the About intro, the three goal pillars, the mission quote, and the
 * constituent-schools grid. Section ids (#about, #goals, #schools) are kept so
 * the navbar's dropdown can still deep-link straight to each block.
 */

// Each chapter's own Instagram handle — verified live before linking (not
// guessed): fetched each profile and confirmed its page title names the
// right school's VSA before adding it here.
const SCHOOLS = [
  { name: "University of Washington, Seattle", handle: "vsauw" },
  { name: "University of Washington, Bothell", handle: "vsauwb" },
  { name: "University of Washington, Tacoma", handle: "uwtvsa" },
  { name: "University of Oregon", handle: "uovsa" },
  { name: "University of Portland", handle: "upvsa" },
  { name: "Portland State University", handle: "psuvsa" },
  { name: "University of Puget Sound", handle: "vsaups" },
  { name: "Oregon State University", handle: "vsaatosu" },
  { name: "Gonzaga University", handle: "gu_vsa" },
  { name: "Reed College", handle: "vsareed" },
  { name: "Seattle University", handle: "su.vsa" },
  { name: "Pacific University", handle: "pacuvsa" },
  { name: "Washington State University", handle: "wsuvsa" },
  { name: "WSU Vancouver", handle: "wsuvvsa" },
  { name: "Western Washington University", handle: "wwuvsa" },
  { name: "Lewis & Clark College", handle: "vsa_lc" },
  { name: "Green River College", handle: "vsagrc" },
];

const t = messages.about;

function About() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      {/* ABOUT */}
      <section id="about" className="section--tint">
        <div className="section-wrap">
          <div className="about reveal" style={{ alignItems: "start" }}>
            <div>
              <div className="section-eyebrow">{t.eyebrow}</div>
              <h2 className="section-title">
                {t.title}
              </h2>
              <p className="section-body">{t.intro}</p>

              {/* Mission statement, stacked under the About text */}
              <div className="about-card" style={{ marginTop: "32px" }}>
                <div className="about-card-accent"></div>
                <p className="about-card-text">{t.missionStatement}</p>
                <div className="about-card-footer">{t.missionStatementLabel}</div>
              </div>
            </div>

            {/* Photo on the right */}
            <div className="about-visual">
              <img
                className="photo-frame"
                src="/images/NWVSA_MissionValues_Photo.webp"
                alt={t.introPhotoAlt}
                loading="lazy"
              />
              <div className="about-year-badge">{t.foundedBadge}</div>
            </div>
          </div>
        </div>
      </section>

      {/* GOALS */}
      <section className="goals-section" id="goals">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.goalsEyebrow}</div>
          <h2
            className="section-title"
            style={{ margin: "0 auto", textAlign: "center" }}
          >
            {t.goalsTitle}
          </h2>
        </div>
        <div className="goals-grid reveal">
          <div className="goal-card">
            <div className="goal-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className="goal-title">{t.goalLeadership}</h3>
            <p className="goal-desc">{t.goalLeadershipText}</p>
          </div>
          <div className="goal-card">
            <div className="goal-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="goal-title">{t.goalCulture}</h3>
            <p className="goal-desc">{t.goalCultureText}</p>
          </div>
          <div className="goal-card">
            <div className="goal-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="goal-title">{t.goalNetwork}</h3>
            <p className="goal-desc">{t.goalNetworkText}</p>
          </div>
        </div>
      </section>

      {/* MISSION QUOTE */}
      <section className="mission-section">
        <div className="mission-quote reveal">{t.missionQuote}</div>
        <div className="mission-attr reveal" style={{ animationDelay: "0.2s" }}>{t.missionQuoteSource}</div>
      </section>

      {/* VISION */}
      <section>
        <div className="about-split reveal">
          <div>
            <div className="section-eyebrow">{t.visionEyebrow}</div>
            <h2 className="section-title">
              {t.visionTitle}
            </h2>
            <p className="section-body" style={{ marginTop: "20px" }}>{t.visionText}</p>
          </div>
          <figure>
            <img
              className="photo-frame"
              src="/images/NWVSA_Vision_Photo.webp"
              alt={t.visionPhotoAlt}
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* SCHOOLS */}
      <section className="schools-section" id="schools">
        <div className="schools-header reveal">
          <div className="section-eyebrow">{t.schoolsEyebrow}</div>
          <h2
            className="section-title"
            style={{ margin: "0 auto", textAlign: "center" }}
          >
            {t.schoolsTitle}
          </h2>
          <p
            style={{
              marginTop: "16px",
              color: "var(--mid-gray)",
              fontSize: "16px",
              fontWeight: 300,
              lineHeight: 1.6,
            }}
          >
            {t.schoolsText}
          </p>
        </div>
        <figure
          className="media-band reveal"
          style={{ marginBottom: "56px" }}
        >
          <img
            className="photo-frame"
            src="/images/NWVSA_Homepage2025_Photo.jpg"
            alt={t.schoolsPhotoAlt}
            loading="lazy"
          />
        </figure>
        <div className="schools-grid reveal">
          {SCHOOLS.map((s) => (
            <a
              className="school-chip"
              key={s.name}
              href={`https://www.instagram.com/${s.handle}/`}
              target="_blank"
              rel="noreferrer"
            >
              {s.name}
              <span className="school-abbr">@{s.handle}</span>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;
