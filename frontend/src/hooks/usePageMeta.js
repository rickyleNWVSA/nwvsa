import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LANGUAGES, lang, localizePath, messages } from "../i18n/index.js";

// Always the real site, never window.location.origin — otherwise the GitHub
// Pages preview would tell search engines that it is the official copy.
const SITE = "https://northwestvsa.com";

// Update the matching tag in <head>, adding it the first time.
function setLink(selector, attributes) {
  let link = document.head.querySelector(selector);
  if (!link) {
    link = document.createElement("link");
    document.head.append(link);
  }
  for (const [name, value] of Object.entries(attributes)) {
    link.setAttribute(name, value);
  }
}

/*
 * usePageMeta — keeps the <head> tags search engines read in step with the
 * current page and language: the title and description, the page's own address
 * (canonical), and where to find it in each language (hreflang).
 */
export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description } = messages.common.meta;
    document.title = title;
    document.head
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);

    const path = pathname.replace(/\/+$/, "") || "/";
    const address = (code) => SITE + localizePath(path, code);

    setLink('link[rel="canonical"]', { rel: "canonical", href: address(lang) });
    for (const { code } of LANGUAGES) {
      setLink(`link[hreflang="${code}"]`, {
        rel: "alternate",
        hreflang: code,
        href: address(code),
      });
    }
    // For visitors whose language is neither of these.
    setLink('link[hreflang="x-default"]', {
      rel: "alternate",
      hreflang: "x-default",
      href: address("en"),
    });
  }, [pathname]);
}
