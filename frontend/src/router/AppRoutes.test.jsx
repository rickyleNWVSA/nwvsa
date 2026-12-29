import { cleanup, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, expect, it } from "vitest";
import renderApp from "@/test/renderApp.jsx";
import sitemap from "../../public/sitemap.xml?raw";

const SITEMAP_PATHS = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname,
);

// Unknown addresses show the homepage, so "does it render?" can't tell a
// working page from a missing route. Comparing against the homepage can.
let homepage;
const pageAt = (path) => {
  const { container } = renderApp(path);
  const html = container.innerHTML;
  cleanup();
  return html;
};

beforeAll(() => {
  homepage = pageAt("/");
});

it("shows the homepage for an unknown address", () => {
  expect(pageAt("/no-such-page")).toBe(homepage);
});

it.each(SITEMAP_PATHS.filter((path) => path !== "/"))(
  "%s has its own page",
  (path) => {
    expect(pageAt(path)).not.toBe(homepage);
  },
);

it.each(SITEMAP_PATHS)("%s only links to pages that exist", (path) => {
  const { container } = renderApp(path);
  const linked = new Set(
    [...container.querySelectorAll('a[href^="/"]')].map(
      (a) => new URL(a.href).pathname,
    ),
  );
  cleanup();
  linked.delete("/");

  expect(linked.size).toBeGreaterThan(0);
  expect([...linked].filter((to) => pageAt(to) === homepage)).toEqual([]);
});

it("changes page when a nav link is clicked", async () => {
  const user = userEvent.setup();
  const { container } = renderApp("/");

  await user.click(screen.getAllByRole("link", { name: "Donations" })[0]);

  expect(container.innerHTML).toBe(pageAt("/donations"));
});
