# Music Mandi Frontend: Final Audit (Phases 7 and 8)

|                           |                                                                                                                                                                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Date**                  | 2026-12-05                                                                                                                                                                                                                                                                                       |
| **Scope**                 | The public website: `/`, `/about`, `/contact`, `/artists/submit`, `/tele-ads`, `/tele-ads/create` and `/tele-ads/login`, plus the shared chrome (announcement bar, nav, mobile menu, footer, toast, custom cursor). Dashboards are out of scope, as in [`FRONTEND_AUDIT.md`](FRONTEND_AUDIT.md). |
| **What this is**          | An independent re-assessment after Phases 0 to 6. Every check below was re-run on the final production build; the earlier "Resolved" statuses were not taken on trust.                                                                                                                           |
| **Source of truth**       | [`PRODUCT.md`](../PRODUCT.md), [`DESIGN.md`](../DESIGN.md), [`FRONTEND_AUDIT.md`](FRONTEND_AUDIT.md), [`DECISIONS.md`](DECISIONS.md)                                                                                                                                                             |
| **Changes in this batch** | Three newly found defects were fixed (below). Nothing was redesigned, no dependency was added and no backend code changed. Nothing was committed, pushed or deployed, and nothing was submitted for real.                                                                                        |
| **Evidence**              | [`fix-evidence/phase-7-8/`](fix-evidence/phase-7-8/)                                                                                                                                                                                                                                             |

## Audit Health Score

| #         | Dimension                | Original (2026-12-04)    | Final                   | Key finding now                                                                                                                                                                      |
| --------- | ------------------------ | ------------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1         | Accessibility            | 2 / 4                    | **3 / 4**               | Every automated and scripted check passes WCAG 2.2 AA. Held below 4 until a real screen-reader pass confirms it; AAA is not approached (and was never a requirement).                |
| 2         | Performance              | 2 / 4                    | **4 / 4**               | Slow-4G LCP 1.5–1.6 s on every measured route (was up to 3.8 s), CLS 0, no idle work off-screen.                                                                                     |
| 3         | Theming                  | 2 / 4                    | **3 / 4**               | The token system wins everywhere; colours and radii are consolidated by role. Module CSS still writes documented values as literals, and 57 font sizes sit off the documented scale. |
| 4         | Responsive design        | 3 / 4                    | **4 / 4**               | 175 views (7 routes × 21 widths + 4 landscape sizes): no sideways scroll, no clipped text, nothing under the nav.                                                                    |
| 5         | Implementation integrity | 2 / 4                    | **4 / 4**               | The live site renders what its code says. Every remaining detector finding is a documented brand choice.                                                                             |
| **Total** |                          | **11 / 20** (Acceptable) | **18 / 20** (Excellent) |                                                                                                                                                                                      |

**Scoring note.** The original audit's limits still apply: lab measurements on one machine, Chromium only, emulated touch, and no real screen reader or physical device. The accessibility score moves to 4 only after the manual checks listed below pass.

## Implementation Integrity Verdict

**Pass.** The site expresses one coherent, product-specific system, "The Midnight Stage":

- one pink → orange → marigold gradient over a blue-black room;
- poster-scale Arial headlines with one Georgia italic phrase;
- Courier eyebrows;
- motion about music (records, equalisers, marquees).

The four mechanical problems the original audit found are gone:

- `cn()` keeps the site's tokens (CQ-01);
- no unlayered reset overrides components (CQ-02);
- no stylesheet cancels its own rules (CQ-03);
- transitions target the properties that change (ANI-02).

The detector's remaining warnings were each checked in context (see [Design-system advisories](#design-system-advisories-83)).

## Executive Summary

- **Score: 11 / 20 → 18 / 20.**
- **The 73 original issues:**
  - all 73 meet their acceptance criteria on the final build, or an approved exception is recorded;
  - none has regressed.
- **New defects found in this audit:** 3, all P3, all fixed.
  - **NEW-01:** a stray full stop in the announcement on small phones.
  - **NEW-02:** a floating badge clipping text on phones.
  - **NEW-03:** a disallowed ARIA role on the hero slides.
- **No P0, P1 or P2 issue is open.**
- **Tests on the final build:**
  - lint, typecheck and the build pass;
  - 54/54 unit tests;
  - 91/91 e2e tests on both the dev server and the production build;
  - 42/42 keyboard-only user journeys;
  - 15/15 fresh acceptance checks.
- **Before release:**
  - a real screen-reader pass and real-device performance checks;
  - the deployment environment variables;
  - the product and infrastructure decisions listed at the end.

## How this audit was run

All checks ran against a production build (`pnpm build` + `next start`). The server ran with dummy values for `SENDGRID_API_KEY`, `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET`. Every probe also aborted or mocked `/api/integrations/*`, so nothing could be sent.

| Area               | Tool                                          | What was checked                                                                                                                                                    |
| ------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design system      | Impeccable `detect` on the source             | The 83 design-system advisories and 4 other findings, each classified.                                                                                              |
| Design system      | Impeccable `detect` on the rendered pages     | All 7 routes at 1280 × 800 and 390 × 844.                                                                                                                           |
| Accessibility      | Lighthouse (axe-core) through Chrome DevTools | All 7 routes on mobile; home and the login redirect on desktop.                                                                                                     |
| Accessibility      | Playwright focus probe                        | Every Tab stop on all routes at 390 and 1440 px (361 stops): ring contrast against the real background, clipping, cover by the fixed header, visibility.            |
| Accessibility      | Playwright contrast probe                     | Every visible text run on all routes at 390, 800 and 1440 px (1,726 scored runs), measured against the rendered pixels behind it.                                   |
| Accessibility      | WCAG 1.4.12 text-spacing probe                | 6 routes at 390 and 1440 px.                                                                                                                                        |
| Journeys           | Keyboard-only user journeys                   | Desktop 1440, tablet 800 (touch), mobile 390 (touch), and both mobile and desktop with reduced motion. No clicks and no `fill()`.                                   |
| Responsive         | Responsive matrix                             | 7 routes × 21 widths (320–1920 px) + 4 landscape sizes, with the bar shown and dismissed; plus the login redirect.                                                  |
| Responsive         | Targeted probes                               | Modals, tap areas, field borders, the TELE ADs video copy, the About story, the nav over bright bands, the closing disc, and Contact and Submit Music field parity. |
| Motion             | Emil Kowalski animation catalog               | A source sweep of all public motion: easing, duration, physicality, interruptibility, performance, accessibility, cohesion.                                         |
| Motion and loading | Phase 4/5 probe                               | Animations, video and logo requests, cursor, Lenis, no-JS, returning visitor.                                                                                       |
| Performance        | `perf-probe`                                  | Audit and Slow 4G profiles, 2 runs per route.                                                                                                                       |
| Performance        | Request diff                                  | Home requests against the frozen Phase 4/5 build in the same session.                                                                                               |

## Verification of the 73 original issues

Each row says what was checked on the final build in this audit. "e2e" names the spec file that tests it; every e2e test passed on both servers.

### Visual design

| Issue  | Status         | Fresh evidence                                                                                                                                                    |
| ------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VIS-01 | Pass           | Announcement computes 9 px at 390 and 619 px, and 11 px at 620 and 1440 px.                                                                                       |
| VIS-02 | Pass           | Footer links 12 px. Social links Muted Gray `rgb(144, 161, 185)`, white on hover.                                                                                 |
| VIS-03 | Pass           | TELE ADs FAQ 13 px / 1.4; date-picker days 12 px; unselected campaign chips #d8dce4.                                                                              |
| VIS-04 | Pass (DEC-053) | Inner-page headlines weigh 400 and About 700, as decided.                                                                                                         |
| VIS-05 | Pass           | Nav labels over both bright bands 4.98:1 or better at 1440 × 900, 390 × 844, 1440 × 620 and 390 × 560; tinted at every overlapping position. e2e `visual-phase6`. |
| VIS-06 | Pass           | Contact and Submit Music labels, inputs and focus: computed-style diff is empty. e2e `visual-phase6`.                                                             |
| VIS-07 | Pass           | e2e at 320, 390 and 1440 px. The related small-phone punctuation issue is fixed as NEW-01.                                                                        |
| VIS-08 | Pass           | −0.05em. e2e `visual-phase6`.                                                                                                                                     |
| VIS-09 | Pass           | No `violet-*` in public code; the badge's Button Ink measures 5.40:1 on the gradient.                                                                             |
| VIS-10 | Pass           | Disc clear of the headline by 21 px or more at every 16 px step from 640 to 1920 px. e2e `visual-phase6`.                                                         |

### Responsive

| Issue          | Status                         | Fresh evidence                                                                                                                                                                                                                                                                                                                                                          |
| -------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RES-01         | Pass                           | `scrollWidth` equals `clientWidth` on all 175 matrix views. e2e `responsive-phase3`.                                                                                                                                                                                                                                                                                    |
| RES-02, RES-03 | Pass                           | On every matrix view, the first content starts below the nav, with the bar shown and dismissed. e2e `responsive-phase3`.                                                                                                                                                                                                                                                |
| RES-04         | Pass                           | No story text left of x = 0. It starts 6 px in while dimmed, the agreed 12 px nudge inside the 18 px gutter. Dimmed text 6.09:1; readable without JS (e2e).                                                                                                                                                                                                             |
| RES-05         | Pass                           | 0 card or centre overlaps at 42 widths from 621 to 950 px. e2e `site` (BUG-09).                                                                                                                                                                                                                                                                                         |
| RES-06         | Pass (DEC-053)                 | Logo, section and footer edges equal at 320, 390, 630, 800, 1024, 1440 and 1920 px, and never decreasing (18 → 42 px).                                                                                                                                                                                                                                                  |
| RES-07         | Pass                           | e2e `a11y-interactions`.                                                                                                                                                                                                                                                                                                                                                |
| RES-08         | Pass                           | Both campaign dialogs at 320–620 px, with the keyboard open: no clipping, top and bottom reachable; the preview is one column below 620 px. e2e `responsive-phase3`.                                                                                                                                                                                                    |
| RES-09         | Pass (accepted bound, Phase 3) | Hamburger hit area 46 × 44; remove buttons and age thumbs 24 × 24; budget slider 24 px tall; no overlaps. The announcement × is 44 px wide but 39–41 px tall: it runs to the top of the screen, and a taller area would reach into the nav, where the hamburger sits below it. This bound was recorded in Phase 3 and accepted in review; it passes SC 2.5.8 (24 × 24). |
| RES-10         | Pass                           | e2e `responsive-phase3`.                                                                                                                                                                                                                                                                                                                                                |

### Animation

| Issue  | Status         | Fresh evidence                                                                                                              |
| ------ | -------------- | --------------------------------------------------------------------------------------------------------------------------- |
| ANI-01 | Pass           | About scrolled to the footer: 0 layouts. No About keyframe animates `left` or `border-color`. e2e `perf-animation-phase45`. |
| ANI-02 | Pass           | Slide change runs an 800 ms `translate` transition; the mobile menu a 720 ms `translate` transition.                        |
| ANI-03 | Pass           | 0 empty pixels and 0 seam jump at 390, 1440 and 1920 px. e2e `perf-animation-phase45`.                                      |
| ANI-04 | Pass           | With reduced motion, Lenis is off and the tilt stays at its resting pose; the reduced-motion journeys pass.                 |
| ANI-05 | Pass (DEC-053) | The unused ring token is absent from the theme and DESIGN.md.                                                               |
| ANI-06 | Pass           | Hover gives the 3 px lift plus a 6.6 px lean, with 1 layout in 31 pointer moves. e2e `a11y-interactions`.                   |
| ANI-07 | Pass           | Idle `requestAnimationFrame` calls: 0 on touch and on mouse.                                                                |

### Accessibility

| Issue              | Status          | Fresh evidence                                                                                                                                                                                                                                                        |
| ------------------ | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A11Y-01            | Pass            | 361 Tab stops: every drawn ring is 4.47:1 or better against the real background (median 19.5:1), 0 clipped, 0 focused while invisible. In the journeys, every reached control showed a ring.                                                                          |
| A11Y-02, A11Y-03   | Pass (DEC-052)  | Button Ink on the gradient everywhere. The tilted badges measure 5.37–5.40:1 inside the pill. e2e `a11y-phase2c`.                                                                                                                                                     |
| A11Y-04            | Pass            | Journeys at 800 and 390 px: the menu opens with focus inside, and Escape closes it back to its button. e2e.                                                                                                                                                           |
| A11Y-05            | Pass            | The pause control toggles rotation by keyboard. With reduced motion the slideshow starts stopped and stays on slide 1 for 9 s.                                                                                                                                        |
| A11Y-06            | Pass            | e2e `a11y-interactions`. Lighthouse's agentic-browsing accessibility-tree audit is now 100 on home (after NEW-03).                                                                                                                                                    |
| A11Y-07            | Pass            | e2e `a11y-phase2c`.                                                                                                                                                                                                                                                   |
| A11Y-08            | Pass            | Journey: "Pause motion" stops every infinite loop (0 running) and is still paused on the next route.                                                                                                                                                                  |
| A11Y-09, A11Y-10   | Pass            | e2e `a11y-interactions`.                                                                                                                                                                                                                                              |
| A11Y-11 to A11Y-21 | Pass            | e2e `a11y-forms` (24 tests). Keyboard-only journeys complete Contact, Submit Music and the 5-step campaign builder at three widths, each with its file picker, dialog and focused confirmation.                                                                       |
| A11Y-22            | Pass (decision) | `/tele-ads/login` redirects to `/tele-ads`. e2e.                                                                                                                                                                                                                      |
| A11Y-23            | Pass            | e2e. Under WCAG 1.4.12 text spacing, open answers grow to fit (0 px cut).                                                                                                                                                                                             |
| A11Y-24            | Pass            | Contrast probe, 1,726 runs. The 32 flags are 20 disabled stepper steps (exempt as inactive controls), 9 tilted-badge probe artefacts (5.37:1 measured inside the pill), 2 for the `aria-hidden` decorative ✳, and 1 for the greeting under the badge (NEW-02, fixed). |
| A11Y-25            | Pass            | The first Tab is a visible skip link and Enter moves focus to `<main>` (journeys). Lighthouse finds no landmark or title issue.                                                                                                                                       |
| A11Y-26 to A11Y-28 | Pass            | e2e `a11y-phase2c`. Lighthouse accessibility is 100 on six routes; home is 96, only for the documented hero-dot target size.                                                                                                                                          |

### Performance

| Issue   | Status         | Fresh evidence                                                                                                                                                                  |
| ------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PERF-01 | Pass           | No-JS e2e: every About block is visible. Slow-4G About LCP 1.53–1.58 s.                                                                                                         |
| PERF-02 | Pass           | One hero video until the next slide is due; none with Save-Data or reduced motion.                                                                                              |
| PERF-03 | Pass           | Phones get the TELE ADs phone poster first; its video starts after `load` (2.8 s). The Tamasha 640 px poster.                                                                   |
| PERF-04 | Pass           | No `w=640` logo request; partner runway 41 KB.                                                                                                                                  |
| PERF-05 | Pass           | PRODUCT.md holds the dated production baseline; the final numbers are below.                                                                                                    |
| PERF-06 | Pass           | 0 idle `requestAnimationFrame` on touch, and no Lenis.                                                                                                                          |
| PERF-07 | Pass           | Returning visitor: CLS 0, nav at the top from first paint. e2e.                                                                                                                 |
| PERF-08 | Pass           | No Geist and no preconnect on public pages. e2e.                                                                                                                                |
| PERF-09 | Pass (DEC-055) | One Tamasha logo request. `/images` and `/silderlogo` are cached for a day with background revalidation, deliberately not `immutable`, because the file names aren't versioned. |
| PERF-10 | Pass           | Home transfer by `load` + 6 s equals the Phase 4/5 build (793.0 vs 793.2 KiB, same session). Route JS stays at the reduced Phase 4/5 level.                                     |

### Code quality

| Issue        | Status         | Fresh evidence                                                                                                                                                                                                                |
| ------------ | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CQ-01        | Pass           | `cn.test.ts` (in the 54 unit tests); VIS-01 renders.                                                                                                                                                                          |
| CQ-02        | Pass           | No unlayered universal reset; the VIS-02 and VIS-03 values render.                                                                                                                                                            |
| CQ-03        | Pass           | 0 duplicate selector blocks in `TargetingSection.module.css`; RES-05 passes.                                                                                                                                                  |
| CQ-04, CQ-05 | Pass           | e2e `responsive-phase3` and `a11y-forms`.                                                                                                                                                                                     |
| CQ-06        | Pass           | `shared.css`: 0 `!important` and 0 duplicate selector blocks.                                                                                                                                                                 |
| CQ-07        | Pass           | Public code holds only these colour literals: the four documented pinks, the brand stops, the selection orange and one callout tint. It has one error colour and no `text-rose-*` or `violet-*`. Advisories 140 → 83 (below). |
| CQ-08        | Pass (DEC-053) | e2e `visual-phase6`. The Phase 6 dead-CSS scans are clean. `MultiSelectField` is kept for possible dashboard use, as decided.                                                                                                 |

## Newly discovered defects

| ID     | Severity | Issue                                                                                                                                                                                                                       | Fix                                                                                                                                                                                                             | Verified                                                                                                                                 |
| ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| NEW-01 | P3       | **Announcement punctuation on small phones.** In the flex row, the full stop after "NEW" started a separate two-line text block and floated above the line, so the bar read "NEW" followed by a stray "." (320 and 360 px). | The message is one inline run (`<span><b>NEW</b>. Tamasha Music is live…&nbsp;</span>`), so "NEW." and the sentence wrap together. The `&nbsp;` gap and the unbroken "Watch →" are kept. `AnnouncementBar.tsx`. | Same line at 320 and 360 px. VIS-07 e2e updated to read the new span. Before/after: `fix-evidence/phase-7-8/{before,after}/ann-320.png`. |
| NEW-02 | P3       | **The "100+ Platforms / Worldwide" badge clipped the dashboard greeting on phones.** The tops of "Good evening, Areeb." were covered (2–22 glyph pixels) from 320 to 430 px.                                                | On phones the badge sits 12 px higher (`top-8` → `top-5`); from 640 px it keeps `sm:top-12`. `OnePlatformSection.tsx`.                                                                                          | 0 covered pixels at 18 widths from 320 to 1920 px. Before/after: `greeting-390.png`.                                                     |
| NEW-03 | P3       | **Hero slides used `role="group"` on `<article>`.** ARIA in HTML doesn't allow that role on `<article>` (axe `aria-allowed-role`, via Lighthouse's agentic-browsing audit).                                                 | The slides are `<div role="group" aria-roledescription="slide">`, the APG carousel pattern. Classes, labels and behaviour are unchanged. `HeroCarousel.tsx`. Test selectors use `[data-slide]`.                 | Lighthouse agentic browsing 50 → 100 on home; the hero e2e tests pass.                                                                   |

**Checked and not defects:**

- **Hero slide dots, 8 × 8 px:** axe flags their target size. WCAG 2.5.8's equivalent-control exception applies, because the 38 px previous and next buttons do the same job and 24 px dots would overlap. This is recorded in Phase 3. It is the only reason home scores 96 rather than 100.
- **Upcoming campaign-builder steps** (40% opacity, 2.9–3.8:1): they are `disabled` buttons, so SC 1.4.3 exempts them.
- **The decorative ✳** in the closing section: `aria-hidden`, so exempt.
- **"Covered by the fixed header" flags for the skip link:** geometric false positives. The link is fixed above the header.
- **`/tele-ads/create` is `noindex`:** intentional, because it is a UI-only demo form.
- **Rendered-detector warnings:** eyebrows above headings, the Georgia italic display phrase, gradient text, dark glows, poster-sized h1s, Arial and the background grid are documented brand choices (DESIGN.md). They are not drift.
  - "Tiny text" means the 9/11 px announcement (VIS-01), 11 px helpers, and 8–9 px labels inside the TELE ADs data illustration.
  - The 1.25 line height is the documented Lead style.
  - The nested card is the campaign estimate's inset meter.
  - These are design choices, recorded in DESIGN.md.

## Design-system advisories (83)

`impeccable detect` on `src/components/public` and `src/app/(public)` returns 83 design-system advisories and 4 other findings. That is down from 140 and 4 at the original audit. None is a defect.

| Advisory                                        | Count     | Verdict                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Font size off the documented scale              | 57        | **Intentional, undocumented scale steps.** Component UI text sits consistently at 12 px (16) and 13 px (11). The rest are 14–31 px and page-specific display clamps (Contact, TELE ADs, confirmation). An 8 px label sits inside the TELE ADs audience illustration. All readable and consistent within each component. Adding a "small UI" step to DESIGN.md's type scale is a documentation task, not a code fix.      |
| Colour not in DESIGN.md                         | 14        | **Intentional.** <ul><li>The warm FAQ answer #cfcac0, kept by decision.</li><li>Chip text #d8dce4 ×3, documented under Chips.</li><li>The sub-nudge peach #ffd3be.</li><li>The modal backdrop `rgba(2, 5, 9, 0.75)`.</li><li>The chat bubble #171e2c and the disabled day #4a4f5c.</li><li>Three black shadow tints.</li><li>Three cool grays with no token (#b9c1ce, #b8c1cf, #dfe3ea), all passing contrast.</li></ul> |
| Radius off the scale                            | 12        | **Intentional, documented.** <ul><li>7 px option rows ×4.</li><li>20 px campaign-builder sections ×2.</li><li>2 px slider track ×2.</li><li>The chat bubble's 5 px tail.</li><li>12 px date-picker menu and 8 px day cells.</li><li>The 42 px phone silhouette.</li></ul>                                                                                                                                                |
| Grid background / gradient text / overused font | 2 / 1 / 1 | **Brand.** The About background grid, the One Light Rule headline word, and the house typeface.                                                                                                                                                                                                                                                                                                                          |

## Animation review (Emil Kowalski catalog)

| Category              | Result                                                                                                                                                                                         |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Purpose and frequency | Motion sits on marketing content, not on high-frequency controls. Hover lifts are gated to hover-capable pointers (Tailwind v4 `hover:`).                                                      |
| Easing and duration   | No `ease-in`. UI transitions use `--mm-ease`, the strong ease-out curve. The 720 ms mobile menu and 800 ms slide shift are documented decisions. Long durations are confined to ambient loops. |
| Physicality           | No `scale(0)` entrances. Reveals start from `translateY` with opacity.                                                                                                                         |
| Interruptibility      | Toggles, the FAQ, chips and the menu use transitions, so they retarget mid-way.                                                                                                                |
| Performance           | No `transition: all` and no animated layout properties. Loops pause off-screen (0 layouts). The cursor uses `translate`/`scale`, and idle rAF is 0.                                            |
| Accessibility         | Reduced motion and the footer "Pause motion" stop loops, autoplay, tilt, smooth scroll and video. Feedback such as opacity and colour stays.                                                   |
| Cohesion              | One easing token; the staggered About equaliser kept by decision.                                                                                                                              |

**Result: no motion defect found.** The one known cost is a documented trade-off, kept by decision. While the About hero is on screen, the staggered equaliser costs style recalculation: about 28% of the main thread at 4× CPU throttle, 0 layouts. Off screen it pauses.

## Final performance measurements

Production build. 390 × 844 viewport, touch, no CPU throttling. Two runs per route, both shown. LCP is read when the network settles; transfer is counted until `load` + 6 s.

| Route             | Slow 4G LCP   | Audit-profile LCP | CLS | By `load` | By `load` + 6 s         |
| ----------------- | ------------- | ----------------- | --- | --------- | ----------------------- |
| `/`               | 1.61 / 1.59 s | 1.73 / 0.98 s     | 0   | 240 KB    | 792 KB (one hero video) |
| `/about`          | 1.58 / 1.53 s | 0.72 / 0.71 s     | 0   | 195 KB    | 246 KB                  |
| `/artists/submit` | 1.54 / 1.54 s | 0.73 / 0.71 s     | 0   | 203 KB    | 224 KB                  |
| `/tele-ads`       | 1.51 / 1.49 s | 0.66 / 0.64 s     | 0   | 207 KB    | 490 KB                  |

**Other measurements**

- **`/contact`:** slow-4G LCP 1.52 s (Phase 6 check).
- **Shipped CSS:** 143.4 KB raw, 28.5 KB gzip.
- **Against the frozen Phase 4/5 build in the same session:** home transfer 793.2 → 793.0 KiB, so there is no regression.
- **Against PRODUCT.md's dated baseline** (`/` 1.7 s, `/about` 1.6 s, `/artists/submit` 1.6 s, `/tele-ads` 1.6 s, all CLS 0): equal or better on every route.
- **Against the original audit:** `/` 3.8 s and 1,295 KiB; `/about` 3.3 s.

## Test results (final code, run once after the last change)

| Check                                                       | Result                                                                                                            |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                                                 | Pass: 0 errors. The 93 warnings are all in the vendored `.claude/skills/impeccable/scripts` files.                |
| `pnpm typecheck`                                            | Pass                                                                                                              |
| `pnpm test`                                                 | **54 / 54** (8 files)                                                                                             |
| `pnpm build`                                                | Pass                                                                                                              |
| E2E, development server (`pnpm test:e2e`)                   | **91 / 91**                                                                                                       |
| E2E, production build                                       | **91 / 91**                                                                                                       |
| Keyboard-only journeys                                      | **42 / 42**. One earlier mobile run timed out waiting for the file chooser; the retries and the final run passed. |
| Fresh acceptance checks (issues without their own e2e test) | **15 / 15**                                                                                                       |
| Prettier                                                    | Clean, apart from the pre-existing, untouched `src/app/api/integrations/spotify-genres/route.ts`                  |

The suites keep the 54 unit and 91 e2e tests. Two e2e files changed only their selectors, for NEW-01 and NEW-03: `visual-phase6.spec.ts` and `a11y-interactions.spec.ts`.

## Remaining manual checks

1. **Screen readers.** Listen through every route and journey with NVDA + Firefox or Chrome on Windows, and with VoiceOver on iOS Safari and macOS. In particular:
   - the hero carousel's slide announcements;
   - the mobile menu;
   - the artist search, genre and city pickers, and the date picker;
   - the campaign stepper;
   - the toasts and inline errors;
   - the FAQ.

   This is what moves Accessibility to 4 / 4.

2. **Real devices.** A mid-range Android phone on a real 4G connection, and an iPhone (Safari) for:
   - the hero video and posters;
   - smooth scrolling being off on touch;
   - the dashboard tilt;
   - the About page's on-screen animation cost.

   Then field data (CrUX or RUM) once live.

3. **Other browsers.** Safari and Firefox rendering. All automated checks here ran in Chromium.
4. **Touch gestures on a device.** The campaign builder's budget and age sliders and the marquees were checked with emulated touch, not physical gestures.
5. **Zoom.** 200% browser zoom and OS text-size settings on a phone. Reflow at 320 px and WCAG text spacing were verified here.
6. **Email delivery.** With real SendGrid credentials in a staging environment: Contact, Submit Music and campaign submissions. No real submission was made in any phase.

## Outstanding product and infrastructure decisions

| Item                        | Decision needed                                                                                                                  |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| INFRA-01                    | A CI workflow that runs lint, typecheck, unit, build and both e2e suites. Pending your approval.                                 |
| FUNC-01                     | The campaign builder defaults to past dates (September 2026) and accepts past start dates. Pending your approval.                |
| `/tele-ads/login`           | It redirects to `/tele-ads` until real advertiser sign-in exists (backend).                                                      |
| `/tele-ads/create` indexing | `noindex` while it is a demo form; revisit when campaigns are real.                                                              |
| Backend hand-over           | The interim SendGrid routes (DEC-017) and the Spotify search route (DEC-018) are to be replaced by the backend team's endpoints. |
| Type scale                  | Whether to document the 12 / 13 px UI step and page-specific display sizes in DESIGN.md.                                         |
| `MultiSelectField`          | Kept for possible dashboard use. Delete it if the dashboards don't adopt it.                                                     |
| Announcement text on phones | 9 px by design (VIS-01). A design-owner call if it should be larger.                                                             |
| Performance budgets         | PRODUCT.md's numeric budgets are TBD; the measured baseline is the bar.                                                          |

Decided in this batch and recorded, not open:

- the warm FAQ and TELE ADs paragraph grays are kept;
- `MultiSelectField` is kept;
- the staggered About equaliser and the hero autoplay are kept;
- component-specific styling differences are kept.

## Deployment readiness checklist

|     | Item                                                                                                                                                                     | Status                                     |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| ✅  | Lint, typecheck, unit tests and production build pass                                                                                                                    | Done on the final code                     |
| ✅  | Both e2e suites pass (91 / 91 each)                                                                                                                                      | Done                                       |
| ✅  | Keyboard-only journeys pass at desktop, tablet, mobile and reduced motion                                                                                                | Done (42 / 42)                             |
| ✅  | No sideways scroll, clipped text or content under the nav, 320–1920 px                                                                                                   | Done (175 views)                           |
| ✅  | Lighthouse: Best Practices 100 and SEO 100 on every indexed route                                                                                                        | `/tele-ads/create` is `noindex` on purpose |
| ✅  | Performance at or better than the PRODUCT.md baseline; CLS 0                                                                                                             | Done                                       |
| ✅  | No web fonts, no secrets in client code, no `NEXT_PUBLIC_*` secrets                                                                                                      | Checked                                    |
| ⬜  | Set `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`, `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` as server-side secrets in the deployment environment (see `.env.example`) | Deployment owner                           |
| ⬜  | Staging smoke test with real credentials: one Contact, one Submit Music and one campaign submission, then confirm delivery                                               | Deployment owner                           |
| ⬜  | Manual screen-reader and real-device checks (above)                                                                                                                      | QA                                         |
| ⬜  | CI (INFRA-01) and the campaign date defaults (FUNC-01)                                                                                                                   | Your approval                              |
| ⬜  | Commit the working tree; it is uncommitted, as instructed                                                                                                                | You                                        |

## Files changed in Phases 7 and 8

| File                                                                                                                                                                                                                              | Change                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `src/components/public/AnnouncementBar.tsx`                                                                                                                                                                                       | NEW-01: the message is one inline run.                     |
| `src/components/public/home/OnePlatformSection.tsx`                                                                                                                                                                               | NEW-02: the badge sits at `top-5` on phones.               |
| `src/components/public/home/HeroCarousel.tsx`                                                                                                                                                                                     | NEW-03: slides are `div` groups, not `article`.            |
| `src/tests/e2e/visual-phase6.spec.ts`, `src/tests/e2e/a11y-interactions.spec.ts`                                                                                                                                                  | Selectors follow the new markup; no test added or removed. |
| `docs/FRONTEND_FINAL_AUDIT.md` (new), `docs/FRONTEND_FIX_PROGRESS.md`, `docs/PROJECT_STATUS.md`, `docs/DECISIONS.md` (DEC-057), `DESIGN.md`, `PRODUCT.md` (the reduced-motion line, which still called the hero autoplay unfixed) | Documentation.                                             |
| `docs/fix-evidence/phase-7-8/` (new)                                                                                                                                                                                              | Screenshots and probe outputs.                             |
