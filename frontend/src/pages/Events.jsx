import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";

/*
 * Events — NWVSA's flagship events.
 *
 * Content mirrors northwestvsa.com/events: the upcoming NWVSA Camp 2026 (theme
 * "Camp Solstice: Moments in Orbit") plus the annual Turkey Bowl tradition.
 *
 * Past Events below are sourced from NWVSA's internal past-events doc (names,
 * EDs/Campmasters, locations, themes), each paired with that event's formal
 * whole-cohort group + banner photo, matching the style of the homepage
 * hero. Per instructions, an event only gets a card if a correlating Flickr
 * album with usable photos was actually found; none were skipped here, but
 * that's why this list isn't just "every past event NWVSA has ever run."
 */
// Each event's wording is in i18n/<language>/events.jsx under past.<id>.
const PAST_EVENTS = [
  {
    id: "summit2025",
    img: "/images/NWVSA_Homepage2025_Photo.jpg",
    location: "Portland, OR",
  },
  {
    id: "camp2024",
    img: "/images/NWVSA_Camp2024_PastEvent.jpg",
    location: "Mossyrock, WA",
  },
  {
    id: "summit2023",
    img: "/images/NWVSA_Summit2023_PastEvent.jpg",
    location: "Bellevue, WA",
  },
  {
    id: "camp2022",
    img: "/images/NWVSA_Camp2022_PastEvent.jpg",
    location: "Olympia, WA",
  },
];

const t = messages.events;

function Events() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      <section className="events-section" id="events">
        <div className="events-header reveal">
          <div>
            <div className="section-eyebrow">{t.eyebrow}</div>
            <h2 className="section-title">
              {t.title}
            </h2>
          </div>
          <span
            className="btn-outline"
            title={t.viewAllSoon}
            style={{
              fontSize: "14px",
              padding: "12px 28px",
              whiteSpace: "nowrap",
              opacity: 0.5,
              cursor: "not-allowed",
            }}
          >
            {t.viewAll}
          </span>
        </div>
        <div className="events-grid events-grid--2x2 reveal">
          {/* Upcoming flagship camp */}
          <div className="event-card">
            <img
              className="event-photo"
              src="/images/NWVSA_Camp2024-800x533.webp"
              alt={t.campPhotoAlt}
              loading="lazy"
            />
            <div className="event-card-top">
              <span className="event-tag">{t.campTag}</span>
              <h3 className="event-title">{t.campTitle}</h3>
              <p className="event-desc">{t.campText}</p>
            </div>
            <div className="event-card-bottom">
              <span style={{ fontSize: "13px", color: "var(--mid-gray)" }}>{t.campDetails}</span>
              <div className="event-arrow">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
          {/* Annual tradition */}
          <div className="event-card">
            <img
              className="event-photo"
              src="/images/54647925722_1152c5dbe3_o-600x400.webp"
              alt={t.turkeyBowlPhotoAlt}
              loading="lazy"
            />
            <div className="event-card-top">
              <span className="event-tag">{t.turkeyBowlTag}</span>
              <h3 className="event-title">{t.turkeyBowlTitle}</h3>
              <p className="event-desc">{t.turkeyBowlText}</p>
            </div>
            <div className="event-card-bottom">
              <span style={{ fontSize: "13px", color: "var(--mid-gray)" }}>{t.turkeyBowlDetails}</span>
              <div className="event-arrow">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Past events */}
        <div className="section-block reveal">
          <div className="section-eyebrow">{t.pastEyebrow}</div>
          <h3 className="section-title section-title--sm">
            {t.pastTitle}
          </h3>
          <div className="events-grid events-grid--2x2">
            {PAST_EVENTS.map((e) => (
              <div className="event-card" key={e.id}>
                <img
                  className="event-photo"
                  src={e.img}
                  alt={t.past[e.id].alt}
                  loading="lazy"
                />
                <div className="event-card-top">
                  <span className="event-tag">{t.past[e.id].tag}</span>
                  <h3 className="event-title">{t.past[e.id].title}</h3>
                  <p className="event-desc">{t.past[e.id].desc}</p>
                </div>
                <div className="event-card-bottom">
                  <span style={{ fontSize: "13px", color: "var(--mid-gray)" }}>
                    {e.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Camp gallery */}
        <div className="section-block reveal">
          <div className="section-eyebrow">{t.galleryEyebrow}</div>
          <h3 className="section-title section-title--sm">
            {t.galleryTitle}
          </h3>
          <div className="photo-gallery">
            <img
              className="photo-frame"
              src="/images/54000784791_e68b242049_o-e1735783032518.webp"
              alt={t.gallerySlideAlt}
              loading="lazy"
            />
            <img
              className="photo-frame"
              src="/images/53966894222_24884a0855_o-800x450.webp"
              alt={t.galleryHatsAlt}
              loading="lazy"
            />
            <img
              className="photo-frame"
              src="/images/52391796993_1a9d231650_o-e1735782963310.webp"
              alt={t.galleryCandlesAlt}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Events;
