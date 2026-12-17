import { isValidElement } from "react";
import en from "./en/index.js";
import vi from "./vi/index.js";

/*
 * i18n — which language the page is in, and the text for it.
 *
 * The address decides the language: /vi and /vi/... are Vietnamese, everything
 * else is English. Switching language is a normal page load (see
 * LanguageToggle), so `lang` and `messages` never change while a page is open.
 * That's why they're plain constants here rather than React state — any file
 * can import them, even outside a component.
 *
 * To change wording, edit the matching file in en/ and vi/. To check that the
 * two still line up, run `npm run check:i18n`.
 */
export const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "vi", short: "VI", name: "Tiếng Việt" },
];

export const lang = /^\/vi(\/|$)/i.test(window.location.pathname) ? "vi" : "en";

// The site address of a path in a given language, e.g. "/about" → "/vi/about".
// React Router adds this prefix to every <Link> by itself (see `basename` in
// main.jsx); plain <a href="/..."> links need to call this.
export function localizePath(path, language = lang) {
  if (language !== "vi") return path;
  return path === "/" ? "/vi" : `/vi${path}`;
}

const isGroup = (value) =>
  typeof value === "object" &&
  value !== null &&
  !Array.isArray(value) &&
  !isValidElement(value);

// English text with the translation laid over it, so anything that hasn't been
// translated yet shows in English instead of breaking the page.
function withFallback(base, translation) {
  const merged = { ...base };
  for (const [key, value] of Object.entries(translation)) {
    merged[key] =
      isGroup(value) && isGroup(base[key])
        ? withFallback(base[key], value)
        : value;
  }
  return merged;
}

export const messages = lang === "vi" ? withFallback(en, vi) : en;
