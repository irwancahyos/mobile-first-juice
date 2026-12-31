# Branching strategy

This document defines the Git workflow for contributing to this project. It keeps `main` stable and makes changes easy to review, especially UI changes.

## Current state

- All current work lives on **`main`**.
- The repository is still local; commit and remote setup (GitHub) are pending at the time of writing.
- Once a remote exists, `main` becomes the shared stable branch for submission and review.

## Model: GitHub flow (short-lived branches + PR)

`main` is always the source of truth. Any new idea, feature, fix, or documentation change should be developed on its own branch created from `main`, then merged back through a Pull Request (PR).

### Branch naming

Use lowercase kebab-case with a type prefix:

| Prefix | Use for | Example |
| --- | --- | --- |
| `feat/` | New feature or visible behavior | `feat/input-summary-screen` |
| `fix/` | Bug fix or regression | `fix/mobile-keyboard-overlap` |
| `refactor/` | Code/structure change without behavior change | `refactor/button-component` |
| `docs/` | Documentation only | `docs/branching-strategy` |
| `chore/` | Tooling, dependencies, config | `chore/eslint-setup` |

Keep names short and descriptive; optionally include an issue number (`feat/123-summary-screen`). Do not use spaces or uppercase.

### Workflow

1. Start from an up-to-date `main`:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Create a branch:
   ```bash
   git checkout -b feat/input-summary-screen
   ```
3. Make small, focused commits using conventional commit messages:
   ```text
   feat: add input summary screen
   fix: keep input above mobile keyboard
   refactor: extract Button component
   docs: add branching strategy
   ```
4. Run the checks before pushing:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```
5. Push the branch and open a PR to `main`:
   ```bash
   git push -u origin feat/input-summary-screen
   ```
6. Fill in the PR description (see template below), request review, then merge into `main` only after approval. Delete the branch after merging.
7. Never push directly to `main` once the remote is shared; keep PRs small and focused on one change.

## Pull Request description requirements

Every PR must explain what changed and why. For UI-related PRs, evidence is mandatory.

### Required sections

1. **Summary** — what this PR changes and why.
2. **Before / After** — what the behavior or UI was before, and what it becomes after.
3. **Changes** — bullet list of files/features affected (include screenshots or video links for UI work).
4. **Evidence** — for UI changes:
   - screenshot or screen recording of the affected screen/state,
   - include **before and after** when changing existing UI,
   - capture mobile at **390×844** (the design reference) and mention any other viewport tested,
   - video/GIF for animations, transitions, keyboard behavior, or interactions,
   - note reduced-motion behavior when motion is affected.
5. **How to test** — steps to reproduce/verify, plus commands run (`typecheck`, `lint`, `build`).
6. **Notes / risks** — known limitations, follow-ups, or deviations from Figma (link to `docs/REQUIREMENTS.md` when relevant).

### PR template

```markdown
## Summary
<!-- What changed and why -->

## Before / After
<!-- Before: ... | After: ... -->

## Changes
- ...

## UI Evidence
<!-- Required for UI changes. Attach screenshots/video, before/after, mobile 390x844. -->
- Mobile (390x844):
- Other viewports tested:
- Reduced motion checked: yes/no

## How to test
1. ...
Commands run:
- [ ] npm run typecheck
- [ ] npm run lint
- [ ] npm run build

## Notes / risks
<!-- Known limitations, follow-ups, or design decisions -->
```

## Examples

- `feat/dark-mode-toggle` → PR to `main` with summary, before/after screenshots, reduced-motion check.
- `fix/form-error-focus` → PR to `main` with explanation of focus return, keyboard test notes.
- `docs/ui-spec` → PR to `main` with documentation summary only.

## Review checklist

- [ ] Branch started from latest `main` and targets `main`.
- [ ] Scope is focused; no unrelated refactors mixed into a UI change.
- [ ] `typecheck`, `lint`, and `build` pass.
- [ ] UI PR includes before/after screenshots or video (mobile 390×844 at minimum).
- [ ] Accessibility and reduced-motion behavior considered.
- [ ] Requirements/design decisions documented or linked (`docs/REQUIREMENTS.md`, `docs/UI-SPEC.md`).
