# UI Specification

This document describes the visual system, styling approach, component APIs, motion, accessibility, and responsive rules used in the Juicebox frontend assessment.

## 1. Design source and scope

- Visual source: Figma **Test Design** file (mobile frames, 390×844): Step 1 home, three Step 2.1 tutorial slides, Step 3 first name, Step 4 email, Step 5 confirmation.
- The **Input Result** summary screen is an implementation addition required by the PDF brief; Figma has no summary frame.
- The design is **mobile-first**. Desktop layout is intentionally not designed; media-query scaffolding exists for future desktop work.
- Design tokens and values were taken from the Figma design; the Bagoss display weight was verified in the original Figma file as **400** (line-height 125%, letter-spacing 1%).

## 2. Styling approach

- **One global stylesheet**: `app/globals.css`. No Tailwind, CSS-in-JS, SCSS, or CSS Modules.
- **CSS custom properties** in `:root` hold colors, gradients, typography, sizes/spacing, radii, shadows, focus styles, and motion durations.
- **Swiper base CSS** is imported once in `app/page.tsx` (`import "swiper/css"`).
- **Dynamic custom properties** set at runtime:
  - `--app-height` on `document.documentElement` — visible viewport height from `window.visualViewport` (mobile keyboard support).
  - `--gradient-offset` on the home headline highlight — aligns the text gradient with the `technology` word.
- **Component-scoped properties**: `.result-icon` defines `--icon-rotation-ms`, `--icon-pause-ms`, `--icon-lag-ms` for the confirmation icon animation.
- **Breakpoints** are literal values in media queries (CSS variables cannot be used in `@media`): `601px` (tablet and up) and `1024px` (desktop scaffold).
- **Comments** in code are technical English only.
- Utility classes: `.sr-only` for visually hidden accessible text; `.muted-text` for the two-tone tutorial copy.

### How to style / extend

1. Prefer existing tokens (`var(--...)`) before adding new values.
2. Add new shared values to `:root`; keep component-specific animation values scoped to the component.
3. For desktop work, override layout tokens or add rules inside `@media (min-width: 1024px)`.
4. Keep the 390×844 mobile layout pixel-identical when adding breakpoints; verify with screenshots.

## 3. Design tokens

### Colors

| Token | Value | Usage |
| --- | --- | --- |
| `--background` | `#0c0d10` | Page background, dark text on light buttons |
| `--background-glow` | `#222737` | Radial background glow |
| `--foreground` | `#f8f8fa` | Default text |
| `--white` | `#fafafa` | Headings, borders, white button, placeholders |
| `--accent` | `#c7a1f8` | Focus ring |
| `--purple` | `#cdaaff` | Primary button background |
| `--purple-strong` | `#b488f2` | Active pagination dot |
| `--purple-text` | `#b179ff` | Highlighted word fallback color |
| `--pink` | `#fabbff` | Text gradient start |
| `--cyan` | `#6dddff` | Text gradient end, input caret |
| `--border-soft` | `rgb(255 255 255 / 60%)` | Focused input border, outline button border |
| `--border-subtle` | `rgb(255 255 255 / 40%)` | Unfocused input border |
| `--dot` | `#56565b` | Inactive pagination dot (matches Figma) |
| `--error` | `#ff9f9f` | Validation error text |
| `--surface-raised` | `rgb(255 255 255 / 5%)` | Header icon button background |
| `--surface-submit` | `rgb(255 255 255 / 30%)` | Input submit button background |
| `--placeholder` | `rgb(255 255 255 / 60%)` | Input placeholder |
| `--muted-text` | `rgb(250 250 250 / 50%)` | Tutorial muted copy |
| `--gradient-text` | pink → purple → cyan | Highlighted `technology` word |
| `--gradient-background` | radial glow at top | Default screen background |
| `--gradient-background-tutorial` | radial glow near 207px | Tutorial slide 0 background |

### Typography

| Role | Token(s) | Font / style |
| --- | --- | --- |
| Display headings, tutorial copy, summary | `--font-display`, `--font-size-*`, `--line-height-*`, `--font-variation-display` | Bagoss, weight 400, letter-spacing `.01em` |
| Body / inputs / buttons | `--font-sans`, `--font-size-body` | Söhne, weight 400 |
| Home heading | `--font-size-display` (`28px`, min `25px`) | Bagoss 400, line-height 1.2, centered, max-width 346px |
| Tutorial slide text | `--font-size-tutorial` (`22px`, min `19px`) | Bagoss 400, line-height 1.25, max-width 350px |
| Form prompt / confirmation title | `--font-size-prompt` (`19px`, min `17px`) | Bagoss 400, line-height 1.2 |
| Summary title & values | `--font-size-display` / `--font-size-summary-min` | Bagoss 400 |
| Floating thought labels | `--font-size-thought` (`11px`) | Söhne 400, line-height 1.35 |
| Error text | `--font-size-error` (`14px`) | Söhne 400 |

Fonts are self-hosted in `public/fonts/`: `sohne-buch.otf` (400) and `bagoss.ttf` (variable), declared with `@font-face`.

### Layout, sizing, radii, focus

| Token group | Examples |
| --- | --- |
| Container | `--app-max-width: 600px`, `--content-width: 350px`, `--page-padding: 20px`, `--page-padding-wide: 32px` |
| Headers | `--header-height: 104px`, `--header-height-compact: 86px` |
| Controls | `--control-height: 60px`, `--radius-button: 19px`, `--radius-input: 18px`, `--radius-round: 50%` |
| Icons/shapes | `--icon-button-size: 46px`, `--result-icon-size: 32px`, `--shape-home-width: 300px`, `--shape-tutorial-width: 160px` |
| Focus | `--focus-ring: 2px solid var(--accent)`, `--focus-offset: 4px`, `--focus-offset-wide: 10px` |
| Shadows | `--shadow-icon-button`, `--shadow-white-button` |
| Motion | `--transition-shape: 500ms cubic-bezier(0.22, 1, 0.36, 1)` |

## 4. Components

All components live in `app/components/`.

### `Button`
```tsx
<Button variant="purple" onClick={...}>Get a reality check</Button>
```
- Variants: `purple`, `white`, `outline`, `dot`.
- Accepts `className`, `icon` (optional `ReactNode`), `onClick` and all native button attributes.
- Defaults to `type="button"` unless `type` is provided.
- Renders `.button.button-<variant>` (or `.dot` for `variant="dot"`).

### `IconButton`
```tsx
<IconButton className="icon-button back" label="Go back" icon="/assets/back.svg" iconWidth={16} iconHeight={14} onClick={...} />
```
- Props: `icon` (src), `label` (mapped to `aria-label`), `iconWidth`, `iconHeight`, `className`, `type`, native button props.
- Used for header back/reset and the form submit arrow; icon is decorative (`alt=""`).

### `TextInput`
```tsx
<TextInput id="first-name" label="First name" value={value} onChange={setValue} error={error} />
```
- Props: `id`, `label`, `value`, `onChange`, `error`, optional `type` (`text` | `email`).
- Renders visually hidden `<label>`, input with `required`, `aria-required`, `aria-invalid`, `aria-describedby`, submit `IconButton`, and `role="alert"` error.
- Focus state: border changes from 40% white (`--border-subtle`) to 60% white (`--border-soft`), matching Figma when focused; no outline/underline.

### `Shape`
- Renders a square `<canvas>` (`650×650` internal) inside `.shape`.
- Composites the supplied Lottie mask (`JB2G_Lottie.json`) with the Figma texture (`figma-shape.png`, 274×290 drawn proportionally and centered).
- Shared Lottie mask and extended texture are cached at module level, drawn in `useLayoutEffect` before paint, and paused when no `Shape` is mounted.
- Sizes: home `300px`, tutorial `160px` (max `48vw`), summary icon `32px`.
- Honors `prefers-reduced-motion` by stopping on frame 0.

### `ResultIcon`
- Custom inline SVG (gradient shape + overlay) animated with the Web Animations API.
- CSS variables: rotation `350ms`, pause `900ms`, back-layer lag `40ms`.
- Used on the confirmation screen only; summary uses `Shape`.

## 5. Screens and layout

- Shell: `main.app-shell` — flex column, `height: var(--app-height, 100svh)`, max-width 600px, `overflow-y: auto`, radial background; `::before` overlay fades in on tutorial slide 0.
- Header: centered logo 123×29; optional back button left and reset button right; 104px tall on home/tutorial, 86px on form/result/summary.
- Screen sections: `.screen` flex column fills remaining height.
- Home: thought labels positioned around the 300px blob; `h1`; purple CTA.
- Tutorial: 160px blob, Swiper slides (max 350px copy), dots, full-width Continue/Get started button.
- Form: prompt at top with 29×31 form icon, input pinned to bottom; error message below input.
- Confirmation: 32px custom icon, title, supporting copy, white Continue button.
- Summary (Input Result): 32px Lottie/texture icon, title, `dl` with name and email, white Start again button.

## 6. Motion

| Interaction | Implementation |
| --- | --- |
| Home ↔ tutorial shared blob | GSAP timeline: shape moves/scales `0.5s power3.out`; content fades in `0.3s` |
| Other step changes | Screen fades out `0.2s` (`y: -8px`), enters `0.4s power2.out` (`opacity 0`, `y: 12px`) |
| Outgoing screen clone | Fixed-position clone fades out `0.2s` |
| Tutorial slides | Swiper `speed: 600` (0 under reduced motion); keyboard arrows supported |
| Lottie blob | Loop, 60fps, 123 frames; mask cached and paused when not visible |
| Confirmation icon | Web Animations API rotate 180° and back with 900ms pause, 40ms back-layer lag, opacity blend 1 → 0.9 → 1 |
| Background change | CSS opacity transition `500ms cubic-bezier(0.22, 1, 0.36, 1)` |

Reduced motion (`prefers-reduced-motion: reduce`): Lottie holds frame 0, GSAP navigation is skipped, Lenis is not created, Swiper speed 0, icon rotations disabled, background/scroll transitions disabled.

## 7. Accessibility implementation

- Semantic landmarks: `main`, `header`, labelled `section` per step, `h1` headings, `h2.sr-only` on tutorial.
- Focus handling: auto-focus input on name/email steps, focus screen section after step change, return focus to input on validation error.
- Swiper: `A11y` and `Keyboard` modules, inactive slides `aria-hidden`, per-slide labels, live-region announcements with full slide text; visually hidden full text avoids mid-word screen-reader splits.
- Pagination dots: 24×24 hit area via pseudo-element without visual size change; inactive color kept at Figma value `#56565b` (contrast 2.66:1, accepted design tradeoff).
- Buttons: visible `:focus-visible` outline; icon buttons have accessible labels; header reset label is "Reset" to avoid duplicate "Start again".
- Mobile: tap highlight disabled; `touch-action: manipulation`; keyboard-aware viewport height.
- A full audit with a real screen reader and physical device is recommended before submission.

## 8. Responsive rules

- Mobile-first base styles; no horizontal overflow from 280px to 1440px.
- Fluid text via `clamp()` and fluid thought widths via `min(percentage, max-px)`; at 390×844 the design is pixel-identical.
- `@media (min-width: 601px)`: wider 32px page padding.
- `@media (min-width: 1024px)`: neutral scaffold (container max-width token); add desktop layout here when a desktop design is available.
- Mobile keyboard: height follows `window.visualViewport`; viewport metadata includes `viewportFit: cover` and `interactiveWidget: resizes-content`.
