import Navbar from "../components/Navbar/Navbar.jsx";
import Footer from "../components/Footer/Footer.jsx";
import useScrollReveal from "../hooks/useScrollReveal.js";
import { lang, messages } from "../i18n/index.js";
import { renderDocBlock } from "../components/LegalDocument/LegalDocument.jsx";
import ENGLISH_BLOCKS from "./constitutionContent.js";
import VIETNAMESE_BLOCKS from "./constitutionContent.vi.js";

/*
 * Constitution — NWVSA's governing document, in full.
 *
 * Content is extracted from the org's actual Google Doc constitution, not
 * paraphrased. The doc's plain-text export flattens every list-nesting level
 * back to "1." (each level has its own counter), so constitutionContent.js
 * was rebuilt from the doc's real indentation (margin-left per item) instead
 * — see that file's extraction notes. Two photos from the NWVSA Flickr
 * (2025 Leadership Summit) break up the long read; none of the doc's own
 * embedded images are reused here. Rendering (doc-article/doc-list/etc.) is
 * shared with Policies.jsx via components/LegalDocument.
 *
 * The source document's Articles jump from III straight to V (no IV, likely
 * a leftover from a past amendment that was never renumbered) — renumbered
 * here to run I–XII with no gap, updating every internal cross-reference
 * ("as defined in Article X, Section I", etc.) to match. Section numbers
 * within each Article are untouched, since those weren't affected.
 */

const BLOCKS = lang === "vi" ? VIETNAMESE_BLOCKS : ENGLISH_BLOCKS;

// Insert the second photo right before this heading, as a breather partway
// through the document (first photo sits in the intro). Found by position in
// the English text, since both languages have the same blocks in the same order.
const SECOND_PHOTO_INDEX = ENGLISH_BLOCKS.findIndex(
  (block) => block.text === "ARTICLE VIII - Amendments",
);

const t = messages.constitution;

function Constitution() {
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
            src="/images/NWVSA_Summit2025_Photo1.jpg"
            alt={t.photo1Alt}
            loading="lazy"
          />
          <figcaption>{t.photoCaption}</figcaption>
        </figure>

        {t.officialVersionNote && (
          <p className="doc-note">{t.officialVersionNote}</p>
        )}

        {BLOCKS.map((block, i) => {
          const nodes = [];
          if (i === SECOND_PHOTO_INDEX) {
            nodes.push(
              <figure className="doc-figure reveal" key={`${i}-photo`}>
                <img
                  src="/images/NWVSA_Summit2025_Photo2.jpg"
                  alt={t.photo2Alt}
                  loading="lazy"
                />
                <figcaption>{t.photoCaption}</figcaption>
              </figure>,
            );
          }
          nodes.push(renderDocBlock(block, i));
          return nodes;
        })}
      </article>

      <Footer />
    </>
  );
}

export default Constitution;
