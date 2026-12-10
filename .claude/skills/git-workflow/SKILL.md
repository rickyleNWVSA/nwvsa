---
name: git-workflow
description: This repo's actual branching model (Gitflow), branch/commit naming conventions, and how GitHub Issues/Labels/Milestones are used to track website work. Use this whenever creating a branch, writing a commit message, opening a PR, filing or triaging a GitHub issue, assigning labels, setting up or updating a milestone, or asked about this project's git/GitHub process — including requests like "make a branch for X", "what should I name this branch", "file an issue for this", "what label does this need", or "is this ready for a release branch". Don't rely on the simplified main+feature habit from earlier in this project's history — that's been superseded by the Gitflow model below.
---

# NWVSA git & GitHub workflow

This repo tracks website work as GitHub Issues grouped into Milestones, while
cabinet members keep sending requests through their own Google Sheet. The two
systems feed each other: a request from the sheet that belongs to a real goal
becomes an issue under that goal's milestone.

The team adopted full **Gitflow** rather than the simpler main+feature model
this project used earlier on — a `develop` branch now exists on the remote.
If you're picking up older habits from this project's history (branching
straight off `main`, PRs into `main`), that's legacy behavior from before this
decision; follow the model below instead.

## Branches

Five kinds of branch, each with a job:

| Branch | Cut from | Merges into | Purpose |
|---|---|---|---|
| `main` | — | — | Production. Every commit on it is known-good, deployed code. |
| `develop` | `main` (once) | — | Integration branch. Default base for new work. |
| `feature/*` | `develop` | `develop` | One feature or issue. |
| `release/*` | `develop` | `develop` **and** `main` | Stabilizing a batch of features for shipping. No new features here — only bug fixes, docs, and release-prep chores. |
| `hotfix/*` | `main` | `main` **and** `develop` | An urgent production bug that can't wait for the next release. |

The flow end to end: `develop` branches off `main` once, and stays the
integration point. Feature branches fork from `develop` and merge back into
`develop` — **never straight into `main`**. When `develop` has accumulated
enough for a release, cut a `release/*` branch from it; that's also the
natural point to open a PR reviewing the accumulated feature commits. When
the release is ready, merge the release branch into both `develop` and
`main`. If `main` breaks in production, cut a `hotfix/*` branch from `main`,
fix it, and merge the fix into both `main` and `develop` so the fix isn't
lost on the next regular release.

### Naming a branch

```
<prefix>/<description>
```

- **Prefixes**: `feature/` (or `feat/`), `bugfix/` (or `fix/`), `hotfix/`,
  `release/`, `chore/` (dependency bumps, docs, non-code tasks)
- Lowercase letters, numbers, and hyphens between words; dots only for
  version numbers
- No consecutive, leading, or trailing hyphens or dots
- Include the issue number when there is one, so the branch is traceable to
  its issue: `feature/issue-42-donate-button-mobile`
- Keep it short but specific enough that someone reading just the branch
  name knows what it's for

Examples: `feature/add-login-page`, `fix/donate-button-overlap`,
`hotfix/security-patch`, `release/v1.2.0`, `chore/update-dependencies`.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

Common types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.
Add a scope in parens when it helps (`feat(api): ...`). Mark a breaking
change with `!` right after the type/scope, a `BREAKING CHANGE:` footer, or
both for emphasis.

```
feat: allow provided config object to extend other configs

BREAKING CHANGE: `extends` key in config file is now used for extending
other config files
```

```
fix: prevent racing of requests

Introduce a request id and a reference to latest request. Dismiss
incoming responses other than from the latest request.

Reviewed-by: Z
Refs: #123
```

Reference an issue anywhere — a commit message, a PR description, a
comment — with `#14`; GitHub turns it into a link. Writing `Closes #14` in a
**PR description** closes that issue automatically on merge, so issues don't
need to be closed by hand.

## GitHub Issues

An issue is one unit of work: a bug, a task, or a request. It needs:

- **Title** — short and specific. "Donate button overlaps footer on mobile",
  not "Fix donate page."
- **Description** — what's wrong or needed; repro steps if it's a bug; what
  "done" looks like.
- **Assignee** — the one person responsible for it right now.
- **Labels** — one type label and one priority label at minimum (see below).
- **Milestone** — the goal this contributes to, if it contributes to one.

**Keep issues small.** An issue should be finishable in a few days at most.
A request like "build the events page" is really several issues — the
layout, the event list, the calendar link — so progress stays visible and
each piece fits inside one sprint. When a cabinet request from the Google
Sheet is actually this size, split it before filing rather than creating one
big tracking issue.

### Labels

Every issue gets one Type label and one Priority label; the rest apply as
needed. Keep the label list short enough to stay usable — don't add new ones
casually.

| Label | Group | Meaning |
|---|---|---|
| `bug` | Type | Something is broken or behaving wrongly |
| `feature` | Type | New functionality or a meaningful improvement |
| `content` | Type | Text, images, or page content changes |
| `design` | Type | Layout, styling, or visual changes |
| `p1` | Priority | Do first: broken, blocking, or time-sensitive |
| `p2` | Priority | Important, planned for the current or next sprint |
| `p3` | Priority | Nice to have, whenever there's room |
| `from-nonprofit` | Source | Came from the nonprofit's Google Sheet |
| `blocked` | Status | Can't move forward until something else happens — say what, in a comment |

## Milestones

A milestone is a goal, not a time box — it groups the issues that add up to
an outcome and shows a progress bar as they close (e.g. "8 of 12 issues
closed"). Examples: *Donation page live*, *Events page*, *Site launch*,
*Accessibility fixes*.

- Every issue gets **at most one** milestone; small one-off fixes can have
  none.
- A cabinet request that belongs to a bigger goal goes under that goal's
  milestone rather than floating free.
- Give a milestone a due date only when there's a real deadline behind it —
  an event or campaign the nonprofit is working toward — not by default.
- If time-boxed sprint planning is needed later, it layers on top via
  GitHub Projects iterations; until then, a milestone with a due date can
  double as a sprint goal.

## Putting it together

Starting a new piece of work:

1. Check whether an issue already exists for it; if not, file one — title,
   description, assignee, type + priority labels, and a milestone if it
   serves a tracked goal.
2. Branch from `develop` (or from `main` only for a `hotfix/*`), named per
   the convention above and ideally carrying the issue number.
3. Commit using Conventional Commits as you go.
4. Open the PR against `develop` (against `main` for a hotfix, against both
   for a release), with `Closes #<issue>` in the description so merging
   closes the issue automatically.
