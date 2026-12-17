import { useLocation } from "react-router-dom";
import { LANGUAGES, lang, localizePath, messages } from "../../i18n/index.js";
import "./LanguageToggle.css";

/*
 * LanguageToggle — the EN | VI switch in the nav bar.
 *
 * Each side links to the page you're on, in that language. These are plain
 * <a> tags on purpose: on Vietnamese pages the router adds /vi to every
 * <Link>, so a <Link> could never get back to English. The full page load is
 * also what lets the rest of the site treat the language as fixed (see
 * i18n/index.js).
 */
function LanguageToggle() {
  // `pathname` never includes the /vi prefix — the router strips it.
  const { pathname, search, hash } = useLocation();

  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={messages.common.nav.language}
    >
      {LANGUAGES.map(({ code, short, name }) => (
        <a
          key={code}
          href={localizePath(pathname, code) + search + hash}
          lang={code}
          hrefLang={code}
          title={name}
          aria-label={`${short} – ${name}`}
          aria-current={code === lang ? "true" : undefined}
        >
          <span>{short}</span>
        </a>
      ))}
    </div>
  );
}

export default LanguageToggle;
