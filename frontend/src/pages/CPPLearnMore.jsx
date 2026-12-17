import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";
import "./CPPLearnMore.css";

/*
 * CPPLearnMore — the CPP "Learn More" child page.
 *
 * CPP.jsx covers the basics (what CPP is, the four phases, the fellowship in
 * brief, and the beneficiary cards). This page goes deeper for anyone who
 * clicks "Learn More" — the subcommittee structure, the full fellowship
 * details, a profile of the current beneficiary's impact, how to get
 * involved/donate, and extended history on past beneficiaries. Content is
 * sourced from northwestvsa.com/cpp and reuses the same design-system classes
 * as the rest of the site (goals grid, mission quote, about card) so it reads
 * as a continuation of the CPP page rather than a separate design.
 */

// Names and descriptions are in i18n/<language>/cppLearnMore.jsx under past.<id>.
const PAST_BENEFICIARIES = [
  {
    id: "vhc",
    year: "2024–2025",
    link: "https://vnhealthclinic.org",
    linkLabel: "vnhealthclinic.org",
  },
  {
    id: "rps",
    year: "2023–2024",
    link: "https://rockpaperscissorschildrensfund.org",
    linkLabel: "rockpaperscissorschildrensfund.org",
  },
];

const t = messages.cppLearnMore;

function CPPLearnMore() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      {/* INTRO */}
      <section className="section--tint">
        <div className="section-wrap">
          <Link to="/cpp" className="back-link reveal">{t.back}</Link>
          <div className="section-eyebrow reveal">{t.eyebrow}</div>
          <h2 className="section-title reveal">
            {t.title}
          </h2>
          <p className="section-body reveal">{t.intro}</p>
          <div className="about-card reveal" style={{ marginTop: "32px", maxWidth: "700px" }}>
            <div className="about-card-accent"></div>
            <p className="about-card-text">{t.quote}</p>
            <div className="about-card-footer">{t.quoteSource}</div>
          </div>
        </div>
      </section>

      {/* SUBCOMMITTEES */}
      <section className="goals-section">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.subcommitteesEyebrow}</div>
          <h2 className="section-title" style={{ margin: "0 auto", textAlign: "center" }}>
            {t.subcommitteesTitle}
          </h2>
        </div>
        <div className="goals-grid goals-grid--2x2 reveal">
          {t.subcommittees.map((s) => (
            <div className="goal-card" key={s.title}>
              <h3 className="goal-title">{s.title}</h3>
              <ul className="detail-list">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PHASES IN DEPTH */}
      <section className="goals-section section--tint">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.phasesEyebrow}</div>
          <h2 className="section-title" style={{ margin: "0 auto", textAlign: "center" }}>
            {t.phasesTitle}
          </h2>
        </div>
        <div className="goals-grid goals-grid--2x2 reveal">
          {t.phases.map((p) => (
            <div className="goal-card" key={p.title}>
              <h3 className="goal-title">{p.title}</h3>
              <ul className="detail-list">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FELLOWSHIP IN DEPTH */}
      <section>
        <div className="section-wrap">
          <div
            className="goals-header reveal"
            style={{ margin: "0 auto 56px", maxWidth: "900px" }}
          >
            <div className="section-eyebrow">{t.fellowshipEyebrow}</div>
            <h2 className="section-title fellowship-title">
              {t.fellowshipTitle}
            </h2>
          </div>
          <div className="profile-split reveal">
            <div>
              <h3 className="goal-title">{t.fellowshipDetailsTitle}</h3>
              <ul className="detail-list">
                {t.fellowshipDetails.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="goal-title">{t.fellowshipGainsTitle}</h3>
              <ul className="detail-list">
                {t.fellowshipGains.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CURRENT BENEFICIARY PROFILE */}
      <section className="section--tint">
        <div className="section-wrap">
          <div className="goals-header reveal" style={{ margin: "0 0 56px" }}>
            <div className="section-eyebrow">{t.beneficiaryEyebrow}</div>
            <h2 className="section-title">
              {t.beneficiaryTitle}
            </h2>
          </div>
          <div className="profile-split reveal">
            <div>
              <h3 className="goal-title">{t.historyTitle}</h3>
              <p className="goal-desc">{t.historyText}</p>
            </div>
            <div className="about-card">
              <div className="about-card-accent"></div>
              <p className="about-card-text">{t.visionQuote}</p>
              <div className="about-card-footer">{t.visionQuoteSource}</div>
            </div>
          </div>

          <div style={{ marginTop: "56px" }}>
            <h3 className="goal-title">{t.missionTitle}</h3>
            <ul className="detail-list detail-list--columns">
              {t.mission.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <section className="section--compact">
        <div className="section-wrap">
          <div className="impact-header reveal">
            <h3 className="goal-title" style={{ margin: 0 }}>{t.statsTitle}</h3>
          </div>
          <div className="impact-stats reveal">
            {t.stats.map((s) => (
              <div className="impact-stat" key={s.label}>
                <div className="stat-num impact-num">{s.num}</div>
                <div className="stat-label impact-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS & ACTIVITIES */}
      <section className="goals-section section--tint">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.programsEyebrow}</div>
          <h2 className="section-title" style={{ margin: "0 auto", textAlign: "center" }}>
            {t.programsTitle}
          </h2>
        </div>
        <div className="goals-grid reveal">
          {t.programs.map((p) => (
            <div className="goal-card" key={p.title}>
              <h3 className="goal-title">{p.title}</h3>
              <ul className="detail-list">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT YOUR DONATION FUNDS */}
      <section>
        <div className="section-wrap">
          <div className="about-card reveal" style={{ maxWidth: "900px", margin: "0 auto" }}>
            <div className="about-card-accent"></div>
            <h3 className="goal-title">{t.fundsTitle}</h3>
            <p className="goal-desc">{t.fundsText}</p>
            <ul className="detail-list" style={{ marginTop: "20px" }}>
              {t.fundsGoals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* GET INVOLVED */}
      <section className="section--tint">
        <div className="section-wrap" style={{ maxWidth: "800px" }}>
          <div className="goals-header reveal" style={{ margin: "0 0 40px", maxWidth: "none" }}>
            <div className="section-eyebrow">{t.involvedEyebrow}</div>
            <h2 className="section-title">
              {t.involvedTitle}
            </h2>
          </div>
          <ul className="detail-list detail-list--large reveal">
            {t.involved.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW TO DONATE */}
      <section className="goals-section">
        <div className="goals-header reveal">
          <div className="section-eyebrow">{t.donateEyebrow}</div>
          <h2 className="section-title" style={{ margin: "0 auto", textAlign: "center" }}>
            {t.donateTitle}
          </h2>
        </div>
        <div className="goals-grid goals-grid--2x2 reveal">
          {t.donateMethods.map((d) => (
            <div className="goal-card" key={d.title}>
              <h3 className="goal-title">{d.title}</h3>
              <ul className="detail-list">
                {d.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PAST BENEFICIARIES, IN DEPTH */}
      <section className="section--tint">
        <div className="section-wrap">
          <div className="goals-header reveal" style={{ margin: "0 0 56px" }}>
            <div className="section-eyebrow">{t.pastEyebrow}</div>
            <h2 className="section-title" style={{ margin: "0 auto", textAlign: "center" }}>
              {t.pastTitle}
            </h2>
          </div>
          <div className="goals-grid goals-grid--2x2 reveal">
            {PAST_BENEFICIARIES.map((b) => (
              <div className="goal-card" key={b.id}>
                <span className="event-tag">{b.year}</span>
                <h3 className="goal-title" style={{ marginTop: "16px" }}>
                  {t.past[b.id].name}
                </h3>
                <p className="goal-desc" style={{ marginBottom: "8px", fontStyle: "italic" }}>
                  {t.past[b.id].tag}
                </p>
                <p className="goal-desc">{t.past[b.id].desc}</p>
                <a
                  href={b.link}
                  target="_blank"
                  rel="noreferrer"
                  className="org-link"
                >
                  {t.visitSite(b.linkLabel)}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section>
        <div className="section-wrap">
          <div className="contact-card reveal">
            <h3 className="goal-title">{t.questionsTitle}</h3>
            <p className="goal-desc">{t.questionsText}</p>
            <div className="contact-links">
              <a href="mailto:cpp.operations@unavsa.org" className="btn-primary">
                cpp.operations@unavsa.org
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CPPLearnMore;
