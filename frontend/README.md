# Frontend structure and conventions

How this Vite + React site is organized, and where new files go. For setup and
deployment, see the [main README](../README.md).

## Folders

```
frontend/
├── TESTING.md            How we test the site
├── index.html            Page shell: title, social media preview, favicon
├── vite.config.js        Vite settings, including the @ alias
├── playwright.config.js  Settings for the browser tests
├── jsconfig.json         Tells editors about the @ alias
├── e2e/                  Browser tests
├── public/               Files copied to the site as they are
└── src/
    ├── main.jsx          Starts the app
    ├── App.jsx           Wraps every page
    ├── router/           Which address shows which page
    ├── pages/            One folder per page
    ├── components/       Pieces shared between pages
    ├── hooks/            Shared React hooks
    ├── styles/           Site-wide CSS and design tokens
    ├── test/             Setup and helpers for the unit tests
    └── assets/
        ├── fonts/
        └── images/
            ├── chapters/     School VSA logos
            ├── cpp/          CPP logos and program photos
            ├── headshots/    bod/, cabinet/, eboard/, icc/
            ├── photos/       Event and community photos
            └── sponsors/     Sponsor logos
```

A page or component folder holds everything only it uses:

```
pages/Constitution/
├── Constitution.jsx
└── constitutionContent.js

components/Navbar/
├── Navbar.jsx
├── Navbar.css
└── Navbar.test.jsx
```

If a second page needs something, move it to `components/`, `hooks/` or
`styles/`.

## Imports

- Same folder: start with `./`
- Anywhere else in `src/`: start with `@/`, which means `src/`. Avoid `../`.
- Include the file extension, and import the file itself. Vite recommends both
  for speed, so we don't use `index.js` files that only re-export other files.

```jsx
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar/Navbar.jsx";
import useScrollReveal from "@/hooks/useScrollReveal.js";
import omsiLogo from "@/assets/images/sponsors/omsi.png";
import "./Donations.css";
```

Be careful when reordering imports that load CSS. When two rules conflict, the
one loaded later can win.

## Images and fonts

Put them in `src/assets/` and import them:

```jsx
import campPhoto from "@/assets/images/photos/camp-2024-group.jpg";

<img src={campPhoto} alt="NWVSA members at the 2024 Leadership Camp" />
```

In CSS, use `url("@/assets/images/photos/camp-2024-group.jpg")`.

If a file is missing or misspelled, the build stops with an error. Files that
nothing imports aren't uploaded with the site.

Use `public/` only for files that need a fixed address, such as `robots.txt`
and the social media preview image in `index.html`. Vite doesn't check these,
so a wrong path there fails silently.

## Names

| What | Style | Example |
|---|---|---|
| Page and component files and folders | PascalCase | `FlipBook/FlipBook.jsx` |
| Hooks | camelCase, starting with `use` | `useMediaQuery.js` |
| Other JavaScript files | camelCase | `policiesContent.js` |
| Unit tests | the file they test, plus `.test` | `Navbar.test.jsx` |
| Images and their folders | lowercase with hyphens | `camp-2024-group.jpg` |

Match capital letters exactly. A wrong capital works on most Macs and Windows
computers but fails on the Linux server that builds the preview site.

## Adding a page

1. Create `src/pages/YourPage/YourPage.jsx`, with `YourPage.css` if needed.
2. Add its route in `src/router/AppRoutes.jsx`.
3. Add its address to `public/sitemap.xml`. The tests read this file, so they
   check the new page from then on.

## Testing

We write tests before the code. [TESTING.md](TESTING.md) explains how, which
kind of test to write, and what's covered so far.

## Before you push

```
npm run lint
npm test
npm run test:e2e
```

GitHub runs the same checks on every pull request.
