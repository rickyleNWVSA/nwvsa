# NWVSA
Official Northwest VSA page

This is NWVSA's first custom-built webpage, developed from scratch rather than using pre-built templates. Our goal is to provide hands-on web development experience for members in our region through practical work with HTML, CSS, and JavaScript while leveraging AI tools. We're using our existing WordPress site as a reference for content and design inspiration. When contributing, please create your own branch and submit a pull request for review before merging to main. Have questions? Feel free to reach out to ricky.le@nwvsa.org to schedule a discussion about next steps for the website.

## Structure

- `frontend/` — the Vite + React site. See [its README](frontend/README.md) for
  how the code is organized and where new files go.

There's no backend yet.

### Running the frontend

Requires Node 22.22.2+ / 24.15+ / 26+ (the test tools' minimum).
`frontend/.nvmrc` pins Node 22 — run `nvm use` in `frontend/` if you have nvm
installed.

```
cd frontend
nvm use   # optional, if you use nvm
npm install
npm run dev
```

### Tests and automatic checks

`npm test` runs the unit tests and `npm run test:e2e` runs the browser tests.
See [TESTING.md](frontend/TESTING.md) for how to write them.

GitHub Actions runs these for you:

| When | What runs |
|---|---|
| A pull request is opened or updated | Lint, unit tests, build and browser tests (`ci.yml`) |
| `develop` is pushed | The same checks |
| `main` is pushed | The same checks. If they pass, the preview site is updated and the build is saved for the live site (`deploy-github-pages.yml`) |

### Deploying to northwestvsa.com (IntraServer)

The live site is updated by hand, using the build that passed the checks:

1. On GitHub, open **Actions → Deploy dev preview to GitHub Pages** and choose
   the latest successful run on `main`.
2. Under **Artifacts**, download `site`. It's kept for 30 days; after that, use
   **Run workflow** to make a new one.
3. Unzip it and upload the **contents** to IntraServer's `public_html/`,
   including `.htaccess`. Files starting with a dot are hidden by default; on a
   Mac, press Cmd+Shift+. to show them.

To build it yourself instead, run `npm ci` and `npm run build` in `frontend/`,
then upload the contents of `frontend/dist/`.

The build includes:
- `.htaccess` — forces HTTPS, redirects `www.northwestvsa.com` to the bare
  domain, and serves `index.html` for client-side routes (`/about`, `/teams`,
  etc.) so deep links and page refreshes don't 404.
- `robots.txt` and `sitemap.xml` — both reference `northwestvsa.com`; update
  them if the domain ever changes.

No backend or environment variables are needed — this is a fully static
build.

### Dev preview on GitHub Pages

Every push to `main` that passes the checks deploys to
**https://rickyleNWVSA.github.io/** via
`.github/workflows/deploy-github-pages.yml`. This is a preview mirror only —
production is `northwestvsa.com`, deployed separately as described above.

> **Not working at the moment (December 2026):** the preview repo is named
> `NWVSA.github.io`, so GitHub serves it under a `/NWVSA.github.io/` subpath and
> the page loads blank. Renaming the repo to `rickyleNWVSA.github.io` fixes it.
> Remove this note once that's done.

This works with zero path/config changes because the workflow publishes
into a dedicated `rickyleNWVSA.github.io` repo, which GitHub serves at the
root (no `/nwvsa/` subpath) — matching the root-relative paths already used
throughout this codebase.

One-time setup (already done if this section still exists, but documented
for reference):
1. Create an empty public repo named exactly `rickyleNWVSA.github.io`. The part
   before `.github.io` has to match the account that owns it, or the site won't
   be served at the root.
2. Create a fine-grained GitHub PAT scoped to just that repo with
   **Contents: Read and write**.
3. Add it as a repository secret named `PAGES_DEPLOY_TOKEN` on this
   (`nwvsa`) repo under Settings → Secrets and variables → Actions.

You can also trigger a deploy manually from the Actions tab
(`workflow_dispatch`) without pushing to `main`.

