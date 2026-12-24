import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import FlipBook from "@/components/FlipBook/FlipBook.jsx";
import "./MeetTheTeams.css";
import Navbar from "@/components/Navbar/Navbar.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import useMediaQuery from "@/hooks/useMediaQuery.js";
import nwvsaLogo from "@/assets/images/nwvsa-logo.webp";
import uwLogo from "@/assets/images/chapters/uw.png";
import uwBothellLogo from "@/assets/images/chapters/uw-bothell.jpg";
import uwTacomaLogo from "@/assets/images/chapters/uw-tacoma.jpg";
import uoLogo from "@/assets/images/chapters/uo.png";
import upLogo from "@/assets/images/chapters/up.jpg";
import psuLogo from "@/assets/images/chapters/psu.jpg";
import osuLogo from "@/assets/images/chapters/osu.png";
import gonzagaLogo from "@/assets/images/chapters/gonzaga.jpeg";
import reedLogo from "@/assets/images/chapters/reed.png";
import suLogo from "@/assets/images/chapters/su.jpg";
import puLogo from "@/assets/images/chapters/pu.png";
import wsuLogo from "@/assets/images/chapters/wsu.jpg";
import westernLogo from "@/assets/images/chapters/western.png";
import anHoPhoto from "@/assets/images/headshots/eboard/an-ho-cropped.jpg";
import vinhNguyenphamPhoto from "@/assets/images/headshots/eboard/vinh-nguyenpham.jpg";
import amieLePhoto from "@/assets/images/headshots/eboard/amie-le.jpg";
import connieNguyenPhoto from "@/assets/images/headshots/eboard/connie-nguyen.jpeg";
import trucTranPhoto from "@/assets/images/headshots/eboard/truc-tran.jpeg";
import cadenChiongPhoto from "@/assets/images/headshots/cabinet/caden-chiong.jpeg";
import stevenLuongPhoto from "@/assets/images/headshots/cabinet/steven-luong.jpg";
import rickyLePhoto from "@/assets/images/headshots/cabinet/ricky-le.jpg";
import matthewBacarroPhoto from "@/assets/images/headshots/cabinet/matthew-bacarro.jpg";
import teresaDoPhoto from "@/assets/images/headshots/bod/teresa-do.webp";
import kimTranPhoto from "@/assets/images/headshots/bod/kim-tran.webp";
import kevinLePhoto from "@/assets/images/headshots/bod/kevin-le.webp";
import annaKienPhoto from "@/assets/images/headshots/bod/anna-kien.webp";
import nghiaNguyenPhoto from "@/assets/images/headshots/bod/nghia-nguyen.webp";
import kristiDangPhoto from "@/assets/images/headshots/bod/kristi-dang.webp";
import williamHoPhoto from "@/assets/images/headshots/bod/william-ho.webp";

/*
 * MeetTheTeams — a coverflow carousel of album books.
 *
 * Three albums are on screen at once; the centered one is the active board and
 * the only one you can open (click its cover) and page through. The side albums
 * are angled back in 3D — click one, or use the left/right arrows, to rotate the
 * shelf. The carousel wraps around infinitely. Each board has its own cover
 * color. The look leans into a Pacific Northwest, evergreen feel.
 *
 * The people/roles below mirror the current boards listed on northwestvsa.com
 * (Executive Board 2025–2027, Cabinet Board 2025–2026, Board of Directors
 * 2025–2030, and the Intercollegiate Council). We don't have individual
 * headshots, so `photo` uses each member's school logo (or the NWVSA logo) as a
 * placeholder — swap in real headshots by adding them to
 * src/assets/images/headshots and importing them above.
 */

// Book size (px). The book opens to twice this width.
const BOOK_W = 440;
const BOOK_H = 600;
// One officer per page, so each headshot can be shown large.
const PAGE_SIZE = 1;

// School → logo image (used as a placeholder headshot). nwvsaLogo stands in for
// a missing one, and is also shown on every album cover.
const SCHOOL_IMG = {
  "University of Washington, Seattle": uwLogo,
  "University of Washington, Bothell": uwBothellLogo,
  "University of Washington, Tacoma": uwTacomaLogo,
  "University of Oregon": uoLogo,
  "University of Portland": upLogo,
  "Portland State University": psuLogo,
  "Oregon State University": osuLogo,
  "Gonzaga University": gonzagaLogo,
  "Reed College": reedLogo,
  "Seattle University": suLogo,
  "Pacific University": puLogo,
  "Washington State University, Pullman": wsuLogo,
  "Western Washington University": westernLogo,
  "University of Puget Sound": nwvsaLogo, // no school logo on file
};

// Logos are shown whole; real headshots are cropped to fill their frame.
const LOGOS = new Set([nwvsaLogo, ...Object.values(SCHOOL_IMG)]);

// Helper: build a Board of Directors member with their real headshot; the
// director's school is shown as the detail line. `position` optionally
// overrides the photo's crop focus (CSS object-position) for headshots that
// get cropped too tight by the default center crop.
const bod = (name, pronouns, school, photo, position) => ({
  name,
  role: "Director",
  pronouns,
  detail: school,
  photo,
  photoPosition: position,
});

const boards = [
  {
    id: "executive",
    label: "Executive Board",
    color: "#1d1d1f", // black
    accentColor: "#38761d", // site green, for the page-flip button
    members: [
      {
        name: "An Ho",
        role: "President",
        pronouns: "He/Him/His",
        photo: anHoPhoto,
      },
      {
        name: "Vinh Nguyenpham",
        role: "Internal Vice President",
        pronouns: "He/Him/His",
        photo: vinhNguyenphamPhoto,
      },
      {
        name: "Amie Le",
        role: "External Vice President",
        pronouns: "She/Her/Hers",
        photo: amieLePhoto,
      },
      {
        name: "Connie Nguyen",
        role: "Secretary",
        pronouns: "She/Her/Hers",
        photo: connieNguyenPhoto,
        photoPosition: "center 0%",
      },
      {
        name: "Truc Tran",
        role: "Treasurer",
        pronouns: "He/Him/His",
        photo: trucTranPhoto,
      },
    ],
  },
  {
    id: "cabinet",
    label: "Cabinet Board",
    color: "#38761d", // site green
    members: [
      {
        name: "Caden Chiong",
        role: "Council of Regional Representatives",
        pronouns: "He/Him/His",
        photo: cadenChiongPhoto,
      },
      {
        name: "Steven Luong",
        role: "Alumni Relations Coordinator",
        pronouns: "He/They",
        photo: stevenLuongPhoto,
      },
      {
        name: "Ricky Le",
        role: "IT & Website Development",
        pronouns: "He/Him/His",
        photo: rickyLePhoto,
      },
      {
        name: "Matthew Bacarro",
        role: "IT & Website Development",
        pronouns: "He/Him/His",
        photo: matthewBacarroPhoto,
      },
    ],
  },
  {
    id: "directors",
    label: "Board of Directors",
    color: "#6b4423", // oak brown
    accentColor: "#38761d", // site green, for the page-flip button
    members: [
      bod(
        "Teresa Do",
        "She/Her/Hers",
        "University of Portland",
        teresaDoPhoto,
      ),
      bod(
        "Kim Tran",
        "She/Her/Hers",
        "University of Washington, Seattle",
        kimTranPhoto,
      ),
      bod(
        "Kevin Le",
        "He/Him/His",
        "University of Washington, Seattle",
        kevinLePhoto,
      ),
      bod(
        "Anna Kien",
        "She/Her/Hers",
        "University of Oregon",
        annaKienPhoto,
      ),
      bod(
        "Nghia Nguyen",
        "He/Him/His",
        "University of Washington, Seattle",
        nghiaNguyenPhoto,
        "center 20%",
      ),
      bod(
        "Kristi Dang",
        "She/Her/Hers",
        "Western Washington University",
        kristiDangPhoto,
      ),
      bod(
        "William Ho",
        "He/Him/His",
        "University of Washington, Bothell",
        williamHoPhoto,
      ),
    ],
  },
];

// The Intercollegiate Council is large (17 chapters), so instead of a book it's
// shown as a grid of school cards — each chapter's logo plus its reps.
const ICC_SCHOOLS = [
  {
    school: "University of Washington, Seattle",
    reps: [
      { name: "Long Nguyen", role: "President" },
      { name: "May Tran", role: "External Vice President" },
      { name: "Catherine Phan", role: "Vice President of Operations" },
    ],
  },
  {
    school: "University of Washington, Bothell",
    reps: [
      { name: "Hanson Huynh", role: "President" },
      { name: "Millard Nguyen", role: "Internal Vice President" },
      { name: "Austin Tran", role: "External Vice President" },
    ],
  },
  {
    school: "University of Washington, Tacoma",
    reps: [
      { name: "Chauhan Nguyen", role: "President" },
      { name: "Katie Le", role: "Vice President" },
    ],
  },
  {
    school: "University of Oregon",
    reps: [
      { name: "Le Tran", role: "Co-President" },
      { name: "Anh Tran", role: "Co-President" },
    ],
  },
  {
    school: "University of Portland",
    reps: [
      { name: "Anna Truong-Cao", role: "President" },
      { name: "Tina Pham", role: "External Vice President" },
    ],
  },
  {
    school: "Portland State University",
    reps: [
      { name: "Megan Nguyen", role: "Co-President" },
      { name: "Robbie Tiên Nguyen Raya", role: "Co-President" },
    ],
  },
  {
    school: "Oregon State University",
    reps: [{ name: "Tina Truong", role: "Co-President" }],
  },
  {
    school: "Pacific University",
    reps: [
      { name: "Evelien Pham", role: "President" },
      { name: "Aaron Nguyen", role: "External Vice President" },
      { name: "Henry Tran", role: "Internal Vice President" },
    ],
  },
  {
    school: "Western Washington University",
    reps: [
      { name: "Jimmy Bui", role: "Co-President" },
      { name: "Julie Le", role: "Co-President" },
      { name: "Jordan Van", role: "Vice President" },
    ],
  },
  {
    school: "Seattle University",
    reps: [
      { name: "Elizabeth Nguyen", role: "President" },
      { name: "Ien Hsiung", role: "Vice President" },
    ],
  },
  {
    school: "Gonzaga University",
    reps: [
      { name: "Anh Ha", role: "President" },
      { name: "Vy Nguyen", role: "Vice President" },
    ],
  },
  {
    school: "Reed College",
    reps: [
      { name: "Tu Anh Tieu Ha", role: "Co-President" },
      { name: "Minh Anh Nguyen", role: "Co-President" },
    ],
  },
  {
    school: "Washington State University, Pullman",
    reps: [
      { name: "Phuong Bui", role: "President" },
      { name: "Kasey Ly", role: "Internal Vice President" },
    ],
  },
  {
    school: "University of Puget Sound",
    reps: [
      { name: "Liberty La", role: "President" },
      { name: "Sandra Ly", role: "Vice President" },
    ],
  },
  {
    school: "Washington State University, Vancouver",
    // No officers listed yet in the chapter roster — shown as its own chapter
    // card with no rep list rather than omitted.
    reps: [],
  },
  {
    school: "Lewis & Clark College",
    reps: [
      { name: "Michelle Ho", role: "President" },
      { name: "Amy Vu", role: "Vice President" },
    ],
  },
  {
    school: "Green River College",
    reps: [
      { name: "Jayden Nguyen", role: "President" },
      { name: "Tan Dung Nguyen", role: "External Vice President" },
      { name: "Lunar Vo", role: "Internal Vice President" },
    ],
  },
].map((s) => ({ ...s, img: SCHOOL_IMG[s.school] || nwvsaLogo }));

function TeamCard({ name, role, photo, pronouns, detail, photoPosition }) {
  // School / org logos are "contained" (never cropped); real headshots fill.
  const isLogo = LOGOS.has(photo);
  return (
    <div className="team-card">
      <div className={`team-photo${isLogo ? " team-photo--logo" : ""}`}>
        <img
          src={photo}
          alt=""
          style={photoPosition ? { objectPosition: photoPosition } : undefined}
        />
      </div>
      <div className="team-role">{role}</div>
      <h3 className="team-name">{name}</h3>
      {pronouns ? <div className="team-pronouns">{pronouns}</div> : null}
      {detail ? <p className="team-blurb">{detail}</p> : null}
    </div>
  );
}

// One page showing up to PAGE_SIZE officers, stacked.
function TeamPage({ people }) {
  return (
    <div className="team-page">
      {people.map((m, i) => (
        <TeamCard key={i} {...m} />
      ))}
    </div>
  );
}

// Chunk a flat member list into pages of PAGE_SIZE.
function toPages(members) {
  const pages = [];
  for (let i = 0; i < members.length; i += PAGE_SIZE) {
    pages.push(<TeamPage key={i} people={members.slice(i, i + PAGE_SIZE)} />);
  }
  return pages;
}

// ── Phone fallback ──
// The 3D coverflow's center book alone (440px) is wider than a phone screen,
// so below 640px it's replaced entirely with a pill switcher + flat list —
// same boards, same real photos/roles, no 3D perspective math to fight.
function TeamsMobileBoards({ boards, activeIndex, onSelect }) {
  const board = boards[activeIndex];

  return (
    <div className="tm-mobile">
      <div className="tm-pills" role="group" aria-label="Board">
        {boards.map((b, i) => (
          <button
            key={b.id}
            type="button"
            className="tm-pill"
            aria-pressed={i === activeIndex}
            style={{ "--pill-color": b.color }}
            onClick={() => onSelect(i)}
          >
            {b.label}
          </button>
        ))}
      </div>
      <div className="tm-list">
        {board.members.map((m) => {
          const isLogo = LOGOS.has(m.photo);
          return (
            <div className="tm-member" key={m.name}>
              <div className={`tm-photo${isLogo ? " tm-photo--logo" : ""}`}>
                <img
                  src={m.photo}
                  alt=""
                  style={
                    m.photoPosition
                      ? { objectPosition: m.photoPosition }
                      : undefined
                  }
                />
              </div>
              <div className="tm-meta">
                <div className="tm-role">{m.role}</div>
                <div className="tm-name">{m.name}</div>
                {m.pronouns ? (
                  <div className="tm-pronouns">{m.pronouns}</div>
                ) : null}
                {m.detail ? <div className="tm-detail">{m.detail}</div> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Signed distance from the active album, wrapped into (-n/2, n/2] so the shelf
// loops. 0 = center, ±1 = the two side albums, |off| ≥ 2 = tucked out of sight.
function relOffset(i, active, n) {
  let off = i - active;
  const half = n / 2;
  if (off > half) off -= n;
  if (off < -half) off += n;
  return off;
}

// Coverflow transform for an album at a given offset from center.
function slotStyle(off) {
  if (off === 0) {
    return {
      transform: "translateX(0) translateZ(0) rotateY(0deg) scale(1)",
      zIndex: 30,
      opacity: 1,
      filter: "none",
    };
  }
  if (Math.abs(off) === 1) {
    const dir = off > 0 ? 1 : -1;
    return {
      transform: `translateX(${dir * 82}%) translateZ(-150px) rotateY(${
        -dir * 40
      }deg) scale(0.82)`,
      zIndex: 20,
      opacity: 1,
      filter: "brightness(0.82) saturate(0.92)",
    };
  }
  // Hidden album(s): tucked behind the center one so rotating in reads cleanly.
  return {
    transform: "translateX(0) translateZ(-520px) scale(0.5)",
    zIndex: 0,
    opacity: 0,
    filter: "brightness(0.7)",
    pointerEvents: "none",
  };
}

export default function MeetTheTeams() {
  // An address like /teams#cabinet (the footer links to these) opens on that
  // board. `key` changes each time a link is clicked, so the board a visitor
  // picked counts only until they follow another link.
  const { hash, key } = useLocation();
  const linkedIndex = boards.findIndex((b) => `#${b.id}` === hash);
  const [picked, setPicked] = useState(null);
  const activeIndex =
    picked?.key === key ? picked.index : Math.max(linkedIndex, 0);
  const setActiveIndex = (index) => setPicked({ key, index });

  // The boards are at the top of the page, so scroll up to the linked one.
  useLayoutEffect(() => {
    if (linkedIndex === -1) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [linkedIndex, key]);

  const isPhone = useMediaQuery("(max-width: 639px)");
  const n = boards.length;
  const active = boards[activeIndex];

  // Rotate the shelf by one, wrapping around in either direction.
  const rotate = (dir) => setActiveIndex((activeIndex + dir + n) % n);

  // A book that jumps across the wrap seam (e.g. left slot → right slot) should
  // snap instead of sliding all the way across, so suppress its transition on
  // that frame. Compare each book's new offset to its previous one.
  const offs = boards.map((_, i) => relOffset(i, activeIndex, n));
  const prevOffs = useRef(offs);
  const wrapped = offs.map((off, i) => Math.abs(off - prevOffs.current[i]) > 1);
  useEffect(() => {
    prevOffs.current = offs;
  });

  return (
    <>
      <Navbar />
      <main className="teams-page">
        <header className="teams-head">
          <div className="teams-eyebrow">Get to know us</div>
          <h1 className="teams-title">Meet the Teams</h1>
          <p className="teams-hint">
            {isPhone
              ? "Pick a board below to meet its members."
              : "Use the arrows or click a side album to rotate the shelf, then click the center album to open it."}
          </p>
        </header>

        {isPhone ? (
          <TeamsMobileBoards
            boards={boards}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        ) : (
          <>
            <div
              className="tc"
              style={{ "--book-w": `${BOOK_W}px`, "--book-h": `${BOOK_H}px` }}
            >
              <button
                type="button"
                className="tc-arrow"
                aria-label="Previous board"
                onClick={() => rotate(-1)}
              >
                ‹
              </button>

              <div className="tc-viewport">
                <div className="tc-stage">
                  {boards.map((b, i) => {
                    const off = offs[i];
                    const isCenter = off === 0;
                    const style = slotStyle(off);
                    if (wrapped[i]) style.transition = "none";
                    return (
                      <div
                        key={b.id}
                        className={`tc-slot${isCenter ? " is-center" : ""}`}
                        style={style}
                        onClick={isCenter ? undefined : () => setActiveIndex(i)}
                        aria-hidden={!isCenter}
                      >
                        <FlipBook
                          /* remount (closed) whenever the shelf rotates */
                          key={`${b.id}-${activeIndex}`}
                          id={b.id}
                          title={b.label}
                          subtitle="NWVSA"
                          color={b.color}
                          accentColor={b.accentColor}
                          logo={nwvsaLogo}
                          width={BOOK_W}
                          height={BOOK_H}
                          pages={toPages(b.members)}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                className="tc-arrow"
                aria-label="Next board"
                onClick={() => rotate(1)}
              >
                ›
              </button>
            </div>

            <div className="tc-caption" style={{ "--dot": active.color }}>
              <span className="tc-dot" />
              {active.label}
            </div>
          </>
        )}

        {/* Intercollegiate Council — chapter-forward layout echoing the
            original site: each constituent VSA led by its logo. */}
        <section className="icc" aria-label="Intercollegiate Council">
          <div className="icc-head">
            <div className="teams-eyebrow">Across the region</div>
            <h2 className="icc-title">Intercollegiate Council</h2>
            <p className="icc-sub">
              The ICC creates a diverse, visible representation of active
              Vietnamese Student Association chapters across the Pacific
              Northwest — a strong network of developing leaders and
              contributors to NWVSA.
            </p>
          </div>
          <div className="icc-grid">
            {ICC_SCHOOLS.map((s) => (
              <div className="icc-card" key={s.school}>
                <div className="icc-logo">
                  <img src={s.img} alt={`${s.school} logo`} loading="lazy" />
                </div>
                <h3 className="icc-school">{s.school}</h3>
                <ul className="icc-reps">
                  {s.reps.map((r) => (
                    <li key={r.name}>
                      <span className="icc-role">{r.role}</span>
                      <span className="icc-name">{r.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
