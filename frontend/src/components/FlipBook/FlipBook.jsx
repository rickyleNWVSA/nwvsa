import { useState } from 'react'
import { messages } from '../../i18n/index.js'
import './FlipBook.css'

const t = messages.common.book

/*
 * FlipBook — a CSS-driven page-turn "book".
 *
 * How it works:
 *  - Each physical leaf has a checkbox. A full-face <label> toggles it, and a
 *    generated CSS rule rotates the leaf 180° (page turn) and bumps its
 *    z-index so it lands correctly on the left-hand stack.
 *  - The leaf checkboxes are controlled by `pageIndex` (how many leaves are
 *    currently flipped) instead of being independently uncontrolled, so the
 *    previous / next page arrow buttons can move through them deterministically —
 *    clicking leaf i's own label still toggles just that leaf, matching the
 *    original behavior exactly (only the topmost leaf is ever reachable to
 *    click, so this never changes what was clickable before).
 *
 * Props:
 *  - id       : REQUIRED-ish unique string. Every element id and every generated
 *               CSS selector is namespaced with it, so you can render MANY
 *               FlipBooks on one screen (e.g. inside a carousel).
 *  - title / subtitle : text on the front cover.
 *  - color    : cover base color (a gradient is derived from it).
 *  - accentColor : page-flip ("next page") button color. Defaults to the
 *               site's near-black so covers that don't specify one keep the
 *               original look.
 *  - width / height   : book size in px (drives leaves + open-cover offset).
 *  - pages    : a flat array of React nodes. Two consecutive entries become the
 *               front and back of one physical leaf.
 */
export default function FlipBook({
  id = 'fb',
  title = 'Meet the Teams',
  subtitle = 'NWVSA',
  color = '#dc143c',
  accentColor = '#1d1d1f',
  logo = null,
  width = 380,
  height = 580,
  pages = [],
}) {
  // Group the flat pages array into physical leaves (front + back).
  const leaves = []
  for (let i = 0; i < pages.length; i += 2) {
    leaves.push({ front: pages[i], back: pages[i + 1] ?? null })
  }
  const n = leaves.length
  const stageId = `${id}-stage`

  // Whether the front cover is open. Controlled (like the leaves) so the close
  // button can shut it.
  const [open, setOpen] = useState(false)
  // How many leaves are currently flipped (0 = showing leaf 1's front).
  const [pageIndex, setPageIndex] = useState(0)
  // Close the book: flip every page back and swing the cover shut together, so
  // it reopens on the first page.
  const closeBook = () => {
    setPageIndex(0)
    setOpen(false)
  }
  const toggleLeaf = (idx) =>
    setPageIndex((p) => (p > idx ? idx : idx + 1))

  // With k leaves flipped, the open spread shows pages[2k - 1] on the left
  // (the back of leaf k) and pages[2k] on the right (the front of leaf k + 1).
  // So the last page, pages[m - 1], is visible once floor(m / 2) leaves are
  // flipped. That gives floor(m / 2) + 1 spreads with content. When m is even,
  // the last spread puts the final page on the left, opposite the back cover.
  const m = pages.length
  const stops = Math.floor(m / 2) + 1
  // Advance one spread; after the last spread with content, wrap to the first.
  const nextPage = () => setPageIndex((p) => (p + 1 >= stops ? 0 : p + 1))
  // Go back one spread; from the first spread, wrap to the last one. The
  // clamp covers a reader who clicked the last leaf over to the empty spread
  // beside the back cover, which sits past the last stop.
  const prevPage = () =>
    setPageIndex((p) => (p <= 0 ? stops - 1 : Math.min(p, stops) - 1))

  // 1-based page numbers visible in the current spread, for the counter.
  const firstVisible = Math.min(pageIndex === 0 ? 1 : 2 * pageIndex, m)
  const lastVisible = Math.min(2 * pageIndex + 1, m)
  const pageLabel =
    firstVisible === lastVisible
      ? `${firstVisible}`
      : `${firstVisible}–${lastVisible}`

  // Per-leaf stacking + flip rules, all scoped to this instance's stage id.
  //   restZ : higher for earlier leaves so leaf 1 sits on top of the right stack.
  //   flipZ : higher for later leaves so the last-flipped leaf sits on top of
  //           the left stack. All values stay below the cover (99) / above back.
  const leafCss = leaves
    .map((_, idx) => {
      const i = idx + 1
      const restZ = n - i + 1
      const flipZ = n + i
      return (
        `#${stageId} .leaf-${i}{z-index:${restZ};}\n` +
        `#${stageId} input#${id}-leaf-${i}-toggle:checked ~ .flipbook .leaf-${i}` +
        `{transform:rotateY(-180deg);z-index:${flipZ};}`
      )
    })
    .join('\n')

  // Open-the-cover rules (scoped): slide the book right so the open spread stays
  // centered, and swing the front cover open. The page-nav buttons, counter and
  // close button only make sense once the cover is open, so they're hidden
  // until then.
  const coverCss =
    `#${stageId} input#${id}-cover-toggle:checked ~ .flipbook` +
    `{transform:translateX(calc(var(--book-w) / 2));}\n` +
    `#${stageId} input#${id}-cover-toggle:checked ~ .flipbook .front-cover` +
    // Same duration as the closing swing in FlipBook.css. The z-index drop
    // waits until the cover is halfway (edge-on), so it stays in front of the
    // pages until then.
    `{transform:rotateY(-180deg);` +
    `transition:transform var(--cover-duration),z-index 0s calc(var(--cover-duration) / 2);` +
    `z-index:1;}\n` +
    `#${stageId} input#${id}-cover-toggle:checked ~ .flipbook .page-nav{display:flex;}\n` +
    `#${stageId} input#${id}-cover-toggle:checked ~ .flipbook .page-close-btn{display:block;}`

  return (
    <div
      className="flipbook-stage"
      id={stageId}
      style={{
        '--book-w': `${width}px`,
        '--book-h': `${height}px`,
        '--cover-color': color,
        '--accent-color': accentColor,
      }}
    >
      {/* generated stacking/flip/cover rules, scoped to this instance */}
      <style>{`${leafCss}\n${coverCss}`}</style>

      {/* Hidden toggles — must be siblings of .flipbook for the CSS ~ selector. */}
      <input
        type="checkbox"
        className="flip-toggle"
        id={`${id}-cover-toggle`}
        checked={open}
        onChange={(e) => setOpen(e.target.checked)}
      />
      {leaves.map((_, idx) => (
        <input
          key={idx}
          type="checkbox"
          className="flip-toggle"
          id={`${id}-leaf-${idx + 1}-toggle`}
          checked={pageIndex > idx}
          onChange={() => toggleLeaf(idx)}
        />
      ))}

      <div className="flipbook">
        {/* FRONT COVER */}
        <div className="front-cover">
          <label htmlFor={`${id}-cover-toggle`} aria-label={t.open} />
          {/* Content sits on its own face that hides when the cover flips open,
              so the title/logo never show up mirrored on the back. */}
          <div className="cover-face">
            {logo ? <img className="cover-logo" src={logo} alt="" /> : null}
            <div className="cover-eyebrow">{subtitle}</div>
            <h2 className="cover-title">{title}</h2>
            <div className="cover-hint">{t.clickToOpen}</div>
          </div>
        </div>

        {/* LEAVES */}
        {leaves.map((leaf, idx) => {
          const i = idx + 1
          return (
            <div className={`leaf leaf-${i}`} key={i}>
              <div className="leaf-face front">
                <label htmlFor={`${id}-leaf-${i}-toggle`} aria-label={t.turnPage} />
                <div className="leaf-content">{leaf.front}</div>
              </div>
              <div className="leaf-face back">
                <label htmlFor={`${id}-leaf-${i}-toggle`} aria-label={t.previousPage} />
                <div className="leaf-content">{leaf.back}</div>
              </div>
            </div>
          )
        })}

        {/* BACK COVER */}
        <div className="back-cover">
          <div className="cover-eyebrow">{subtitle}</div>
          <div className="cover-hint">{t.theEnd}</div>
        </div>

        {/* Hidden until the cover is open (see coverCss above). */}
        <button
          type="button"
          className="page-nav-btn page-close-btn"
          aria-label={t.close}
          onClick={closeBook}
        >
          ×
        </button>

        {/* Hidden until the cover is open (see coverCss above). Both arrows
            wrap: next from the last spread goes to the first, and previous
            from the first spread goes to the last. */}
        {n > 0 && (
          <div className="page-nav">
            <button
              type="button"
              className="page-nav-btn page-prev-btn"
              aria-label={t.previousPage}
              onClick={prevPage}
            >
              ‹
            </button>
            <span className="page-counter" aria-live="polite">
              {pageLabel} / {m}
            </span>
            <button
              type="button"
              className="page-nav-btn page-next-btn"
              aria-label={t.nextPage}
              onClick={nextPage}
            >
              ›
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
