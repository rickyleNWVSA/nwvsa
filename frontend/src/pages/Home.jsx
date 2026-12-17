import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";
import "./Home.css";

/*
 * Home — the landing page.
 *
 * Home is intentionally a lean "front door": the hero + headline stats, then
 * the footer. The deeper content that used to live here has moved to the pages
 * where it belongs:
 *   - Who We Are / Goals / Mission / Schools → /about
 *   - Events                                 → /events
 *   - CPP program                            → /cpp
 *   - Donate                                 → /donations
 * The hero buttons below link out to those pages.
 */
const t = messages.home;

function Home() {
  // Shared entrance animations (reveal, stagger, nav blur, stat fade-in).
  useScrollReveal();

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="hero">
        <div className="hero-eyebrow">{t.eyebrow}</div>
        <h1 className="hero-title">
          {t.title}
        </h1>
        <p className="hero-sub">{t.intro}</p>
        <div className="hero-actions">
          <Link to="/about" className="btn-primary">{t.discover}</Link>
          <Link to="/donations" className="btn-outline">{t.support}</Link>
        </div>
      </section>

      {/* STAT BAR */}
      <div className="stat-bar">
        <div className="stat-item">
          <div className="stat-num">
            <em>17</em>
          </div>
          <div className="stat-label">{t.statSchools}</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">
            <em>2</em>
          </div>
          <div className="stat-label">{t.statStates}</div>
        </div>
        <div className="stat-item">
          <div className="stat-num">
            <em>17</em>
          </div>
          <div className="stat-label">{t.statYears}</div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
