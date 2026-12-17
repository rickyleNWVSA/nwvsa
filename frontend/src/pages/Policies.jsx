import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { lang, messages } from "../i18n/index.js";
import { renderDocBlock } from "../components/LegalDocument/LegalDocument.jsx";
import { ZERO_TOLERANCE_BLOCKS as ENGLISH_BLOCKS } from "./policiesContent.js";
import { ZERO_TOLERANCE_BLOCKS as VIETNAMESE_BLOCKS } from "./policiesContent.vi.js";

/*
 * Policies — NWVSA's standing policies, in full: Zero Tolerance (bullying,
 * discrimination, harassment). Content is transcribed directly from the
 * org's actual policy doc — see policiesContent.js's header comment for how
 * (and the couple of purely presentational liberties taken for a web page,
 * like turning bare "Term is defined as..." sentences into labeled list
 * items).
 *
 * Outline matches Constitution.jsx: same intro-section shell, same shared
 * doc-article/doc-section/doc-list rendering from components/LegalDocument,
 * same Flickr-sourced photo breaking up the read — from the 2025 Leadership
 * Summit album, distinct from the ones Constitution.jsx uses (Photo1/Photo2)
 * so no page repeats an image another page already shows.
 */

const t = messages.policies;
const BLOCKS = lang === "vi" ? VIETNAMESE_BLOCKS : ENGLISH_BLOCKS;

function Policies() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      <section className="section--tint">
        <div className="section-wrap section-wrap--doc">
          <div className="section-eyebrow reveal">{t.eyebrow}</div>
          <h2 className="section-title reveal">
            {t.title}
          </h2>
          <p className="section-body reveal">{t.intro}</p>
        </div>
      </section>

      <article className="doc-body">
        <figure className="doc-figure reveal" style={{ marginTop: 0 }}>
          <img
            src="/images/NWVSA_Summit2025_Photo3.jpg"
            alt={t.photoAlt}
            loading="lazy"
          />
          <figcaption>{t.photoCaption}</figcaption>
        </figure>

        {t.officialVersionNote && (
          <p className="doc-note">{t.officialVersionNote}</p>
        )}

        {BLOCKS.map((block, i) => renderDocBlock(block, `zt-${i}`))}
      </article>

      <Footer />
    </>
  );
}

export default Policies;
