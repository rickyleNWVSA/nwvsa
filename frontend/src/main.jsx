import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { lang } from "./i18n/index.js";
import "./styles/globals.css";
import App from "./App.jsx";

// The browser's own scroll restoration otherwise fights with
// useScrollToTop (AppRoutes.jsx) on every client-side navigation — it
// tries to restore whatever scroll position it has associated with the
// new history entry, landing well below the top even after we've
// explicitly scrolled to (0, 0). Taking manual control hands scroll
// position fully to our own code.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

// Tells browsers and screen readers which language the page is in, and turns on
// the html[lang="vi"] styles.
document.documentElement.lang = lang;

// On Vietnamese pages every route and <Link> sits under /vi.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={lang === "vi" ? "/vi" : "/"}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
