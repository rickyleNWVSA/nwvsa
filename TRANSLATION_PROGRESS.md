# Vietnamese translation: progress notes

Temporary file for picking this work up again. **Delete it once the feature is
merged into `main`.** The lasting instructions for editing text are in
[README.md](README.md), under "English and Vietnamese".

Last updated: December 17, 2026

## Where things stand

The English/Vietnamese toggle is built and working on all 10 pages. The
Vietnamese text is an AI draft and **has not been reviewed by a fluent speaker**.

- Branch: `feature/vietnamese-translation`, from `develop`
- Pushed to GitHub as a backup; not merged into `develop` yet

## Next steps

- [ ] Send the review spreadsheet to a fluent NWVSA member
- [ ] Reviewer settles the "Key terms" tab first, since those words repeat everywhere
- [ ] Reviewer checks the remaining tabs
- [ ] Apply the corrections to the Vietnamese files, then run `npm run check:i18n`
- [ ] Look over the `/vi` pages again, since longer wording can change the layout
- [ ] Merge into `develop` (can happen before or after the review; not decided yet)
- [ ] Merge `develop` into `main`, only after the review
- [ ] Delete this file

**Review spreadsheet:** `/Users/matthewbacarro/Desktop/NWVSA-Vietnamese-review.xlsx`.
It's on Matthew's computer, not in this repo. Corrections go in the yellow
columns. To apply one, search the Vietnamese files for the draft text in that row.

## Decisions made

| Topic | Decision |
|---|---|
| Method | Translation files in the repo, not Google Translate. Its website widget was reportedly retired October 1, 2026, it can cause errors in React sites, and its wording can't be corrected |
| Who translates | AI draft, then review by a fluent NWVSA member |
| Constitution and Policies | Fully translated, with a note that the English version is official |
| Addresses | Vietnamese pages are at `/vi/...`; English addresses are unchanged |
| Language choice | Set by the address only. It isn't remembered between visits |
| Left in English | Names of people, schools and sponsors, pronouns, event themes, emails, and the `/carousel-demo` page |

## Questions for the reviewer or board

- Is "Hội Sinh viên Việt Nam Hoa Kỳ Tây Bắc" the official Vietnamese name? It
  came from the banner in the homepage photo, which appears to spell "Nam" as "Năm".
- Are the board titles right? For example, "Hội trưởng" for President and
  "Ban Nội các" for Cabinet Board. The full list is in the "Key terms" tab.
- Does "Bi Annual Gala" in the Constitution mean twice a year or every two years?

## Existing problems, not fixed

These were on the site before this work.

- **Constitution:** the English cites "Article III Section 5" (twice) and
  "Section VIII Section 2.2", which don't exist. The Vietnamese repeats them on
  purpose. The board would need to correct both languages.
- **About page:** "501(c)(3)" displays as "501©(3)" because of the body font
  (Manrope).

## How it works

Paths are inside `frontend/`.

| What | Where |
|---|---|
| Language detection, English fallback | `src/i18n/index.js` |
| Page text | `src/i18n/en/` and `src/i18n/vi/` |
| Legal documents | `src/pages/constitutionContent.vi.js`, `src/pages/policiesContent.vi.js` |
| Toggle | `src/components/LanguageToggle/` |
| `/vi` prefix for the router | `src/main.jsx` |
| Search engine tags | `src/hooks/usePageMeta.js`, `public/sitemap.xml` |
| Vietnamese heading spacing | end of `src/styles/globals.css` |
| Check for missing translations | `scripts/check-i18n.mjs` |

- Switching language reloads the page on purpose, so the language never changes
  while a page is open.
- The toggle must stay a plain `<a>`. A `<Link>` would add `/vi` back.
- The burger menu now appears at 1200px instead of 1100px, to fit the toggle.
- The lint rule `react/only-export-components` is off for `src/i18n/` only.
- The site's code download grew by about 26 KB compressed.
- Link previews on social media are still in English, because those services
  don't run the site's JavaScript.

## Already checked

- English wording is identical to before on every page.
- All 10 Vietnamese pages fit at six widths from 375px to 1440px, with no page errors.
- The toggle, page refresh, album books and role pop-ups work in Vietnamese.
- `npm run check:i18n` and `npm run build` pass. `npm run lint` shows only the
  two warnings that were there before.

Not tested: the live server (northwestvsa.com) or the GitHub Pages preview.
