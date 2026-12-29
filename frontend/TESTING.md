# Testing

How we test the site, and how to add tests. Keep this up to date: when you add
a new kind of test, a helper or a rule, or close one of the
[gaps](#not-covered-yet), change it here in the same pull request.

## Running the tests

Run these in `frontend/`:

| Command | What it does |
|---|---|
| `npm run test:watch` | Reruns the unit tests each time you save. Use this while you work. |
| `npm test` | Runs all the unit tests once |
| `npm run test:e2e` | Builds the site, then runs the browser tests on it |
| `npm run test:e2e -- --headed` | The same, but you can watch the browser (first run `npx playwright install chromium`) |
| `npm run lint` | Checks for common code mistakes |

Before running the browser tests for the first time, and after updating
Playwright, run `npx playwright install chromium`.

## Which kind of test to write

| | Unit tests | Browser tests |
|---|---|---|
| Where | Next to the code: `Navbar.jsx` → `Navbar.test.jsx` | `e2e/`, named `*.spec.js` |
| Runs in | jsdom, a simulated browser (Vitest and Testing Library) | Real Chromium (Playwright) |
| Use for | Most things: what shows, what a click does | What needs a real browser: CSS, scrolling, image loading |

Start with a unit test, because they're faster. jsdom doesn't lay out the page
or load our CSS files, so it can't tell you whether something is visible,
covered up or in the right place.

## Test first

We write the test before the code:

1. Run `npm run test:watch`.
2. **Red:** write a test for what you want, and watch it fail. If it passes
   already, it isn't testing the change.
3. **Green:** write just enough code to make it pass.
4. **Refactor:** tidy up while the tests stay green.

For a bug, start with a test that fails because of the bug. It then stops the
bug from coming back.

```jsx
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import renderApp from "@/test/renderApp.jsx";

it("moves to another board", async () => {
  const user = userEvent.setup();
  renderApp("/teams"); // the whole site, opened at this address
  const caption = document.querySelector(".tc-caption");
  const before = caption.textContent;

  await user.click(screen.getByRole("button", { name: "Next board" }));

  expect(caption).not.toHaveTextContent(before);
});
```

Changes that are only text, images or styling don't need a new test.

## Rules

- **Test what the site does, not its wording.** Names, roles and event details
  change often, and updating them shouldn't break a test. Compare things on the
  page with each other instead, as the example above does.
- **Allow for empty content.** The Opportunities page can have no open
  positions, for example, so its tests skip themselves when there are none.
- **Find things the way a visitor would**, by role and name:
  `getByRole("button", { name: "Menu" })`. Use a CSS class only when there's no
  good alternative.
- **Don't skip or delete a failing test to get a pull request through.** Fix the
  code, or change the test if the behavior was meant to change.

## Helpers

| Helper | What it does |
|---|---|
| `src/test/renderApp.jsx` | Renders the whole site at an address |
| `src/test/mockMediaQuery.js` | Pretends to be a phone or a computer: `mockMediaQuery(true)` makes the site's screen-size checks match |
| `src/test/setup.js` | Runs before each test file, and fills in browser features jsdom lacks |
| `e2e/fixtures.js` | Blocks other websites during browser tests. Import `test` and `expect` from here, not from Playwright. |

## What's covered

| Area | Unit | Browser |
|---|---|---|
| Every page in `public/sitemap.xml` | Has its own page; its links lead to pages that exist | Opens directly, with no errors or broken images |
| Navigation | Phone menu opens and closes | Phone menu works; new pages start at the top |
| Flip books | Page order, wrapping, closing | Opens, turns and closes |
| Meet the Teams | Moving between boards; the phone list; footer links to a board | Footer links to a board |
| Opportunities | Role details open and close | Closes with Escape |
| Constitution and Policies | Headings, lists and tables; no content left out | |
| Scroll animations | Elements are revealed; cleanup | |
| The build | | Includes `.htaccess`, `robots.txt`, `sitemap.xml` and the social media image |

New pages are covered by the first row as soon as they're in the sitemap.

### Not covered yet

- **Links to a section of a page**, such as `/about#goals`. Tests check that
  the page exists, not the section. The footer's links to team boards are the
  exception.
- **How pages look.** Nothing compares screenshots.
- **Accessibility**, such as color contrast and labels.
- **Safari and Firefox.** Browser tests use Chromium only.
- **`.htaccess` rules.** We check that the file is there, not that its
  redirects work.
- **Other websites we link to**, such as the donation and application forms.

## On GitHub

The same checks run on every pull request, and before `main` deploys. See
[Tests and automatic checks](../README.md#tests-and-automatic-checks).

If a check fails:

1. Open it from the pull request and look for the first failing step.
2. Run the same command on your computer (see [above](#running-the-tests)).
3. For a browser test, download `playwright-report` from the run's
   **Artifacts** and unzip it, then open `index.html`. It's kept for 7 days.

A check that passes on your computer but not on GitHub is often a wrong capital
letter in a file name, which only matters on Linux.
