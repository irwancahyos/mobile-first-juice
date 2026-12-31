# Requirements and gap analysis

This document maps the Juicebox Frontend Developer Assessment brief (PDF and recruiter email) to the implementation, and records differences between the brief/PRD and the supplied Figma design.

Sources:
- **PDF brief**: Juicebox Frontend Developer Assessment (reviewed during setup; the original assessment folder was removed after required assets/fonts were copied into `public/`).
- **Recruiter email**: adds responsive/accessible expectations and asks the code to be structured with media queries so a desktop version can be implemented in the future; notes that the Figma file currently only contains mobile designs.
- **Figma**: "Test Design" file, mobile frames only (390×844): Step 1 home, three Step 2.1 tutorial slides, Step 3 first name, Step 4 email, Step 5 confirmation.

## 0. Requirements from the PDF (brief content)

### Overview
- Homepage with a Lottie animation
- Walkthrough tutorial screens using Swiper
- Multistep form with various fields
- Results page with a Lottie animation

Use Next.js, CSS variables, and reusable components. Accessibility and pixel-perfect implementation are key.

### 1. Homepage
- **Features:** Implement a Lottie animation using GSAP and Lenis. Include a button that navigates to the form section.
- **Requirements:**
  - Use GSAP for animation.
  - Integrate Lottie.
  - Implement smooth scrolling with Lenis.
  - Ensure the button is accessible (focus states, ARIA labels if needed).

### 2. Walkthrough Tutorial Screens
- **Features:** Create a series of tutorial screens using Swiper.js with a "Get Started" button.
- **Requirements:**
  - Use Swiper.js for the tutorial screens.
  - Ensure each screen matches the design specifications.
  - Add a "Get Started" button on the last slide that navigates to the multistep form.

### 3. Multistep Form
- **Features:** Implement a form with the following fields:
  - First Name (text input)
  - Email address (email input)
- **Requirements:**
  - Create reusable form components (e.g., TextInput, SelectDropdown).
  - Validate the form fields (e.g., required fields, appropriate formats).
  - Ensure the form is accessible (labels, error messages, tab order).
  - Use CSS variables for styling.
  - Match the form's design and ensure it is pixel-perfect.

### 4. Results Page
- **Features:** Display a result message.
- **Requirements:**
  - Display user input summary.

### Technical Requirements
- **Framework:** Next.js & TypeScript
- **Styling:** CSS variables, ensure pixel-perfect design implementation
- **Components:** Use reusable components wherever possible
- **Accessibility:** Ensure the application meets accessibility standards
- **Animations:** Use GSAP for animations and integrate Lottie for Submission
- **Code Repository:** Submit code through a Git repository i.e GitHub
- **Readme File:** Include a README with instructions on how to run the project locally, along with other relevant information
- **Deployed Version:** Optional (e.g., Vercel, Netlify)

### Evaluation Criteria
- **Functionality:** The application should work as described in the requirements.
- **Code Quality:** Clean, readable, and maintainable code.
- **Design Fidelity:** The application should match the provided Figma design pixel-perfectly.
- **Accessibility:** Ensure the application is accessible.
- **Reusable Components:** Proper use of reusable components.
- **CSS Variables:** Effective use of CSS variables for theming and styling.
- **Animations:** Smooth and performant animations using GSAP and Lottie.

### Additional notes from the recruiter email
- Ability to implement a responsive and accessible design.
- Ability to structure the code using **media queries** so a desktop version can be implemented in the future.
- The Figma file currently only includes mobile designs.

## 1. Flow requirements

| Requirement | Implementation | Status |
| --- | --- | --- |
| Homepage with Lottie animation, GSAP, Lenis smooth scrolling, and button to begin | `app/components/Shape.tsx` renders supplied Lottie as a mask with the Figma texture; GSAP shared transition home ↔ tutorial; Lenis initialised with `autoRaf`; **Get a reality check** button | Met |
| Button accessible (focus states, ARIA labels if needed) | `Button` component, visible `:focus-visible` ring, text label | Met |
| Walkthrough tutorial screens using Swiper.js | Three `SwiperSlide`s, `Swiper` with `A11y` + `Keyboard` modules | Met |
| Each tutorial screen matches design specifications | Copy, two-tone muted text, blob, dots, Continue/Get started states per slide | Implemented; spot-checked at 390×844 |
| "Get Started" button on last slide navigates to multistep form | Last slide switches CTA to **Get started** → `name` step | Met |
| Multistep form: First Name (text) and Email (email) | Separate `name` and `email` steps with `TextInput` | Met |
| Reusable form components (e.g. TextInput, SelectDropdown) | `TextInput` reused for both fields; `Button`, `IconButton` reused across screens | Met (no dropdown needed — not in Figma) |
| Validate required fields and formats | Empty name and invalid email errors with `role="alert"` + `aria-describedby` | Met |
| Form accessible: labels, error messages, tab order | Hidden `<label>`, `required`, `aria-required`, `aria-invalid`, input → submit tab order, focus management | Met |
| Use CSS variables for form styling | All form styling uses `:root` tokens | Met |
| Form design pixel-perfect | Layout, 60px input, 1px border (40% blur / 60% focus), 31px submit button | Implemented; spot-checked |
| Results page displays result message | Confirmation screen: "Thanks, `<Name>`! Now, it's time to get a reality check." + "This will take 2-3 minutes." | Met |
| Results page displays user input summary | Additional **Input Result** screen shows Name and Email after Continue | Met via extra screen (not in Figma) |
| Lottie animation on results page | Lottie + texture icon on the **Input Result** summary screen (32×32); confirmation screen keeps custom animated SVG icon | Met via summary screen |

## 2. Technical requirements

| Requirement | Implementation | Status |
| --- | --- | --- |
| Next.js and TypeScript | Next.js 15 App Router, React 19, TypeScript strict; `npm run typecheck`, `npm run build` pass | Met |
| CSS variables and pixel-perfect design | Tokenised colors/typography/spacing/layout/motion in `app/globals.css`; mobile design matched and spot-checked; full cross-device pixel audit is recommended before submission | Met with verification note |
| Reusable components | `Button`, `IconButton`, `TextInput`, `Shape`, `ResultIcon`; no raw `<button>` in `app/page.tsx` | Met |
| Accessibility | Labels, live regions, focus handling, Swiper a11y/keyboard, reduced motion, 24px dot hit areas; real screen-reader audit still recommended | Implemented; formal audit pending |
| Animations with GSAP and Lottie integration | GSAP transitions, Lenis smooth scroll, Lottie mask on home/tutorial and Lottie summary icon, Web Animations API confirmation icon | Met |
| Git repository (GitHub) | Repository initialised locally; commit/push pending | Pending |
| README with local setup | `README.md` covers project overview, stack, run commands, structure, docs | Met |
| Deployment | Optional in PDF | Configured for Cloudflare Pages static export (`output: "export"`, build output `out`); deploy via Pages dashboard |

## 3. Recruiter email additions

| Expectation | Implementation |
| --- | --- |
| Responsive and accessible implementation | Mobile-first fluid layout (`clamp()`, `min()`), no horizontal overflow 280–1440px, keyboard-aware mobile viewport, focus/a11y handling |
| Code structured with media queries so desktop can be implemented later | Breakpoint scaffold in `app/globals.css` (`601px` tablet, `1024px` desktop neutral block), container token `--app-max-width`; desktop layout intentionally not invented |
| Figma currently only includes mobile design | Mobile layout is the pixel reference; desktop rules are scaffold-only |

## 4. Figma vs PRD/PDF gaps and decisions

| Topic | PDF / PRD | Figma | Implementation / decision |
| --- | --- | --- | --- |
| Input summary screen | Results page must show result message **and** user input summary | Step 5 only shows the personalised message and Continue; no summary frame | Added **Input Result** screen after Continue showing name + email; its layout is an implementation decision |
| Lottie on results | Overview mentions "Results page with a Lottie animation"; detailed section only asks for message + summary | Step 5 icon is a static flat purple blob; Motion tab has no tracks | Confirmation keeps a custom animated SVG icon; the extra summary screen renders the supplied Lottie + texture at 32×32 |
| Home CTA destination | "button that navigates to the form section" | Flow is Home → 3 tutorial slides → form | Followed Figma flow (Home → tutorial → form) because tutorial screens are separately required |
| Lenis smooth scrolling | Required | Mobile frames fit one screen; no scrollable content shown | Lenis initialised on the app; smooth scrolling has no visible scroll area in the supplied design |
| Form fields / components | Name + email; `SelectDropdown` mentioned only as an example (`e.g.`) | Only name and email steps | Built name/email only with reusable `TextInput`; no dropdown added |
| Responsive / desktop | PDF does not mention desktop; email asks for responsive code + media queries for future desktop | Mobile frames only | Mobile-first implementation + breakpoint scaffold; no desktop layout designed |
| Figma browser/OS chrome | Web application brief | Frames include iOS status bar, keyboard, Safari chrome | Chrome is provided by the device/browser, not rendered by the app |
| Copy details | Not specified | "This will take 2-3 minutes." (hyphen) | Matched Figma copy exactly (`2-3`) |
| Typography | Not specified | Bagoss display font; original file properties show weight 400, line-height 125%, letter-spacing 1% | Verified in the original Figma file and matched in CSS (Bagoss 400, line-height 1.25, letter-spacing .01em) |
| Blob asset | Supplied Lottie JSON is flat purple morphing blob; Figma shows textured blob | Textured blob image (274×290) plus static frame | Combined: Lottie mask filled with Figma texture drawn proportionally; interpreted animation timing because Figma has no motion tracks |

## 5. Verification snapshot

- `npm run typecheck`, `npm run lint` (0 errors, 2 `no-img-element` warnings), and `npm run build` pass; `npm run build` produces the static `out/` directory for Cloudflare Pages.
- Browser checks: validation, focus flow, Swiper keyboard/a11y, reduced motion, responsive 280–1440px, mobile keyboard simulation, tap-highlight handling, home ↔ tutorial transition continuity.
- Visual regression checks at 390×844 before/after non-visual refactors: identical within 1/255 gradient dithering noise.
- Remaining work: Git commit/push; non-blocking follow-ups are a real screen-reader/device audit and the two ESLint `no-img-element` warnings.
