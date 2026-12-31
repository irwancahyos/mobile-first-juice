# Juicebox frontend assessment

A mobile-first Next.js + TypeScript implementation of the Juicebox Frontend Developer Assessment design.

## What this project is

The app follows the flow from the supplied Figma design and brief:

1. **Home** — intro headline, textured blob visual, and **Get a reality check** button.
2. **Walkthrough** — three Swiper slides with pagination dots and **Get started** on the last slide.
3. **Form** — separate steps for first name and email address with validation.
4. **Confirmation** — personalised message ("Thanks, `<Name>`! ...") and **Continue**.
5. **Input Result** — additional summary screen showing the submitted name and email (required by the brief, not present in Figma).

The visual blob on Home, Walkthrough, and Input Result combines the supplied Lottie animation (as a mask) with the textured image exported from Figma.

## Preview
<img width="421" height="724" alt="image" src="https://github.com/user-attachments/assets/9866fd21-f76b-4a20-a4a9-65b3584f71bf" />

Link Preview = https://mobile-first-juice.bchdims.workers.dev/

Note = Please install https://chromewebstore.google.com/detail/phone-simulator-free-mobi/ckejmhbmlajgoklhgbapkiccekfoccmk to see the result in mobile view or just open the web using phone

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript 5 (`strict`) |
| Styling | Plain CSS + CSS custom properties (`app/globals.css`), no CSS framework |
| Animation | GSAP (transitions), Lenis (smooth scrolling), lottie-web (supplied Lottie JSON), Web Animations API (confirmation icon), CSS transitions |
| Carousel | Swiper 11 (`swiper/react`, `A11y` and `Keyboard` modules) |
| Fonts | Local files: Söhne (400) and Bagoss (400) via `@font-face` |
| Tooling | ESLint 9 + `eslint-config-next`, `tsc --noEmit` |

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Optional checks:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

To open the dev server from a phone on the same Wi-Fi:

```bash
npm run dev -- -p 3001 -H 0.0.0.0
```

Then open `http://<your-computer-lan-ip>:3001` on the phone.

## Project structure

```text
app/
  page.tsx                 # main flow/state (home → tutorial → form → result → summary)
  layout.tsx               # metadata, viewport, root layout
  globals.css              # design tokens + all styling
  slides.tsx               # tutorial slide copy (accessible text + visual markup)
  styles.d.ts              # global CSS module declarations
  components/
    Button.tsx             # reusable pill/dot button (purple | white | outline | dot)
    IconButton.tsx         # reusable round icon-only button (back, reset, submit)
    TextInput.tsx          # reusable labelled input with error state
    Shape.tsx              # Lottie mask + Figma texture composited on canvas
    ResultIcon.tsx         # custom animated SVG icon on the confirmation screen
public/
  assets/                  # Lottie JSON, texture, icons, logo
  fonts/                   # Söhne and Bagoss font files
docs/
  REQUIREMENTS.md          # PDF requirements, traceability, Figma vs PDF gap analysis
  UI-SPEC.md               # styling approach, tokens, components, motion, responsive rules
  BRANCHING-STRATEGY.md    # Git workflow, branch naming, PR description and UI evidence rules
```

## Implementation notes

- **Reusable components**: all buttons use `Button` or `IconButton`; inputs use `TextInput`; the blob uses `Shape`.
- **Lottie + texture**: `Shape` caches the Lottie mask and texture at module level, composites the texture proportionally inside the Lottie mask, draws before paint to avoid transition flicker, and pauses when hidden.
- **Accessibility**: labelled inputs, `role="alert"` errors, focus management between steps, Swiper A11y + Keyboard, live-region slide announcements, reduced-motion support, visible focus styles, and 24px pagination dot hit areas.
- **Mobile keyboard**: `.app-shell` height follows `window.visualViewport` (`--app-height`) so the header stays visible and the input stays above the keyboard.
- **Responsive readiness**: mobile-first with breakpoint scaffold (`601px` tablet, `1024px` desktop). Desktop layout is not designed because Figma only provides mobile screens.
- **Assessment materials**: runtime assets and fonts are stored in `public/`; the original assessment source folder (PDF, font archive, Lottie) has been removed from the workspace after copying what the app needs.

## Deployment (Cloudflare Pages)

The app is configured as a static export (`output: "export"` in `next.config.ts`), so it can be deployed to **Cloudflare Pages**:

- **Framework preset**: Next.js (Static HTML Export) or None
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Node.js**: 20 or later
- **Project name**: `mfj-app` → `https://mfj-app.pages.dev`

OpenNext/Workers configuration is not required for Pages and has been removed from the repository. `public/_headers` is included for static asset caching.

## Git workflow

All current work lives on `main` (the repository is still local; commit and remote setup are pending). For future changes or contributions:

- Branch from `main` using a typed name: `feat/<short-name>`, `fix/<short-name>`, `refactor/<short-name>`, `docs/<short-name>`, or `chore/<short-name>`.
- Commit with conventional messages (`feat: ...`, `fix: ...`).
- Open a Pull Request back to `main` with a description covering what changed, what it was before, and how to test it.
- UI-related PRs must include screenshot/video evidence (before/after, mobile 390×844 minimum) and note reduced-motion behavior.

See [docs/BRANCHING-STRATEGY.md](docs/BRANCHING-STRATEGY.md) for the full workflow, PR template, and checklist.

## Documentation

- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — PDF requirements, traceability, and differences between the PDF brief and Figma.
- [docs/UI-SPEC.md](docs/UI-SPEC.md) — styling approach, design tokens, component API, motion, accessibility, responsive rules.
- [docs/BRANCHING-STRATEGY.md](docs/BRANCHING-STRATEGY.md) — Git workflow, branch naming, PR description, and UI evidence requirements.
