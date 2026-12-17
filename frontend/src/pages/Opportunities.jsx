import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { messages } from "../i18n/index.js";
import "./Opportunities.css";

/*
 * Opportunities — open positions within NWVSA.
 *
 * Positions are grouped by type (Cabinet, Event), each rendered as its own
 * section. A group with no roles shows a "none open right now" message, so to
 * post a new role just add an id to the right array below, and its wording to
 * i18n/<language>/opportunities.jsx.
 *
 * Each role card opens a modal with that role's details. Roles without
 * `details` show a "more information coming soon" message instead.
 *
 * Each group has its own application form (`applyUrl`), linked from the bottom
 * of the page and from inside that group's role modals. A group with no
 * `applyUrl` gets no Apply button anywhere.
 */

const t = messages.opportunities;

const CABINET_APPLY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdcYdWR6v3zukG-5OLPDMKWR8yJm_A2YLXb4m7WqKRO-S407w/viewform?pli=1";
// Set this once the Event Positions application form is ready.
const EVENT_APPLY_URL = null;

// Role ids. Each role's title and details are in
// i18n/<language>/opportunities.jsx under roles.<id>.
const CABINET_ROLES = ["outreach", "civic", "media", "graphic"];

// No event positions yet — add role ids here.
const EVENT_ROLES = [];

const POSITION_GROUPS = [
  {
    id: "cabinet",
    roles: CABINET_ROLES,
    applyUrl: CABINET_APPLY_URL,
  },
  {
    id: "event",
    roles: EVENT_ROLES,
    applyUrl: EVENT_APPLY_URL,
  },
];

function ApplyButton({ href, children = t.applyNow }) {
  return (
    <a
      className="btn-primary"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function RoleModal({ role, onClose }) {
  const dialogRef = useRef(null);

  // <dialog>.showModal() gives us the backdrop, Esc-to-close, and focus
  // trapping for free. Open it whenever a role is selected.
  useEffect(() => {
    if (role && !dialogRef.current.open) dialogRef.current.showModal();
  }, [role]);

  // Clicks on the backdrop land on the <dialog> element itself (the content
  // wrapper fills the visible box), so that's our "click outside" signal.
  const handleClick = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="role-modal"
      onClose={onClose}
      onClick={handleClick}
      aria-labelledby="role-modal-title"
    >
      {role && (
        <div className="role-modal-content">
          <button
            type="button"
            className="role-modal-close"
            aria-label={t.close}
            onClick={() => dialogRef.current.close()}
          >
            ×
          </button>

          <div className="section-eyebrow">{role.group}</div>
          <h2 id="role-modal-title" className="role-modal-title">
            {role.title}
          </h2>

          {role.details ? (
            <>
              <h3 className="role-modal-heading">{t.objective}</h3>
              <p className="role-modal-text">{role.details.objective}</p>

              <h3 className="role-modal-heading">{t.responsibilities}</h3>
              <ul className="role-modal-list">
                {role.details.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {role.details.note && (
                <p className="role-modal-note">
                  <strong>{t.note}</strong> {role.details.note}
                </p>
              )}
            </>
          ) : (
            <p className="role-modal-text role-modal-soon">{t.comingSoon}</p>
          )}

          {role.applyUrl && (
            <div className="role-modal-actions">
              <ApplyButton href={role.applyUrl} />
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function Opportunities() {
  useScrollReveal();
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <>
      <Navbar />

      {/* INTRO */}
      <section id="opportunities" className="section--tint">
        <div
          className="section-wrap"
          style={{ maxWidth: "760px", textAlign: "center", margin: "0 auto" }}
        >
          <div className="section-eyebrow">{t.eyebrow}</div>
          <h2 className="section-title" style={{ margin: "0 auto" }}>
            {t.title}
          </h2>
          <p className="section-body" style={{ margin: "20px auto 0" }}>{t.intro}</p>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="events-section">
        <div className="events-header reveal">
          <div>
            <div className="section-eyebrow">{t.openEyebrow}</div>
            <h2 className="section-title">
              {t.openTitle}
            </h2>
          </div>
        </div>
        {POSITION_GROUPS.map((group) => (
          <div key={group.id} className="role-group">
            <h3 className="role-group-title reveal">{t.groups[group.id].label}</h3>

            {group.roles.length > 0 ? (
              <div className="events-grid reveal">
                {group.roles.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="event-card role-card"
                    onClick={() =>
                      setSelectedRole({
                        ...t.roles[id],
                        group: t.groups[group.id].roleLabel,
                        applyUrl: group.applyUrl,
                      })
                    }
                  >
                    <div className="event-card-top">
                      <h4 className="event-title">{t.roles[id].title}</h4>
                    </div>
                    <div className="event-card-bottom">
                      <span
                        style={{ fontSize: "13px", color: "var(--mid-gray)" }}
                      >
                        {t.viewRole}
                      </span>
                      <div className="event-arrow">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="role-group-empty reveal">
                {t.groups[group.id].empty}
              </p>
            )}
          </div>
        ))}

        <div className="reveal opportunities-apply">
          <p className="section-body" style={{ margin: "0 auto 24px" }}>{t.foundRole}</p>
          <div className="opportunities-apply-buttons">
            {POSITION_GROUPS.filter((group) => group.applyUrl).map((group) => (
              <ApplyButton key={group.id} href={group.applyUrl}>
                {t.groups[group.id].apply}
              </ApplyButton>
            ))}
          </div>
        </div>

        <div
          className="reveal"
          style={{ textAlign: "center", marginTop: "40px" }}
        >
          <Link
            to="/cpp"
            style={{
              fontSize: "14px",
              color: "var(--accent)",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            {t.cppLink}
          </Link>
        </div>
      </section>

      <Footer />

      <RoleModal role={selectedRole} onClose={() => setSelectedRole(null)} />
    </>
  );
}

export default Opportunities;
