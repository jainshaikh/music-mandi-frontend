# Music Mandi Frontend Audit: Public Website

| | |
|---|---|
| **Date** | 2026-12-04 |
| **Scope** | Public website: the `(public)` route group (`/`, `/about`, `/contact`, `/artists/submit`, `/tele-ads`, `/tele-ads/create`, `/tele-ads/login`) and its shared chrome (announcement bar, nav, mobile menu, footer, toast, custom cursor). Dashboards are out of scope because they have not been built. |
| **Source of truth** | [`PRODUCT.md`](../PRODUCT.md) (users, constraints, WCAG 2.2 AA, performance benchmark) · [`DESIGN.md`](../DESIGN.md) (the implemented visual system) |
| **Objective** | Refine, stabilise and polish. **This is not a redesign.** Every recommended fix keeps the existing brand identity, colours, typography, layout, components and animation concepts. Where WCAG conflicts with a brand choice, the item is marked **Decision needed** and no fix is chosen on the brand's behalf. |
| **Status** | Report only. No frontend source was changed. Nothing was committed, pushed or deployed. Fixes wait for review and approval. |

## Audit Health Score

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | **2 / 4** | No designed focus indicator. Mobile menu, modals and custom form widgets lack state, focus management and names. Moving content has no pause control. |
| 2 | Performance | **2 / 4** | `/about` keeps the main thread 46% busy forever and hides its hero copy until hydration. The home hero downloads every slide video. CLS 0 everywhere. |
| 3 | Theming | **2 / 4** | A strong token set exists, but two silent overrides (`cn`, the global reset) defeat it, and the TELE ADs and form modules drift into near-duplicate values. |
| 4 | Responsive design | **3 / 4** | Solid from 320 to 1920 px. Two pages start under the fixed nav, one tablet-width overlap, a small sideways scroll on `/`, and small primary touch targets. |
| 5 | Implementation integrity | **2 / 4** | A coherent, product-specific system. Several verified mechanisms make the live site differ from its own code. |
| **Total** | | **11 / 20** | **Acceptable: significant work needed** |

The site's design is strong and specific. The score reflects implementation gaps, mostly accessibility mechanics and a few silent CSS overrides, not the design itself.

## Implementation Integrity Verdict

**Pass.** The public site expresses a coherent, product-specific system, "The Midnight Stage" in DESIGN.md:
- one hot gradient over a blue-black room;
- poster-scale Arial headlines with a single Georgia italic word;
- Courier eyebrows;
- motion that is about music (records, equalisers, marquees).

Nothing in it is interchangeable with an unrelated product.

**Detector findings.** `impeccable detect` raised 140 advisories (font-size 67, colour 42, radius 31).
- The grid background, gradient text and Arial flags are **false positives**: they are deliberate, documented brand choices.
- The real drift is concentrated in the older CSS-module components (the TELE ADs flow and the forms; see CQ-07), plus one off-palette violet badge (VIS-09).

**The integrity problem is mechanical, not aesthetic.**
- `cn()` drops custom classes (CQ-01).
- An unlayered reset overrides component styles (CQ-02).
- A duplicated stylesheet cancels its own tablet rules (CQ-03).
- Two Tailwind v4 transitions target the wrong property (ANI-02).

So in several places the live site doesn't render what its authors wrote. Fixing those is refinement, not redesign.

## Executive Summary

- **Audit Health Score: 11 / 20 (Acceptable).**
- **73 issues:**

  | Severity | Count |
  |---|---|
  | P0 | 0 |
  | P1 | 27 |
  | P2 | 29 |
  | P3 | 17 |

  Of these, **10 need a decision from you before implementation**: brand contrast, control placement, product intent. They are marked **Decision needed**.
- **No P0 today.** A11Y-22 (the login form can't be submitted) becomes P0 if `/tele-ads/login` is meant to be live.

**Top issues**
1. **Keyboard users can't see where they are.** There is no designed focus style, and the default ring is repainted at 2.70:1 (A11Y-01). Invisible hero slides and the dismissed announcement bar stay in the tab order (A11Y-06, A11Y-09).
2. **Brand-gradient text fails contrast.** Gradient buttons (2.59–3.73:1), the announcement bar (down to 1.81:1) and the closing section (A11Y-02, A11Y-03). The fix is a brand decision. DESIGN.md's own Button Ink resolves it without touching the gradient.
3. **Interactive patterns lack their accessibility mechanics.**
   - The mobile menu (A11Y-04).
   - The modals, which aren't dialogs and include unlabelled inputs (A11Y-11, A11Y-12).
   - The artist search, genre, date and chip widgets (A11Y-17 to A11Y-21).
   - Form errors, toasts and focus after submit (A11Y-13, A11Y-15, A11Y-16).
4. **Moving content can't be paused.** The hero autoplay keeps rotating under reduced motion (A11Y-05, A11Y-07, A11Y-08).
5. **Two silent CSS overrides change the live design.** CQ-01 and CQ-02 cause the 16 px announcement text, the 16 px footer links and the TELE ADs size and colour drift (VIS-01 to VIS-03).
6. **`/about` is expensive on low-end phones** (ANI-01) and hides its hero until hydration (PERF-01). The home hero over-downloads video on metered connections (PERF-02).
7. **On phones, the Submit Music page, the main artist conversion route, starts under the fixed nav** (RES-02).

**Recommended next steps**
1. Approve or adjust the 10 decisions (listed under "Decisions needed").
2. Re-baseline performance on a production build (PERF-05).
3. Work through the checklist in batch order. Each batch is independently shippable and reviewable with screenshots.

**Documentation changes made during this audit** (no source code was touched):
- `docs/UI_DESIGN_SYSTEM.md` now points to DESIGN.md for the public website. The dashboard guidance is kept and scoped to dashboards and app areas.
- DESIGN.md: factual corrections that the audit proved, listed in the verification table below. The sidecar `.impeccable/design.json` was regenerated to match.
- PRODUCT.md: the reduced-motion line now says that the hero autoplay and hero videos do not yet respect the setting.

## Decisions needed before implementation

| Issue | Decision | Options in the issue |
|---|---|---|
| A11Y-02 | White labels on gradient buttons fail 4.5:1 | Button Ink label / accept as documented exception / larger label |
| A11Y-03 | White text on the announcement and closing-section gradients | Button Ink text / accept as documented exception |
| A11Y-05 | Where the hero pause/play control sits | Between the dots and Next (suggested) |
| A11Y-07 | Pause control on each autoplaying video frame; text alternative for content videos (TBD) | Small round control in the frame |
| A11Y-08 | Where the single site-wide "pause motion" toggle lives | Footer (suggested) |
| A11Y-22 | Is `/tele-ads/login` meant to be live? | Restore the submit button (P0) / remove or `noindex` the route |
| VIS-04 | Inner-page headline weight | Keep 400 as intentional / restore 700 like home and About |
| RES-06 | Which gutter token governs side padding | `spacing.gutter` everywhere / `px-6 lg:px-mm-gutter` everywhere |
| ANI-05 | Was the Fair Rights orbit ring removed on purpose? | Restore it / delete the token and the DEC-030 claim |
| CQ-08 | The never-shown TELE ADs sample ad | Wire it up properly / remove it |

Other **TBD** items inside issues: the video text-alternative review in A11Y-07, the RES-10 Contact spacing intent, the CQ-04 component-specific breakpoints, and whether to keep `MultiSelectField` (CQ-08).

## How this audit was run

- **Rendered checks.** Playwright drove headless Chromium against the local dev server (`pnpm dev`, `http://localhost:3000`). Each of the 7 public routes was loaded at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px wide (63 runs). Each run scrolled the whole page so scroll-triggered content rendered, then measured:
  - document overflow, elements past the viewport, and text clipped inside its box;
  - touch targets under 24 px;
  - fixed nav overlapping the first content element.
- **Keyboard and accessibility probes:**
  - Tab and Shift+Tab walks on `/` and on the mobile menu;
  - accessibility snapshots;
  - focus-ring styles;
  - cursor styles with and without reduced motion;
  - the announcement bar after it is dismissed;
  - the login form.
- **Contrast.** Ratios were computed from the token hex values. For blurred or translucent backdrops, pixels were sampled from screenshots.
- **Motion and performance:**
  - running animations counted per route, with and without `prefers-reduced-motion`;
  - hero autoplay timing;
  - frame pacing while scrolling at a 4× CPU throttle;
  - CLS and LCP on a slow-network profile (1.6 Mbps, 150 ms RTT, 390 px);
  - a JavaScript-disabled render.
- **Code review.** Three independent reviews (accessibility, animation and performance, design-system consistency and code quality) read the source. Their file:line claims were spot-checked against the code, and claims that needed a browser were re-run in Playwright. Claims that could not be confirmed in a browser are labelled *code-verified*.
- **Detector.** `impeccable detect` was run over `src/`.

**Limitations**
- The numbers come from a dev build, which is unminified and includes React dev tooling, so absolute LCP and JS sizes are pessimistic. PRODUCT.md's benchmark (≈1.5 MB first load, slow-4G LCP 1.8 s, CLS 0) should be re-measured on `pnpm build && pnpm start` before and after fixes (see PERF items).
- No physical device or real screen reader was used. Screen-reader findings come from accessibility-tree snapshots and code reading.
- Touch was emulated (`hasTouch`), not synthesised as gestures.

Screenshots referenced below are in [`docs/audit-evidence/`](audit-evidence/).

## Issues

### How to read an issue

Each issue has a heading of the form `ID · Severity · Title`.

**Severity**
- **P0 (Blocking):** prevents a task.
- **P1 (Major):** a WCAG 2.2 AA failure, or a significant difficulty.
- **P2 (Minor):** a workaround exists.
- **P3 (Polish):** small.

**Complexity**
- **S:** under 2 hours, one file or a few.
- **M:** half a day to a day.
- **L:** more than a day.

**Fields in every issue**

| Field | What it holds |
|---|---|
| Route / component | Where the issue appears |
| Location | file:line |
| Current | What happens now |
| Expected | What should happen |
| Evidence | How it was confirmed |
| Fix | The recommended change |
| Complexity | S, M or L |
| Acceptance | How to confirm the fix |

**Fix constraint.** No fix changes a colour token, typeface, layout, component structure or animation concept, unless the issue is marked **Decision needed**.

**Categories:** VIS (visual design), RES (responsive), ANI (animation), A11Y (accessibility), PERF (performance), CQ (code quality and design-system integrity).

## Visual design (VIS)

> **Read this first.** Several VIS items are places where the **live site does not render what its own code asks for**. The two silent overrides behind them are CQ-01 (`cn`) and CQ-02 (the global reset). Fixing those makes the live site look the way the code was written: smaller announcement text, smaller footer links, and so on. That is the authored design, not a new one. But it does change what visitors see today, so review each one against its screenshot before approving.

### VIS-01 · P2 · Announcement text renders at 16 px instead of 11 px on desktop

- **Route / component:** all routes ≥620 px · `AnnouncementBar`
- **Location:** `src/components/public/AnnouncementBar.tsx:53` (`… text-mm-11 font-bold text-white …` inside `cn()`); root cause `src/lib/utils.ts:1` (CQ-01)
- **Current:**
  - `cn()` treats `text-mm-11` as a text colour that conflicts with `text-white`, and drops it.
  - The bar inherits 16 px, about 45% larger than authored, so the strip reads as a heavy banner.
  - The phone size, `max-mm-sm:text-mm-9`, survives.
- **Expected:** 11 px on desktop and 9 px on phones, as authored and as documented in DESIGN.md.
- **Evidence:**
  - Running the `cn` package on the exact class string returns it without `text-mm-11`.
  - Computed font size is 16 px / 24 px.
  - Screenshots: [`announcement-bar-1440.png`](audit-evidence/announcement-bar-1440.png), [`final-cta-1024.jpg`](audit-evidence/final-cta-1024.jpg) (top strip).
- **Fix:** Fixed by CQ-01. No change in this component.
- **Complexity:** S (via CQ-01)
- **Acceptance:** Computed font size is 11 px at ≥620 px and 9 px below.

### VIS-02 · P2 · Footer links render at 16 px in Paper, and the social links never brighten on hover

- **Route / component:** all routes · `Footer`
- **Location:** `src/components/public/Footer.tsx:134-135` (social links, `text-xs … text-slate-400 … hover:text-white`), `:145, 151, 157, 163` (nav links, `text-xs`); root cause `src/app/(public)/public-base.css:76-81` (CQ-02)
- **Current:**
  - Every footer link computes **16 px** and **Paper `rgb(247,244,239)`**.
  - On hover the colour stays the same, so the social links get no hover feedback.
  - The tagline `<small>` beside them, which is not a link, correctly computes 12 px.
- **Expected:** 12 px uppercase small caps, as DESIGN.md documents. Social links in Muted Gray, turning white on hover.
- **Evidence:** Playwright computed styles at 1440 px: all 6 links are 16 px Paper, and the colour is unchanged after `hover()`.
- **Fix:** Fixed by CQ-02. No change in this component.
- **Complexity:** S (via CQ-02)
- **Acceptance:** Footer links compute 12 px. Social links compute Muted Gray and turn white on hover.

### VIS-03 · P2 · TELE ADs FAQ, date-picker days and campaign chips ignore their own sizes and colours

- **Route / component:**
  - `/tele-ads` · `FaqAccordion`
  - `/tele-ads/create` · `DatePickerField`, `CampaignBuilder` chips
- **Location:**
  - `src/components/public/FaqAccordion.module.css:9-21, 63-68`
  - `src/components/public/tele-ads/DatePickerField.module.css:85-95`
  - `src/components/public/tele-ads/CampaignBuilder.module.css:181-187`
  - Root cause: CQ-02
- **Current:**
  - The `/tele-ads` FAQ questions compute **16 px / 24 px** instead of 13 px / 1.4.
  - The home FAQ keeps its 15 px through a higher-specificity rule, but loses its 1.4 line-height (22.5 px).
  - Date-picker days render at 16 px instead of 12 px.
  - Unselected campaign chips render white, the same as selected ones, so selection shows only as a border change. This compounds A11Y-20.
- **Expected:** The module values apply.
- **Evidence:**
  - FAQ: runtime-computed on `/tele-ads` and `/`.
  - Days and chips: verified in a cascade harness that loads the real stylesheets. The wizard was not driven at runtime.
- **Fix:** Fixed by CQ-02.
- **Complexity:** S (via CQ-02)
- **Acceptance:** The computed values match the module rules on both FAQ instances, the days and the chips.

### VIS-04 · P2 · Decision needed · Inner-page headlines render at weight 400; home and About headlines at 700

- **Route / component:** `/artists/submit`, `/contact`, `/tele-ads`, `/tele-ads/create`, `/tele-ads/login` · `MarketingHero` `.route-hero2 h1`, TELE ADs headings, campaign builder headings
- **Location:**
  - `src/components/public/shared.css:107-113, 270-279, 289-294`
  - `src/app/(public)/tele-ads/page.module.css:15-21, 45-53`
  - `src/app/(public)/contact/page.module.css:15-21`
  - `src/components/public/tele-ads/CampaignBuilder.module.css:34-38, 86-89`
  - `src/components/public/tele-ads/TargetingSection.module.css:13-17, 346-351`
  - `src/app/(public)/tele-ads/login/page.module.css:11-16`
- **Current:**
  - None of these rules sets a weight. Tailwind preflight (`h1…h6 { font-weight: inherit }`) therefore resolves them to 400.
  - Home and `/about` headlines set `font-bold` and render at 700.
  - DESIGN.md records both weights under Known Inconsistencies, as you asked.
- **Expected:** TBD. The evidence suggests 400 is an accident of the Tailwind migration: the rules were written without a weight, relying on the browser's default bold. But the live site is the design reference, and you chose to record both rather than pick one.
- **Evidence:** Playwright: the h1 on `/artists/submit`, `/contact`, `/tele-ads` and `/tele-ads/create` computes `font-weight: 400`; on `/about` it computes 700.
- **Fix:**
  - **Decision needed:** keep the light inner-page headlines (document 400 as intentional), or restore 700 to match home and About (add `font-weight: 700` to the listed rules).
  - Either way, update DESIGN.md's `headline-route` entry to match.
- **Complexity:** S once decided
- **Acceptance:** Every inner-page headline computes the agreed weight, and DESIGN.md says the same.

### VIS-05 · P2 · The compact nav is unreadable over the Tamasha yellow band

- **Route / component:** `/` · `Nav` in its compact (scrolled) state over `TamashaLaunchSection`
- **Location:** `src/components/public/Nav.tsx:40` (`navCompact ? "bg-mm-ink/0 py-2.5" : "bg-mm-ink/50 py-3.5"`), `:37` (`backdrop-blur-mm-nav`)
- **Current:**
  - When compact, the nav background is fully transparent and only the 18 px blur remains.
  - While the yellow band scrolls under it, the 9 px white nav links sit on blurred yellow.
  - Pixels sampled under the links give **1.9–3.1:1**.
- **Expected:** 4.5:1 for the nav links (SC 1.4.3), in every scroll position.
- **Evidence:** Screenshot: [`nav-compact-over-tamasha-1440.jpg`](audit-evidence/nav-compact-over-tamasha-1440.jpg). Contrast was computed from sampled screenshot pixels.
- **Fix:**
  - Keep the transparent glass everywhere else.
  - While the Tamasha band is under the nav, use the nav's own existing non-compact tint (`bg-mm-ink/50`). One IntersectionObserver on the band can toggle a data attribute that the nav reads, mirroring the existing compact sentinel.
  - No new colour or effect is introduced.
- **Complexity:** S
- **Acceptance:** At every scroll position across the yellow band, sampled link contrast is ≥4.5:1, and the nav looks unchanged elsewhere.

### VIS-06 · P2 · The Contact form uses its own label, input and focus styles instead of the shared field

- **Route / component:** `/contact` · `ContactForm`
- **Location:**
  - `src/components/public/forms/ContactForm.module.css`:
    - `:66-70`: labels are 10 px / 800, `#cbd1db`, not uppercase
    - `:76-88`: input on `#080d16` with a 10% border and 12 px padding
    - `:91`: 130 px textarea
    - `:95-100`: the campaign-builder focus ring
  - Compare `src/components/public/shared.css:177-204` (`.field`).
- **Current:** The two artist-facing marketing forms (Contact and Submit Music) look like two different products.
- **Expected:** DESIGN.md's documented marketing field:
  - Label: 11 px, uppercase, 0.08em, Label Gray.
  - Input: Field Well, Field Border, 10 px radius, 14 px 15 px padding.
  - Focus: Focus Pink border plus a 12% ring.
- **Evidence:** Code-verified against DESIGN.md. Recorded there as a Known Inconsistency and judged a defect (see the verification table).
- **Fix:** Render the Contact fields with the shared `.field` classes or tokens. No new values are needed.
- **Complexity:** S
- **Acceptance:** Contact and Submit Music labels, inputs and focus states compute identically.

### VIS-07 · P3 · Missing space before "Watch →"

- **Route / component:** all routes · `AnnouncementBar`
- **Location:** `src/components/public/AnnouncementBar.tsx:66-67` (`{" "}` inside a `flex` row)
- **Current:** The trailing space collapses inside the flex row, so the bar reads "…every week.Watch →". At 320 px the link also breaks across two lines ("Watch" / "→"); see [`home-320-top.jpg`](audit-evidence/home-320-top.jpg).
- **Expected:** A normal word space before "Watch".
- **Evidence:** Screenshots: [`final-cta-1024.jpg`](audit-evidence/final-cta-1024.jpg) and [`home-dashboard-1024.jpg`](audit-evidence/home-dashboard-1024.jpg) (top strip). The space measures 0 px.
- **Fix:** Use `&nbsp;`, or put the space inside the link text's wrapper. Add `whitespace-nowrap` to the link so "Watch →" stays together.
- **Complexity:** S
- **Acceptance:** A visible single-space gap appears at 1440 and 390 px, and "Watch →" never breaks across lines.

### VIS-08 · P3 · The One Platform headline is the only home headline with default tracking

- **Route / component:** `/` · `OnePlatformSection`
- **Location:** `src/components/public/home/OnePlatformSection.tsx:185`
- **Current:** `letter-spacing: normal`. Every other home section headline uses `tracking-tighter` (−0.05em). DESIGN.md's Poster Tracking Rule calls for the tight tracking.
- **Expected:** −0.05em.
- **Evidence:** Playwright: "Everything Your Release Needs" computes `normal`, against −4.8 px / −3.6 px on its neighbours.
- **Fix:** Add `tracking-tighter`.
- **Complexity:** S
- **Acceptance:** Computed letter-spacing is −0.05em.

### VIS-09 · P3 · Off-palette violet badge

- **Route / component:** `/` · `OnePlatformSection` "Royalties / Auditable" badge
- **Location:** `src/components/public/home/OnePlatformSection.tsx:165` (`from-violet-600 to-pink-600`)
- **Current:** This is the only violet on the public site. It breaks DESIGN.md's One Light Rule (one pink → orange → marigold gradient). Its sibling badge at `:162` already uses `from-mm-brand-1 to-mm-brand-2`.
- **Expected:** The brand gradient.
- **Evidence:** `impeccable detect`. Screenshot: [`home-dashboard-1024.jpg`](audit-evidence/home-dashboard-1024.jpg) (bottom-right badge).
- **Fix:** Use the sibling badge's classes. Confirm on review, since this changes a visible colour.
- **Complexity:** S
- **Acceptance:** No `violet-*` class remains under `src/components/public`.

### VIS-10 · P3 · The closing-section disc touches the headline at 1024 px

- **Route / component:** `/` · `FinalCtaSection`
- **Location:** `src/components/public/home/FinalCtaSection.tsx:12` (`absolute top-[10%] left-[6%]`, size `clamp(90px, 14vw, 180px)`)
- **Current:**
  - At 1024 px the disc's lower-right edge meets the top of the "P" in "PUT".
  - At 1440 px it clears by about 13 px.
  - Because the disc is absolutely positioned, it paints over the headline where they meet.
- **Expected:** Clear space between the decoration and the headline at every width.
- **Evidence:** Screenshots: [`final-cta-1024.jpg`](audit-evidence/final-cta-1024.jpg) and [`final-cta-1440.jpg`](audit-evidence/final-cta-1440.jpg).
- **Fix:** Nudge `top` to a smaller percentage, or cap the disc size between 950 and 1180 px. The disc, spin and position concept stay.
- **Complexity:** S
- **Acceptance:** No overlap between the disc and the headline glyphs from 640 to 1920 px.

## Responsive (RES)

### Responsive matrix (7 routes × 9 widths, 63 runs)

| Route | 320 | 360 | 390 | 430 | 768 | 1024 | 1280 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|---|---|
| `/` | ok | ok | ok | ok | **H+4** | **H+13** | ok | ok | ok |
| `/about` | **clip** | **clip** | **clip** | **clip** | **clip** | **clip** | ok | ok | ok |
| `/contact` | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| `/artists/submit` | **N** | **N** | **N** | **N** | **N** | ok | ok | ok | ok |
| `/tele-ads` | ok\* | ok\* | ok\* | ok\* | ok\* | ok\* | ok\* | ok\* | ok\* |
| `/tele-ads/login` | ok | ok | ok | ok | ok | ok | ok | ok | ok |
| `/tele-ads/create` | **N** | **N** | **N** | **N** | **N** | **N** | **N** | **N** | **N** |

**Key**
- **H+n:** the document scrolls sideways by n px (RES-01).
- **clip:** text is pushed past the left edge (RES-04).
- **N:** the first content element starts under the fixed nav (RES-02, RES-03).
- **\*** `/tele-ads` has a targeting-panel overlap between 621 and 699 px, which falls between the matrix widths (RES-05).

The only console errors were `net::ERR_FAILED` on the `.mp4` files the test runner deliberately blocked. They are test artifacts, not site errors.

### RES-01 · P2 · Home scrolls sideways at tablet widths

- **Route / component:** `/` at 768 and 1024 px · `OnePlatformSection` `#dashboard`
- **Location:** `src/components/public/home/OnePlatformSection.tsx:57-63` (`perspective-distant` wrapper; `#dashboard` with inline `rotateX(7deg) rotateY(-8deg)`)
- **Current:**
  - The tilted dashboard's projected box pokes past the viewport.
  - `scrollWidth` is 772 px at 768 and 1037 px at 1024, so the page pans sideways by 4 px and 13 px. On a phone or tablet the whole page wobbles under a horizontal swipe.
- **Expected:** No horizontal scroll at any width.
- **Evidence:** Responsive matrix (`scrollX` confirmed non-zero after a horizontal scroll). Screenshot: [`home-dashboard-1024.jpg`](audit-evidence/home-dashboard-1024.jpg).
- **Fix:** Add `overflow-x: clip` (`overflow-x-clip`) to the section's wrapper. The tilt, perspective and badges stay exactly as they are. `clip` doesn't create a scroll container, so sticky and 3D still work.
- **Complexity:** S
- **Acceptance:** `scrollWidth === clientWidth` on `/` at every matrix width, and the dashboard looks unchanged.

### RES-02 · P1 · On phones, the Submit Music page starts under the fixed nav

- **Route / component:** `/artists/submit` at ≤768 px · page wrapper and `MarketingHero`
- **Location:** `src/app/(public)/artists/submit/page.tsx:27` (a bare `<div>`, where every other inner page uses `PageShell`, which provides the 106 px / 92 px top offset in `shared.css:76-80, 235-239`)
- **Current:**
  - The "Artist submission" kicker sits at y = 62 px, fully under the nav (bottom at 99 px at 390, 109 px at 640).
  - At 640 px the h1 itself starts 7 px under the nav.
  - This is the primary artist conversion page, on the primary device class.
- **Expected:** The kicker and h1 fully below the fixed chrome, matching `/about` and `/contact`.
- **Evidence:**
  - Responsive matrix: N at 320–768.
  - Playwright at 390 px: kicker top 62, h1 top 102, nav bottom 99.
  - Screenshot: [`artists_submit-390-top.jpg`](audit-evidence/artists_submit-390-top.jpg).
- **Fix:** Wrap the page in `PageShell` like its siblings. No new spacing value.
- **Complexity:** S
- **Acceptance:** At 320–1920 px the kicker's top edge is below the nav's bottom edge.

### RES-03 · P2 · Campaign-builder heading overlaps the nav at every width

- **Route / component:** `/tele-ads/create` · `CampaignBuilder`
- **Location:** `src/components/public/tele-ads/CampaignBuilder.module.css:3` (`padding: 100px …`); the page deliberately skips `PageShell` (`src/app/(public)/tele-ads/create/page.tsx`)
- **Current:**
  - 100 px of top padding is less than the fixed chrome: 109–111 px with the announcement bar.
  - The kicker overlaps the nav: kicker top 92 vs nav bottom 99 on phones, and 108 vs 111 on desktop.
- **Expected:** Content starts below the chrome.
- **Evidence:** Responsive matrix: N at all 9 widths. Screenshot: [`tele-ads_create-390-top.jpg`](audit-evidence/tele-ads_create-390-top.jpg).
- **Fix:** Use the same top offset as `PageShell` (106 px, 92 px at ≤650; see CQ-04 for aligning that breakpoint), or wrap the page in `PageShell` and drop the module's top padding.
- **Complexity:** S
- **Acceptance:** At every matrix width, the kicker's top edge is below the nav's bottom edge.

### RES-04 · P2 · About story paragraphs are clipped at the left edge and dimmed below legibility

- **Route / component:** `/about` at 320–1024 px · `StoryCopy`
- **Location:** `src/components/public/about/StoryCopy.tsx:48-51` (inactive: `-translate-x-7 opacity-30 blur-[1px]`), `:24-37`
- **Current:**
  - Inactive paragraphs shift 28 px left, so their first letters start at x = −10 px and are cut off.
  - At 30% opacity with blur, they measure about **2.3:1**.
  - With JavaScript off, paragraphs 2–5 stay permanently dimmed and shifted.
- **Expected:**
  - No text outside the viewport.
  - Inactive text still readable: 4.5:1 for body text (SC 1.4.3).
  - The dim-and-focus storytelling effect itself stays.
- **Evidence:**
  - Responsive matrix: the 4 paragraphs at L −10 px, 320–1024 px.
  - Screenshots: [`about-story-390.jpg`](audit-evidence/about-story-390.jpg) and [`nojs-about-390.jpg`](audit-evidence/nojs-about-390.jpg).
- **Fix:**
  - Keep the effect but constrain it: use a shift that stays inside the gutter (for example `-translate-x-3`), or no shift below `lg`.
  - Use opacity 0.5–0.6, which gives 4.5–6.1:1.
  - Drop the blur.
  - Transition only `opacity` and `translate`.
  - Leave paragraphs undimmed until the observer has run, so no-JS visitors see readable text.
- **Complexity:** S
- **Acceptance:**
  - No StoryCopy text starts left of x = 0 at any width.
  - Inactive paragraphs measure ≥4.5:1.
  - With JS disabled, all paragraphs are fully readable.

### RES-05 · P2 · TELE ADs audience cards overlap the centre panel between 621 and 699 px

- **Route / component:** `/tele-ads` · `TargetingSection`
- **Location:** `src/components/public/tele-ads/TargetingSection.module.css:236-267` (the ≤950 px overrides), which are cancelled by the duplicated base rules at `:387-512` (see CQ-03)
- **Current:**
  - The tighter tablet layout (170 × 265 centre, 165 px cards) never applies.
  - The cards overlap the 190 × 300 centre panel by **25 px at 630, 20 px at 640, 11 px at 660 and 3 px at 680**, and stop overlapping at 700.
- **Expected:** No overlap at any width.
- **Evidence:** Playwright on the real page measured the card/centre intersection. Screenshot: [`tele-targeting-640.jpg`](audit-evidence/tele-targeting-640.jpg).
- **Fix:** Fixed by CQ-03: remove the duplicated block so the 950 px overrides apply.
- **Complexity:** S (via CQ-03)
- **Acceptance:** Zero overlap from 621 to 950 px.

### RES-06 · P2 · Decision needed · Side padding shrinks as the screen grows, and edges don't line up

- **Route / component:** `/` and the shared chrome
- **Location:**
  - `px-6 sm:px-mm-gutter` at:
    - `FairRightsSection.tsx:24`
    - `TamashaLaunchSection.tsx:8`
    - `TeleAdsSection.tsx:9`
    - `DspMarquee.tsx:73`
    - `FaqSection.tsx:21`
  - `Nav.tsx:39` (16 px on phones)
  - `Footer.tsx:106` (16 px)
  - `OnePlatformSection.tsx:176`, `SystemsCarousel.tsx:138`, `FinalCtaSection.tsx:10` (18 px)
- **Current:**
  - These sections have 24 px of side padding at 390–639 px, which **drops to 18 px at 640–959 px** (the clamp's minimum) and only returns to 24 px at about 960 px.
  - Below 620 px the left edges also differ: Nav 16, Footer 16, three sections 18, five sections 24. Text edges step in and out as you scroll.
- **Expected:** Padding never decreases as width grows, and one left edge per breakpoint.
- **Evidence:** Playwright computed padding on `/`:

  | Width | Sections |
  |---|---|
  | 390 px | 24 px |
  | 630 px | 24 px |
  | 700 px | 18 px |
  | 900 px | 22.5 px |
  | 1000 px | 25 px |
- **Fix:** Use DESIGN.md's existing gutter tokens, applied consistently. **Decision needed (TBD):** which one.
  - `spacing.gutter` (18–42 px clamp) on every section, the nav and the footer;
  - or `px-6 lg:px-mm-gutter` everywhere.
- **Complexity:** M
- **Acceptance:**
  - At 390, 630 and 800 px, the nav, section and footer text edges align.
  - Padding is non-decreasing from 320 to 1920 px.

### RES-07 · P2 · The mobile menu's scroll lock survives a rotate or resize past 950 px

- **Route / component:** all routes · `Nav` mobile menu
- **Location:** `src/components/public/Nav.tsx:26-28` (`menu-open` toggled only by state); `src/app/(public)/public-base.css:53-55`
- **Current:** If the menu is open at <950 px and the device rotates (for example an iPad, 820 → 1180), the menu hides via CSS. `body.menu-open { overflow: hidden }` stays, so touch and keyboard scrolling are locked with no visible menu to close.
- **Expected:** Crossing to desktop width closes the menu and releases the lock.
- **Evidence:** Playwright: after opening at 820 px and resizing to 1180 px, `body` still has `menu-open` with `overflow: hidden`, and `#mobileMenu` is `display: none`. Wheel scrolling still worked only because Lenis bypasses `overflow`.
- **Fix:** Close the menu on a `matchMedia('(min-width: 950.02px)')` change.
- **Complexity:** S
- **Acceptance:** After the resize, `menu-open` is removed and the page scrolls by touch and keyboard.

### RES-08 · P2 · The ad preview modal's three-column grid doesn't reflow on phones

- **Route / component:** `/tele-ads/create` · `AdPreviewModal`
- **Location:** `src/components/public/tele-ads/AdPreviewModal.tsx:35` (inline `gridTemplateColumns: "repeat(3,1fr)"`)
- **Current:** Three columns with no breakpoint. At 320 px each column is under 90 px wide.
- **Expected:** SC 1.4.10 Reflow; a single column on phones.
- **Evidence:** Code-verified. The modal sits behind the wizard and was not opened at runtime.
- **Fix:** `grid-cols-1 sm:grid-cols-3`, or an `mm-sm` equivalent.
- **Complexity:** S
- **Acceptance:** At 320 px the preview shows one column with no clipped text.

### RES-09 · P2 · Primary mobile controls are smaller than a fingertip

- **Route / component:** all routes on phones · hamburger, announcement ×, genre and city remove buttons, range-slider thumbs
- **Location:**
  - `src/components/public/Nav.tsx:84-91` (`#hamb`, 17 × 28)
  - `src/components/public/AnnouncementBar.tsx:82-88` (`#closeAnn`, 10 × 20)
  - `GenreMultiSelectField.module.css:104-105` and `CityPickerField.module.css:82-83` (16 × 16)
  - `CampaignBuilder.module.css:259-260, 270-271` (16 px thumbs)
- **Current:**
  - These pass SC 2.5.8 (24 × 24) only through the spacing exception, because nothing else is nearby.
  - They are far below the 44 px comfortable minimum for the main navigation control on a phone-first site.
  - The hero dots (8 × 8 with a 7 px gap) fail spacing, but pass through the equivalent-control exception (Prev/Next).
  - Inline text links ("Watch →", contact links 15 px tall) are exempt.
- **Expected:** At least 24 × 24 for every target, and about 44 × 44 for the hamburger and the dismiss ×.
- **Evidence:** Responsive matrix target-size probe at 390 px. Screenshot: [`home-320-top.jpg`](audit-evidence/home-320-top.jpg), showing the announcement ×, the hamburger and the hero dots at 320 px.
- **Fix:** Enlarge the hit area with padding or a pseudo-element, keeping the glyph size. The icons look the same.
- **Complexity:** S
- **Acceptance:** The hamburger and × hit areas are ≥44 × 44, and the remove buttons and thumbs are ≥24 × 24, with no visual change.

### RES-10 · P3 · `/contact` stacks two top offsets

- **Route / component:** `/contact` · page wrapper
- **Location:** `src/app/(public)/contact/page.module.css:2, 123-127` (`.contact-page { padding-top: 116px }`, 92 px at ≤620) on top of `PageShell` (106 px, 92 px at ≤650; `shared.css:78, 235-239`)
- **Current:** The h1 starts at:

  | Width | `/contact` | `/about` | `/artists/submit` |
  |---|---|---|---|
  | 390 px | 229 px | 204 px | — |
  | 640 px | 280 px | 204 px | 102 px |
  | 1440 px | 294 px | 238 px | — |

  The two offsets also switch at different widths (620 vs 650).
- **Expected:** One shared inner-page top offset.
- **Evidence:** Playwright h1 positions (above).
- **Fix:** Drop `.contact-page`'s padding-top and rely on `PageShell`. **TBD:** whether the extra air on Contact is intended.
- **Complexity:** S
- **Acceptance:** The `/contact` h1 top is within a few px of `/about` at 390, 640 and 1440 px.

## Animation (ANI)

Every animation concept is preserved. The items below are implementation problems only.

### Coverage of the requested animation areas

| Area | Result | Issues |
|---|---|---|
| Hero carousel | Crossfade works; the 4% slide shift never animates; autoplay can't be paused and ignores reduced motion; hidden slides focusable | ANI-02, A11Y-05, A11Y-06 |
| Scroll-triggered reveals | Smooth, single-fire observers; content depends on hydration | PERF-01, RES-04 |
| Nine Systems horizontal scroll | Passive, rAF-throttled, attached only while in view; transitions instant under reduced motion. Scroll at a 4× CPU throttle on `/` (390 px): p50 17 ms, p95 17 ms, max 50 ms | Minor polish in ANI-07 |
| Partner / DSP marquees | Transform-only, paused off-screen; empty strip on wide screens; 6 px seam jump; no pause control | ANI-03, A11Y-08, A11Y-26 |
| Spinning records, disc, star | Transform-only, compositor-friendly; closing-section spinners paused off-screen | ANI-01 (About), A11Y-08 |
| Custom cursor | Transform-positioned, idle-stopping ring loop, skipped on touch and under reduced motion; hides the native cursor too broadly; magnetic effect cancels the hover lift | A11Y-10, ANI-06 |
| Mobile menu transitions | Fade works; the 0.72 s slide never animates; no state or focus management | ANI-02, A11Y-04, RES-07 |
| FAQ animations | 0.55 s height ease on the shared curve; capped at 200 px; closing pauses before collapsing | A11Y-23 |
| Audio waveform | The About equaliser bars are fine. The TELE ADs sample `wave` is unreachable dead code | CQ-08 |
| Off-screen pausing | Works on `/` and `/tele-ads`; absent on `/about` and RouteArt | ANI-01, ANI-07 |
| Reduced motion | The global CSS rule covers every CSS animation and transition; four JS-driven motions ignore it | A11Y-05, A11Y-07, ANI-04 |
| Low-end performance | `/` is light. `/about` keeps the main thread busy forever | ANI-01 |

### ANI-01 · P1 · `/about` runs 40 infinite animations that never pause, and two of them force layout or paint on every frame

- **Route / component:** `/about` · page sections
- **Location:**
  - `src/app/(public)/about/page.tsx:139-141, 147-157, 194, 205-207, 243, 246-248, 292-294, 354-363`. The file has no `data-pause-offscreen` anywhere.
  - Keyframes in `src/components/public/PublicDesignTokens.theme.css`:
    - `:447-456`: `about-node` animates `border-color` (paint)
    - `:470-487`: `about-travel` animates `left` (layout)
- **Current:**
  - All 40 loops (breathe, record, 22 equaliser bars, scan, drift, sweep, float, 3 nodes, track, 3 travelling dots) run for the whole visit.
  - DESIGN.md states that every animation pauses off-screen, and the home page honours that.
- **Expected:**
  - Off-screen sections pause, as on `/`.
  - No keyframe animates a layout or paint property.
- **Evidence:** Playwright at 390 px with a 4× CPU throttle, scrolled to the footer (all About animations off-screen), idle for 4 s:

  | | Running animations | Layouts in 4 s | Style recalcs in 4 s | Main-thread time |
  |---|---|---|---|---|
  | `/about` | 40 | **240** | **240** | **1.86 s (46% busy)** |
  | `/` | 0 | 0 | 0 | 0.21 s |
- **Fix:** The visuals stay identical.
  - Add `data-pause-offscreen` to all six About sections. The existing `PauseOffscreenAnimations` picks them up with no new code.
  - Re-express `about-travel` as `transform: translateX()` on an inset wrapper, with `animation-fill-mode: backwards` so delayed dots start hidden.
  - Pulse the node ring with `opacity` on a pseudo-element instead of `border-color`.
- **Complexity:** S–M
- **Acceptance:**
  - Under the same probe, the `/about` footer idle shows 0 layouts and 0 style recalcs from these animations.
  - No About keyframe animates `left` or `border-color`.

### ANI-02 · P2 · The hero slide shift and the mobile-menu slide never animate

- **Route / component:** `/` · `HeroCarousel`; all routes ≤950 px · mobile menu
- **Location:**
  - `src/components/public/PublicDesignTokens.theme.css:181-186` (`transition-mm-menu-open`), `:229-233` (`transition-mm-slide`), `:235-240` (`transition-mm-menu-closed`)
  - Used at `HeroCarousel.tsx:34, 170-171` and `Nav.tsx:103-106`
- **Current:**
  - Tailwind v4's `translate-*` utilities set the CSS `translate` property, but these three transitions list `transform`.
  - So the 4% slide-in (0.8 s) and the 0.72 s menu drop jump instantly. Only the opacity fades.
  - DESIGN.md documents both motions.
- **Expected:** Both motions ease on `--mm-ease` as designed.
- **Evidence:**
  - Playwright: the slide's computed `transition-property` is `opacity, transform`, but the inactive slide's offset is `translate: 4%` with `transform: none`.
  - 120 ms after clicking Next, the incoming slide was already at `translate: 0px` while its opacity was 0.19.
- **Fix:** Replace `transform` with `translate` in the three `@utility` definitions.
- **Complexity:** S
- **Acceptance:** The DevTools Animations panel shows an 800 ms `translate` transition on slide change and 720 ms on the menu.

### ANI-03 · P2 · The partner runway leaves an empty strip on wide screens, and the DSP rows jump at the seam

- **Route / component:** `/` · `PartnerRunway`, `DspMarquee`
- **Location:**
  - `src/components/public/home/PartnerRunway.tsx:33, 42-56`
  - `src/components/public/home/DspMarquee.tsx:37-63`
  - Keyframes at `PublicDesignTokens.theme.css:249-257, 264-279`
- **Current:**
  - The partner track is 2,140 px wide and loops at −50%, so its right edge reaches 1,071 px. That leaves **up to 369 px empty at 1440** and **up to 849 px empty at 1920**, for much of each 24 s loop.
  - The DSP rows have a 12 px gap, but the keyframe moves a plain −50%, so the row jumps about 6 px every loop (code arithmetic: 1,500 vs 1,494 px).
- **Expected:** A continuous belt at every width, with no visible seam.
- **Evidence:**
  - Playwright paused the animation at 0, 50, 80 and 99% and measured the track's right edge.
  - Screenshot: [`partner-runway-1920.jpg`](audit-evidence/partner-runway-1920.jpg).
- **Fix:**
  - Repeat the logo set until one copy is at least 1,920 px wide, and scale the duration to keep the current pace.
  - Use `translateX(calc(-50% - 6px))` for the DSP rows.
  - The marquee concept and speed stay as they are.
- **Complexity:** S
- **Acceptance:**
  - No empty area at 1920 px at any point in the loop.
  - No visible jump at the DSP seam.

### ANI-04 · P2 · JavaScript-driven motion ignores reduced motion

- **Route / component:** `/`, `/artists/submit`, `/tele-ads/create`
- **Location:**
  - `src/components/public/home/OnePlatformSection.tsx:11-32`: the dashboard tilt checks only `pointer: coarse` (line 15)
  - `src/components/public/tele-ads/CampaignBuilder.tsx:179-182` and `src/lib/validateForm.ts:29`: `scrollIntoView({ behavior: "smooth" })`
  - `SmoothScroll.tsx:16`, `CustomCursor.tsx:13`, `LazyVideo.tsx:34-37`: one-time `matchMedia().matches` reads, so toggling the OS setting needs a reload
- **Current:** With reduced motion on:
  - the 3D dashboard still tilts toward the pointer;
  - validation and step changes still smooth-scroll.

  The hero autoplay and video are covered separately in A11Y-05 and A11Y-07.
- **Expected:** PRODUCT.md: "Motion respects `prefers-reduced-motion`".
- **Evidence:** Code-verified.
- **Fix:**
  - Return early from the tilt under reduced motion.
  - Use `behavior: reduce ? "auto" : "smooth"`.
  - Add one small shared `useReducedMotion()` hook that subscribes to `change`.
- **Complexity:** S
- **Acceptance:** With reduced motion emulated, there is no tilt and no smooth scroll, and toggling the emulation takes effect without a reload.

### ANI-05 · P3 · Decision needed · The Fair Rights orbit ring is documented but not rendered

- **Route / component:** `/` · `FairRightsSection`
- **Location:**
  - `src/components/public/home/FairRightsSection.tsx:58-70`: only the centre badge renders
  - `PublicDesignTokens.theme.css:338-341`: `size-mm-orbit-ring` is unused
  - `animate-orbit-spin` is used only on `/about`
- **Current:**
  - No ring element exists in any committed version of this component since the Tailwind migration (738ae99).
  - DEC-030 says the ring is "untouched", and DESIGN.md listed "orbit ring: 22s per turn".
  - DESIGN.md has been annotated to say the ring is not currently rendered.
- **Expected:** TBD: was the ring dropped on purpose?
- **Evidence:** Git history and grep.
- **Fix:**
  - If it should exist: re-add the ring element from the original markup (commit c605a16) using the existing tokens, and add `data-pause-offscreen` to the section.
  - If not: delete the unused token and the DEC-030 claim.
- **Complexity:** S
- **Acceptance:** The code, DESIGN.md and DEC-030 agree.

### ANI-06 · P3 · Magnetic buttons cancel the hover lift and read layout on every pointer move

- **Route / component:** all routes, desktop with a mouse · `CustomCursor` magnetic effect
- **Location:** `src/components/public/CustomCursor.tsx:86-102` (`getBoundingClientRect` at 92, inline `style.transform` at 93-95); `src/components/public/shared.css:29, 44-46`
- **Current:**
  - The inline `transform` overrides `.btn:hover { transform: translateY(-3px) }`, so the documented hover lift never shows while the custom cursor runs.
  - The rect is read from a button that is mid-transition, which forces style and layout on each move.
  - The inline transform can be left behind if the pointer leaves the window.
- **Expected:** Both the lift and the lean, with no forced layout.
- **Evidence:** Code-verified.
- **Fix:**
  - Write the lean to `style.translate`, which composes with the hover `transform`.
  - Cache the rect on `pointerover`.
  - Reset on `pointerout`, `blur` and unmount.
  - Gate the effect on `(min-width: 950.02px)`.
- **Complexity:** S
- **Acceptance:** Hover shows the lift plus the lean, and a performance trace shows no forced layout from the move handler.

### ANI-07 · P3 · Animation polish

- **Route / component:** `/about`, `/`, `/contact`, `/artists/submit`
- **Location and current behaviour:**
  - **About scan line** (`PublicDesignTokens.theme.css:393-407`, `about/page.tsx:194`): a fixed 340 px travel. It overruns the 360 px phone figure and stops short on the 560 px desktop one.
  - **RouteArt `float`** (`RouteArt.module.css:1-5, 37`): duplicates `about-float` and isn't paused off-screen.
  - **SystemsCarousel** (`:99, 106-109, 160`):
    - permanent `will-change: transform`;
    - writes the transform every frame even when nothing changed;
    - a pending rAF isn't cancelled on unmount.
  - **Cursor dot** (`CustomCursor.tsx:68-79`): grows by animating `width`/`height` rather than `scale`.
  - **HeroCarousel** (`:49`): initialises `pageVisible` to `true` instead of `!document.hidden`.
- **Expected:** Same visuals, cheaper and more consistent.
- **Evidence:** Code-verified.
- **Fix:**
  - Size the scan travel with `%` of its container.
  - Reuse `about-float` in RouteArt.
  - Set `will-change` only while the section is active, skip unchanged writes and cancel the rAF.
  - Grow the dot with `scale`.
  - Initialise from `document.hidden`.
- **Complexity:** S
- **Acceptance:** No visual change. Traces show no layout from the cursor or the Systems section while idle.

## Accessibility (A11Y)

The target is WCAG 2.2 AA, as PRODUCT.md requires.

### A11Y-01 · P1 · No designed keyboard focus indicator

- **Route / component:** all routes · global. Affects every link and button: nav, `.btn`, footer, hero controls, FAQ, chips, stepper, date picker, modal ×.
- **Location:**
  - `src/app/globals.css:121-124`: `* { @apply border-border outline-ring/50; }`, with `--ring: oklch(0.708 0 0)` at line 70.
  - No `:focus-visible` rule exists in `src/components/public/shared.css` or any public module.
  - Weak replacements: `src/components/public/forms/GenreMultiSelectField.module.css:75, 120, 175`.
- **Current:**
  - Keyboard focus shows Chrome's default `auto 1px` ring, recoloured by the shadcn base rule to 50%-alpha neutral gray. That works out to about #55575c on Stage Navy, **2.70:1**.
  - The three genre-picker rules replace the outline with a 6–24% white tint that is hard to see.
  - The marketing form fields are fine: Focus Pink border plus ring.
- **Expected:**
  - A visible indicator with at least 3:1 contrast against adjacent colours (SC 2.4.7, 1.4.11).
  - A focus treatment that reads as Music Mandi, not as browser default.
- **Evidence:**
  - Tab walk on `/` at 1440: every stop reports `outline: auto 1px oklab(0.708 … / 0.5)`.
  - Screenshot: [`focus-nav-cta-1440.jpg`](audit-evidence/focus-nav-cta-1440.jpg).
- **Fix:** No new colour is needed; this uses DESIGN.md's existing **Focus Pink** `#ff4b83`, which is 6.13:1 on Stage Navy.
  - Add one scoped rule to `shared.css`: `.mm-public :where(a, button, summary, [tabindex], input[type=checkbox], input[type=range]):focus-visible { outline: 2px solid #ff4b83; outline-offset: 3px; }`.
  - Inside the gradient surfaces (`#announcement`, `#final`, `.btn.fill`), use `outline-color: #fff`.
  - In the three genre rules, replace `outline: none` with the same outline.
  - Leave the field border-plus-ring treatment as it is.
- **Complexity:** S
- **Acceptance:**
  - Every interactive element shows a ring at least 2 px wide with ≥3:1 contrast on keyboard focus, on every surface (navy, gradient, yellow band, form card).
  - No ring appears on mouse click.

### A11Y-02 · P1 · Decision needed · White button labels on the brand gradient fail text contrast

- **Route / component:** all routes · `.btn.fill` (hero, section and form CTAs) and the nav "Submit Music" CTA.
- **Location:** `src/components/public/shared.css:63-68` (`.btn.fill`: `linear-gradient(90deg, #ff1972, #ff7a3d)`, `color: #fff`) · `src/components/public/Nav.tsx:79`
- **Current:** The labels are 10 px, weight 800, uppercase, so they don't count as "large text" and need 4.5:1. White on the gradient measures:

  | Point on gradient | Contrast |
  |---|---|
  | Mandi Pink `#ff1972` | **3.73:1** |
  | Midpoint | **3.30:1** |
  | Ember Orange `#ff7a3d` | **2.59:1** |
- **Expected:** At least 4.5:1 for the label (SC 1.4.3).
- **Evidence:** Screenshot: [`gradient-button-1440.png`](audit-evidence/gradient-button-1440.png).
- **Fix:** This is a brand decision, so none is chosen here. All three options keep the gradient itself.
  - **(a)** Set the label in DESIGN.md's existing **Button Ink** `#090d18`. That gives 5.21 / 5.89 / 7.49:1, and matches how `.btn.light` already pairs Button Ink with a light fill.
  - **(b)** Keep white and accept the button as a documented non-conformance. This conflicts with PRODUCT.md's "WCAG 2.2 AA required".
  - **(c)** Keep white and enlarge the label to ≥18.66 px bold, which changes the button's proportions. This is not recommended because it alters the component.
- **Complexity:** S once decided.
- **Acceptance:** Every gradient-button label measures ≥4.5:1 at every point of the gradient, or the exception is recorded in DESIGN.md with its rationale.

### A11Y-03 · P1 · Decision needed · White text on the brand-gradient bands fails contrast

- **Route / component:**
  - all routes · announcement bar
  - `/` · closing section `#final`
- **Location:**
  - `src/components/public/AnnouncementBar.tsx:53` (gradient pink → orange → marigold, `text-white`)
  - `src/components/public/home/FinalCtaSection.tsx`:
    - `:10`: section gradient, `text-white`
    - `:22-24`: eyebrow, 10 px mono
    - `:34`: slogan, `text-sm`
    - `:46`: outline button, white label and white/55 border
- **Current:**
  - **Announcement bar:** white measures 3.73:1 on pink, **2.59:1** on orange and **1.81:1** on marigold. The right half of the bar, including "Watch →" and the ×, sits on the orange/marigold end.
  - **Closing section:** the small eyebrow, the slogan line and the outline-button label sit on the same gradient. The huge headline is large text and passes 3:1 on the pink end, but not on the orange/marigold end.
- **Expected:** 4.5:1 for small text and 3:1 for large text and the outline-button boundary (SC 1.4.3, 1.4.11).
- **Evidence:**
  - Screenshots: [`announcement-bar-1440.png`](audit-evidence/announcement-bar-1440.png), [`final-cta-1440.jpg`](audit-evidence/final-cta-1440.jpg).
  - Ratios were computed from the DESIGN.md token values.
- **Fix:** Brand decision.
  - **(a)** Use Button Ink `#090d18` for the text on these bands, as the Tamasha yellow band already does (black type on a hot colour, DESIGN.md "Dark Room" exception). That gives 5.21 / 7.49 / 10.72:1.
  - **(b)** Accept the bands as a documented non-conformance.

  Changing the gradient stops is out of scope because it would change the brand.
- **Complexity:** S once decided.
- **Acceptance:** Every text run on both bands passes 4.5:1 (or 3:1 if large) at its actual position, or the exception is documented.

### A11Y-04 · P1 · Mobile menu has no state, focus management or Escape, and the page behind stays tabbable

- **Route / component:** all routes at ≤950 px · `Nav` hamburger `#hamb` and overlay `#mobileMenu`
- **Location:** `src/components/public/Nav.tsx:84-91` (toggle), `:99-137` (overlay), `:26-28` (body class)
- **Current:**
  - The toggle has no `aria-expanded` or `aria-controls`, and its name stays "Open menu" while the menu is open.
  - Opening the menu leaves focus on the toggle.
  - Tab moves from the menu into page content hidden behind the full-screen opaque overlay.
  - Escape doesn't close the menu.
  - The overlay is a `div`, not a navigation landmark.
- **Expected:** SC 4.1.2 (state), 2.4.3 (focus order), 2.4.11 (focus not obscured); disclosure-navigation pattern.
- **Evidence:**
  - Playwright at 390 px: before and after opening, `aria-expanded` is `null` and `activeElement` is still `#hamb`.
  - The Tab sequence reached elements behind the overlay.
  - After Escape the overlay was still `visibility: visible`.
  - Screenshot: [`mobile-menu-open-390.jpg`](audit-evidence/mobile-menu-open-390.jpg).
- **Fix:**
  - Add `aria-expanded={mobileOpen}` and `aria-controls="mobileMenu"`; label the toggle "Close menu" while open.
  - On open, focus the first link. Escape closes the menu and returns focus to `#hamb`.
  - While open, put `inert` on `main`, `footer` and `#announcement`.
  - Render the overlay as `<nav aria-label="Mobile">`.
  - The visuals and the open/close transition stay as they are.
- **Complexity:** M
- **Acceptance:**
  - A screen reader announces expanded/collapsed.
  - While the menu is open, Tab cycles only the toggle and menu links.
  - Escape closes the menu and returns focus to the toggle.

### A11Y-05 · P1 · Decision needed · Hero carousel autoplay can't be paused and ignores reduced motion

- **Route / component:** `/` · `HeroCarousel`
- **Location:** `src/components/public/home/HeroCarousel.tsx`:
  - `:8`: `AUTOPLAY_MS = 6500`
  - `:87-94`: the interval, gated only by `playing = inView && pageVisible` at `:50`
  - `:256-287`: the existing controls
- **Current:**
  - Slides rotate every 6.5 s and there is no pause control.
  - Rotation continues under `prefers-reduced-motion: reduce` (only the transition becomes instant).
  - Rotation continues while a slide CTA has keyboard focus or the pointer is over the hero.
  - Prev/Next don't restart the timer, so an auto-advance can follow a manual one almost immediately.
- **Expected:**
  - SC 2.2.2 Pause, Stop, Hide (Level A).
  - PRODUCT.md: "Motion respects `prefers-reduced-motion`".
- **Evidence:** Playwright with `reducedMotion: 'reduce'`: the active slide moved 0 → 1 within 7.5 s.
- **Fix:**
  - Start paused under reduced motion.
  - Pause while focus or the pointer is inside the hero.
  - Restart the timer in `show()`.
  - Add a pause/play toggle to the existing control row, reusing the exact round style of the Prev/Next buttons, with `aria-pressed` and the label "Pause slideshow" / "Play slideshow".
  - **Decision needed:** placement of that one control (between the dots and Next is suggested). It is a required WCAG control, not a new visual concept.
- **Complexity:** M
- **Acceptance:**
  - The control stops both rotation and the hero video.
  - Reduced-motion users get no automatic slide changes.
  - Focusing a slide CTA stops rotation.

### A11Y-06 · P1 · Invisible hero slides stay focusable; three `<h1>`s on `/`

- **Route / component:** `/` · `HeroCarousel`
- **Location:** `src/components/public/home/HeroCarousel.tsx`:
  - `:166-173`, `:198-205`, `:228-235`: inactive slides are only `opacity-0 pointer-events-none`
  - `:178`, `:210`, `:240`: three `<h1>`
  - `:266-277`: dots
- **Current:**
  - Tab reaches the CTAs of invisible slides. For example, slide 3's "Create a Campaign" was focused at effective opacity 0.
  - Autoplay can fade out the link that has focus.
  - Assistive tech sees three h1s, two of them invisible.
  - The dots don't expose which slide is current.
- **Expected:** SC 2.4.7, 2.4.3, 1.3.1, 4.1.2.
- **Evidence:** Playwright keyboard walk (`effectiveOpacity: 0` on a focused link) and an h1 count of 3.
- **Fix:**
  - Add `inert` to inactive slides.
  - Keep the `<h1>` on slide 1 and make slides 2–3 `<h2>` with identical classes, so nothing changes visually.
  - Add `aria-current` to the active dot.
  - Add `aria-roledescription="carousel"` and an `aria-label` to the section, and `role="group"` with "n of 3" labels to the slides.
- **Complexity:** S
- **Acceptance:**
  - The tab order contains only the visible slide's CTA.
  - The accessibility tree has exactly one h1.
  - The current dot is announced.

### A11Y-07 · P1 · Decision needed · Autoplaying looping videos have no pause control

- **Route / component:**
  - `/` · hero, Tamasha launch, TELE ADs section
  - `/tele-ads` · page hero
- **Location:**
  - `src/components/public/home/HeroCarousel.tsx:96-105`, which calls `video.play()` with no reduced-motion check, and `:123-146`
  - `src/components/public/LazyVideo.tsx:54-65`, used at:
    - `home/TamashaLaunchSection.tsx:27-32`
    - `home/TeleAdsSection.tsx:40-44`
    - `src/app/(public)/tele-ads/page.tsx:107-113`
- **Current:**
  - All of these videos are muted, looping, `aria-hidden` and have no controls.
  - `LazyVideo` correctly shows the poster only under reduced motion. The hero video plays regardless.
- **Expected:** SC 2.2.2 for moving content over 5 s that sits alongside other content.
- **Evidence:** Code-verified. The hero autoplay under reduced motion is runtime-verified (see A11Y-05).
- **Fix:**
  - Gate the hero video on reduced motion, the same way `LazyVideo` does.
  - Add a small pause/play toggle to each video frame, reusing the hero control button style.
  - **Decision needed:** control placement on each frame.
  - **Content review (TBD):** if the Tamasha or TELE ADs videos carry information not available in text, they also need a text alternative (SC 1.2.1).
- **Complexity:** M
- **Acceptance:**
  - Every autoplaying video can be paused with keyboard and pointer.
  - Under reduced motion the hero shows its poster only.

### A11Y-08 · P1 · Decision needed · Marquees and infinite loops can't be paused unless the OS asks for reduced motion

- **Route / component:**
  - `/` · partner runway, DSP marquee, closing-section disc and star
  - `/about` · orbit, vinyl and equaliser loops
  - `/contact` and `/artists/submit` · RouteArt disc
- **Location:**
  - `src/components/public/home/PartnerRunway.tsx:42` (`animate-marquee`, 24 s infinite)
  - `src/components/public/home/DspMarquee.tsx:41-44`: hover-only `group-hover/belt:paused`
  - `src/components/public/home/FinalCtaSection.tsx:12, 51`
  - `src/app/(public)/about/page.tsx:139-157, 194, 205-207, 243-248, 292-294, 354-362`
  - `src/components/public/RouteArt.module.css:37`
- **Current:**
  - The global reduced-motion rule (`src/app/(public)/public-base.css:119-126`) stops all of these. Users who haven't set that OS preference have no way to stop them.
  - The DSP marquee pauses on hover but not on keyboard focus.
- **Expected:** SC 2.2.2. The logo marquees convey content (partner and DSP names).
- **Evidence:** Code-verified. A runtime count found 40 infinite animations running on `/about` (see ANI-01).
- **Fix:**
  - Add `group-focus-within/belt:paused` to the DSP rows.
  - Add one "pause motion" toggle that sets `data-motion="paused"` on `.mm-public`.
  - Add one CSS rule, mirroring the existing `[data-offscreen]` pause pattern: `.mm-public[data-motion=paused] * { animation-play-state: paused !important }`.
  - **Decision needed:** where that single toggle lives. The footer is suggested; it reuses an existing small text-link style.
- **Complexity:** M
- **Acceptance:** One keyboard-reachable control stops every CSS loop site-wide, and the choice persists across routes.

### A11Y-09 · P1 · A dismissed announcement bar stays in the tab order, off-screen

- **Route / component:** all routes · `AnnouncementBar`
- **Location:** `src/components/public/AnnouncementBar.tsx:55` (`hidden && "mm-hide -translate-y-full"`), `:74-88`
- **Current:**
  - After dismissal the bar is only translated off-screen.
  - On every later page load, the **first two Tab stops** are the invisible "Watch →" and ×.
  - Pressing × leaves focus on the now-hidden button.
- **Expected:** SC 2.4.7, 2.4.3.
- **Evidence:**
  - Playwright, after dismissal and reload: the Tab sequence is `Watch → (top −29px)`, `× (top −30px)`, then `Music Mandi` logo.
  - Immediately after pressing ×, `activeElement` is `#closeAnn` at `bottom −4px`.
- **Fix:**
  - When hidden, add `inert` and `aria-hidden="true"`.
  - After a click on ×, move focus to the nav logo link.
  - The slide-up animation stays.
- **Complexity:** S
- **Acceptance:** After dismissal, the first Tab lands on the logo, and nothing in the bar is announced.

### A11Y-10 · P1 · The native cursor disappears over buttons when the custom cursor isn't running

- **Route / component:** all routes · `.btn`, FAQ questions, announcement ×
- **Location:**
  - `src/components/public/shared.css:28` (`.btn { cursor: none }`)
  - `src/components/public/FaqAccordion.module.css:18`
  - `src/components/public/AnnouncementBar.tsx:85` (`cursor-none`)
  - Compare `src/app/(public)/public-base.css:49-51`, the only rule correctly gated on `html.mm-cursor-active`.
- **Current:**
  - `CustomCursor` doesn't start under reduced motion (`CustomCursor.tsx:13`), and its dot is hidden at ≤950 px.
  - In both cases, hovering any CTA, FAQ question or the dismiss × shows **no cursor at all**.
  - This lands on the reduced-motion users who most need predictability.
- **Expected:** The native cursor is hidden only while the replacement is visibly running. DESIGN.md's Don'ts list says the same.
- **Evidence:** Playwright computed `cursor`:

  | Context | `body` | `.btn` | FAQ | × |
  |---|---|---|---|---|
  | 1440 px, reduced motion | `auto` | `none` | `none` | `none` |
  | 900 px | `auto` | `none` | `none` | `none` |
- **Fix:**
  - Scope the three rules to the active state and the wide breakpoint: `html.mm-cursor-active .mm-public .btn { cursor: none }`, the same for `.faq-q`, and replace `cursor-none` with an `html.mm-cursor-active`-gated variant.
  - Everywhere else, fall back to `cursor: pointer`.
- **Complexity:** S
- **Acceptance:** With reduced motion on, or at 900 px wide, hovering any button shows a pointer. At 1440 px with motion allowed, the custom cursor behaves as it does today.

### A11Y-11 · P1 · The TELE ADs modals are not dialogs

- **Route / component:** `/tele-ads/create` · `AdPreviewModal`, `SellerContactModal`
- **Location:**
  - `src/components/public/tele-ads/AdPreviewModal.tsx:15-21`
  - `src/components/public/tele-ads/SellerContactModal.tsx:48-54`
  - `src/components/public/shared.css:303-342` (`.flow-modal`)
  - `src/components/public/tele-ads/CampaignBuilder.tsx:1106-1122`
- **Current:**
  - Plain `div` overlays: no `role="dialog"`, `aria-modal` or `aria-labelledby`.
  - Focus stays on the trigger behind the overlay.
  - No focus trap, no Escape, no focus return.
  - The background is neither inert nor scroll-locked.
- **Expected:** SC 4.1.2, 1.3.1, 2.4.3; APG dialog pattern.
- **Evidence:** Code-verified. Reaching the modals requires completing the wizard, which was not driven at runtime.
- **Fix:**
  - Build one shared modal on native `<dialog>` with `showModal()`, styled with the existing `.flow-modal-card` classes. That gives top layer, inert background and Escape.
  - Add `aria-labelledby` pointing at the existing heading.
  - Initial focus goes to the first field (contact modal) or the close button (preview modal).
  - Return focus to the trigger on close.
  - Add the `menu-open` body class and `data-lenis-prevent` for scroll locking.
- **Complexity:** M
- **Acceptance:**
  - Opening moves focus into the dialog, and Tab stays inside it.
  - Escape closes it and returns focus to the trigger.

### A11Y-12 · P1 · Contact-modal inputs have no accessible names, and blank input fails silently

- **Route / component:** `/tele-ads/create`, final step · `SellerContactModal`
- **Location:**
  - `src/components/public/tele-ads/SellerContactModal.tsx:72-109`: sibling `<label>`s with no `htmlFor`, inputs with no `id`
  - `:38`: `if (!trimmedName || !trimmedEmail) return;`
- **Current:**
  - A screen reader hears four unnamed "edit text" fields at the last step of campaign submission.
  - A name or email that is only whitespace passes native `required`, and then submit does nothing and shows nothing.
- **Expected:** SC 1.3.1, 4.1.2, 3.3.2 (Level A), 3.3.1.
- **Evidence:** Code-verified (quoted above).
- **Fix:**
  - Add `id`/`htmlFor` pairs.
  - Show an inline `role="alert"` message when trimmed values are empty.
  - Use the shared `RequiredMark` for the asterisks.
- **Complexity:** S
- **Acceptance:** Each input announces its label, and a whitespace-only submit shows a visible, announced error.

### A11Y-13 · P1 · Form errors and helper text aren't connected to their fields

- **Route / component:** `/artists/submit`, plus every use of `Field`
- **Location:**
  - `src/components/public/Field.tsx:38-49`
  - `src/lib/validateForm.ts:24-30`
  - `src/components/public/forms/GenreMultiSelectField.tsx:241, 384`
  - `src/components/public/forms/ArtistNameSearchField.tsx:137`
- **Current:**
  - An error toggles `.invalid`, which reveals `<span class="error">`. Focus does move to the first invalid field, but a screen reader hears only the label.
  - `aria-invalid` is used nowhere.
  - Helper text isn't referenced. The only `aria-describedby` in the public scope is the bio counter.
- **Expected:** SC 3.3.1, 1.3.1.
- **Evidence:** Code-verified (grep shows no `aria-invalid` anywhere under `src/`).
- **Fix:**
  - In `Field`, give the helper and error spans ids and reference them from `aria-describedby`.
  - Have `validateForm` set and clear `aria-invalid`.
  - Pass the same props through the genre and artist-search inputs.
  - Styling is unchanged.
- **Complexity:** S–M
- **Acceptance:** Focusing an invalid field announces "invalid entry" and the error text.

### A11Y-14 · P1 · Personal-data fields lack `autocomplete`

- **Route / component:** `/artists/submit`, `/contact`, `/tele-ads/create` modal, `/tele-ads/login`
- **Location:**
  - `src/components/public/forms/ArtistSubmitForm.tsx:247-276` (`Field` already supports `autoComplete` at `Field.tsx:14, 44`; it just isn't passed)
  - `src/components/public/forms/ContactForm.tsx:93-107`
  - `src/components/public/tele-ads/SellerContactModal.tsx:75-109`
  - `src/components/public/forms/LoginForm.tsx:79-95`
- **Current:** Name, email, phone, city, organisation, username and password fields have no `autocomplete` tokens.
- **Expected:** SC 1.3.5 Identify Input Purpose (AA). It also makes the forms faster to fill on a phone, which PRODUCT.md names as the primary context.
- **Evidence:** Code-verified.
- **Fix:** Add `name`, `email`, `tel`, `address-level2`, `organization`, `username` and `current-password` as appropriate.
- **Complexity:** S
- **Acceptance:** Browser autofill offers the right values on every listed field.

### A11Y-15 · P1 · Focus is lost and nothing is announced after a successful submit or a wizard step change

- **Route / component:** `/contact`, `/artists/submit`, `/tele-ads/create`
- **Location:**
  - `src/components/public/forms/ContactForm.tsx:59-70`
  - `src/components/public/forms/ArtistSubmitForm.tsx:211-236` (`ConfirmCard.tsx:15`)
  - `src/components/public/tele-ads/CampaignBuilder.tsx`:
    - `:163-167` and `:186-188`: step changes
    - `:382-384`: confirmation
  - `src/components/public/tele-ads/CampaignConfirmation.tsx:22`
- **Current:**
  - The focused submit or Continue button unmounts and focus falls to `<body>`.
  - The success card, or the new step, is not announced.
- **Expected:** SC 2.4.3, 4.1.3.
- **Evidence:** Code-verified.
- **Fix:** Give the confirmation heading (or the new step's `h2`) `tabIndex={-1}` and focus it on mount.
- **Complexity:** S
- **Acceptance:** After Continue or a successful submit, a screen reader announces the new heading and Tab continues from there.

### A11Y-16 · P1 · The toast is never announced and carries an error for only 2.6 s

- **Route / component:** all routes · `Toast`
- **Location:**
  - `src/components/public/Toast.tsx:21` (2600 ms) and `:31-33` (no role or live region)
  - `src/components/public/forms/ContactForm.tsx:55`: the send-failure message is shown only in the toast
- **Current:**
  - Screen readers never hear a toast.
  - The contact-form failure message disappears after 2.6 s, with no inline equivalent.
- **Expected:** SC 4.1.3 (status messages), 3.3.1, 2.2.1.
- **Evidence:** Code-verified (quoted above).
- **Fix:**
  - Keep the toast container mounted with `role="status" aria-live="polite" aria-atomic="true"`.
  - Show toasts for at least 5 s and pause on hover or focus.
  - For the contact error, add an inline `<p role="alert">`, as `ArtistSubmitForm.tsx:391` already does.
- **Complexity:** S
- **Acceptance:** Each toast is announced once, and the send failure stays visible inline until the next attempt.

### A11Y-17 · P1 · Artist-name search results can't be reached by keyboard

- **Route / component:** `/artists/submit` · `ArtistNameSearchField`
- **Location:** `src/components/public/forms/ArtistNameSearchField.tsx:73-132`; line 85 is `onBlur={() => setOpen(false)}`
- **Current:**
  - Tab out of the input closes the list. The results only work with a mouse, because `onMouseDown` keeps focus in the input (line 102).
  - No arrow keys, no combobox roles, and the result count isn't announced.
  - Typing a name without selecting a result still works, which is why this is P1 rather than P0.
- **Expected:** SC 2.1.1 (Level A), 4.1.2, 4.1.3.
- **Evidence:** Code-verified.
- **Fix:**
  - Apply the APG list-autocomplete combobox pattern: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`.
  - Results become `role="listbox"` with `role="option"` items; Up/Down move the active option and Enter selects it.
  - Add an sr-only `role="status"` that announces the count.
  - The visuals are unchanged; the active option uses the existing hover style.
- **Complexity:** M
- **Acceptance:** A keyboard-only user can pick a result, and a screen reader announces the active option and the count.

### A11Y-18 · P1 · The genre picker loses focus and misuses listbox semantics

- **Route / component:** `/artists/submit` · `GenreMultiSelectField`
- **Location:** `src/components/public/forms/GenreMultiSelectField.tsx`:
  - `:150-163`: closes only on an outside mousedown
  - `:259-308`: input, and a listbox containing tabbable `<button role="option">`
  - `:300, 317-324, 344, 366`: focus is lost on add and on remove
  - `:384`: unreferenced error
- **Current:**
  - Adding or removing a genre unmounts the focused element.
  - The dropdown stays open after Tab-away and can cover the next field.
  - Enter submits the form.
- **Expected:** SC 4.1.2, 2.4.3, 2.4.11, 3.3.1.
- **Evidence:** Code-verified.
- **Fix:**
  - Use the same combobox pattern as A11Y-17.
  - Return focus to `#genre-search` after any add or remove.
  - Close on `focusout` of the wrapper.
  - Add an sr-only status ("Pop added").
- **Complexity:** M
- **Acceptance:** Keyboard-only users can add and remove genres without losing their place, and changes are announced.

### A11Y-19 · P1 · Date picker days have no full name and the popup has no dialog semantics

- **Route / component:** `/tele-ads/create`, step 1 · `DatePickerField`
- **Location:** `src/components/public/tele-ads/DatePickerField.tsx`:
  - `:29`: bare "S M T W T F S" headers
  - `:87-89` (Escape) and `:125-128` (select): both close the popup with focus inside it
  - `:148-181`: trigger
  - `:182-231`: popup and days
- **Current:**
  - Each day is announced only as its number.
  - Selected and today are shown by class only.
  - Focus is lost on select and on Escape.
  - Month changes aren't announced.
- **Expected:** SC 4.1.2, 1.3.1, 2.4.3.
- **Evidence:** Code-verified.
- **Fix:**
  - Trigger: `aria-haspopup="dialog"` and `aria-expanded`.
  - Popup: `role="dialog"` with `aria-label="Choose start date"`.
  - Days: full-date `aria-label`, `aria-pressed` for selected and `aria-current="date"` for today.
  - Month label: `aria-live="polite"`.
  - Focus the selected day on open and return focus to the trigger on close.
- **Complexity:** M
- **Acceptance:** A screen-reader user can hear and choose a full date, and focus returns to the trigger.

### A11Y-20 · P1 · Campaign choice chips don't expose which one is selected

- **Route / component:** `/tele-ads/create` · objective, budget mode, location, gender, advanced targeting and language chips
- **Location:**
  - `src/components/public/tele-ads/CampaignBuilder.tsx:458-470, 541-560, 644-663, 721-733, 742-754, 860-873`
  - Group labels are bare spans at `:451-453, 639, 719, 855`.
  - `CampaignBuilder.module.css:189-197`
- **Current:**
  - Selection is only `styles.selected`, a border and colour change, so screen readers can't tell which chip is chosen.
  - Because the cue is colour only, this may also fail SC 1.4.1.
- **Expected:** SC 4.1.2, 1.3.1.
- **Evidence:** Code-verified (`campaign.objective === o && styles.selected`). The `/tele-ads` targeting chips already use `aria-pressed` correctly.
- **Fix:**
  - Single-choice groups: `role="radiogroup"` with `aria-labelledby`, plus `role="radio"` and `aria-checked`, or simply `aria-pressed`.
  - Multi-choice groups: `aria-pressed`.
  - Give the label spans ids.
- **Complexity:** S
- **Acceptance:** A screen reader announces "Awareness, pressed" or "radio, checked" together with the group name.

### A11Y-21 · P1 · Unlabelled schedule select and budget slider

- **Route / component:** `/tele-ads/create` · `CampaignBuilder`
- **Location:**
  - `src/components/public/tele-ads/CampaignBuilder.tsx:506-507`: `<label>Schedule</label><select …>`, with no `htmlFor`/`id`
  - `:573-586`: `#sellerBudgetRange`, no label and no `aria-valuetext`
  - `CampaignBuilder.module.css:234-276`: stacked age thumbs
- **Current:**
  - The select and the budget slider have no accessible name.
  - The slider reads a raw "250000" rather than the formatted PKR value.
  - Range thumbs have no visible focus.
- **Expected:** SC 1.3.1, 4.1.2 (Level A), 2.4.7.
- **Evidence:** Code-verified.
- **Fix:**
  - Pair `id="sellerSchedule"` with `htmlFor`.
  - Give the slider `aria-labelledby` pointing at the "Budget" label, and `aria-valuetext={formatPKR(v)}`.
  - Add a thumb focus ring in Focus Pink.
- **Complexity:** S
- **Acceptance:** Both controls announce their name and formatted value, and the focused thumb is visible.

### A11Y-22 · P1 · Decision needed · The `/tele-ads/login` form can't be submitted and has no `<h1>`

- **Route / component:** `/tele-ads/login` · `LoginForm`
- **Location:** `src/components/public/forms/LoginForm.tsx`:
  - `:67`: `<h2>` used as the page heading
  - `:97-102`: `#loginError` is neither live nor associated
  - `:103-105`: the submit button is commented out
- **Current:**
  - There is no submit button.
  - With two fields, the HTML spec disables implicit submission, so Enter does nothing.
  - No page links to this route.
- **Expected:** Either a working form (SC 1.3.1 / 2.4.6 for the heading, 4.1.3 for the error) or no reachable route.
- **Evidence:** Playwright: after filling both fields and pressing Enter, the URL is unchanged, no toast appears, there are 0 `<button>`s in the form and 0 `<h1>` on the page.
- **Fix:**
  - **Decision needed (product, TBD):** is this route meant to be live?
    - If yes, this is **P0**: restore the button, make the heading an `<h1>`, and make `#loginError` `role="alert"`.
    - If no, remove the route or mark it `noindex` like `/tele-ads/create`.
  - No authentication logic is implied either way; that belongs to the backend team.
- **Complexity:** S
- **Acceptance:** The route either submits by Enter and by button, or no longer resolves.

### A11Y-23 · P2 · Collapsed FAQ answers are still read aloud

- **Route / component:** `/` and `/tele-ads` · `FaqAccordion`
- **Location:** `src/components/public/FaqAccordion.tsx:30-40`; `FaqAccordion.module.css:23-27, 36-38`
- **Current:**
  - Closed answers are hidden only with `max-height: 0; overflow: hidden`, so a screen reader in browse mode reads every answer.
  - The button's name includes "+".
  - There is no `aria-controls`.
  - Open answers are capped at `max-height: 200px`, which can clip at 200% text size.
- **Expected:** SC 1.3.1, 4.1.2, 1.4.4.
- **Evidence:** A Playwright accessibility snapshot lists the answer paragraphs under buttons that are collapsed (`"Where does my music go? +"` followed by its answer).
- **Fix:**
  - Point `aria-controls` at an id on each answer.
  - Make closed panels `inert`, or set `visibility: hidden` after the transition.
  - Wrap the glyph: `<span aria-hidden="true">+</span>`.
  - Replace the 200 px cap with a `grid-template-rows: 0fr → 1fr` transition on the same easing. The motion looks the same.
- **Complexity:** S
- **Acceptance:** Closed answers aren't announced, and open answers never clip at 200% zoom.

### A11Y-24 · P2 · Secondary text and non-text contrast below AA

- **Route / component:**
  - all routes · footer legal row
  - `/` · Nine Systems inactive cards, hero dots
  - forms · field boundaries
- **Location:**
  - `src/components/public/Footer.tsx:169` (`text-slate-500`, 12 px)
  - `src/components/public/home/SystemsCarousel.tsx:171` (inactive card `opacity-50`)
  - `src/components/public/PublicDesignTokens.theme.css:49` (`--color-mm-dot: #555`), used at `HeroCarousel.tsx:270`
  - Field border `rgba(255,255,255,0.14)` in `shared.css` `.field`/`.seller-field`
- **Current:**

  | Element | Kind | Contrast |
  |---|---|---|
  | Footer row (Faint Gray) | text | **4.10:1** |
  | Inactive Systems card body text (Lead Gray at 50% opacity) | text | **3.90:1** |
  | Hero dots | non-text | **2.65:1** |
  | Field border | non-text | **1.46:1** |
- **Expected:** 4.5:1 for text (SC 1.4.3) and 3:1 for UI boundaries (SC 1.4.11). The field border needs a runtime decision on whether the field is identifiable by its well and label alone.
- **Evidence:** Computed from token values. The Systems card opacity was measured in Playwright.
- **Fix:**
  - Footer row: use DESIGN.md's existing **Muted Gray** `#90a1b9`.
  - Systems cards: dim the inactive card's surface or border instead of its text.
  - Dots: use an existing lighter gray from the palette.
  - Field borders: leave as they are pending the 1.4.11 judgement.

  No new colours. Each swap is confined to the existing palette and should be confirmed during review.
- **Complexity:** S
- **Acceptance:** The listed text runs reach ≥4.5:1 and the dots reach ≥3:1.

### A11Y-25 · P2 · Page structure: no skip link, unlabelled landmarks, weak page titles, fake dashboard exposed

- **Route / component:** all routes
- **Location:**
  - `src/app/(public)/layout.tsx:25-32`: no skip link; `<main>` has no id
  - `src/components/public/Nav.tsx:34` and `src/components/public/Footer.tsx:142`: unlabelled `<nav>`
  - `src/app/layout.tsx:19-22`: `title: "Music Mandi"` with no template
  - `src/app/(public)/contact/page.tsx:9, 14`: the tab title is "Let's make the next move happen."
  - `src/components/public/home/OnePlatformSection.tsx:55-168`: the mock dashboard exposes "Good evening, Areeb." as a real `h3`, with fake metrics
- **Expected:** SC 2.4.1, 1.3.1, 2.4.2.
- **Evidence:** Code-verified. The landmark check at runtime found one `<main>` and no skip link.
- **Fix:**
  - Add a visually hidden "Skip to content" link that appears on focus, styled like `.btn.light`.
  - Add `aria-label="Primary"` and `aria-label="Footer"`.
  - Use the title template `%s · Music Mandi`, and change the contact page's metadata title to "Contact Music Mandi" while keeping the h1 copy.
  - Mark `#dashboard` `role="img"` with a descriptive `aria-label`, and hide its children.
- **Complexity:** S
- **Acceptance:**
  - The first Tab on any route shows "Skip to content".
  - Tab titles name both the page and the site.
  - "Good evening, Areeb." no longer appears in the heading list.

### A11Y-26 · P2 · Marquee names are read two to eight times

- **Route / component:** `/` · `PartnerRunway`, `DspMarquee`
- **Location:**
  - `src/components/public/home/PartnerRunway.tsx:33, 48-54` (the doubled list)
  - `src/components/public/home/DspMarquee.tsx:37, 51-61, 96-97` (`alt={dsp.name}` next to the visible name, and two rows)
- **Current:** Each DSP name reaches assistive tech 8 times and each partner logo twice.
- **Expected:** SC 1.1.1, 1.3.1.
- **Evidence:** Code-verified.
- **Fix:**
  - Wrap the duplicated set (and the reversed DSP row) in `aria-hidden="true"`.
  - Give DSP images `alt=""`, since their names are already in text.
- **Complexity:** S
- **Acceptance:** Each partner and DSP is announced once.

### A11Y-27 · P2 · Campaign builder secondary semantics

- **Route / component:** `/tele-ads/create` and `/tele-ads` · `CampaignBuilder`, `CityPickerField`, `TargetingSection`
- **Location:**
  - **Stepper:** `CampaignBuilder.tsx:404-426`. No list semantics, no `aria-current="step"`, and future steps are disabled without explanation.
  - **Audio upload:** `:784-852`. The button is "Choose file" with no context, and focus is lost after a file is chosen.
  - **SMS counter:** `:886-895`. Not referenced by the textarea.
  - **Required markers:**
    - missing at `:440-447` and `:784`;
    - inconsistent at `ContactForm.tsx:94, 97, 117`, where the asterisk is inside the label text and read as "star".
  - **City picker:** `CityPickerField.tsx:29, 63-70, 78-82, 103-109`. No `aria-expanded`, Escape loses focus, the menu stays open on Tab-away, and the 16 px badge × loses focus.
  - **Audience estimate:** `TargetingSection.tsx:68`. Not a live region.
- **Expected:** SC 1.3.1, 2.4.3, 2.4.6, 3.3.2, 4.1.3.
- **Evidence:** Code-verified.
- **Fix:**
  - Stepper: `<ol aria-label="Campaign steps">` with `aria-current="step"`.
  - Upload: "Choose audio file" and focus "Replace" after selection.
  - Counter: `aria-describedby="sellerSmsCount"`.
  - Use `RequiredMark` everywhere, plus a "* required" note.
  - City picker: `aria-expanded`/`aria-controls`, close on `focusout`, and return focus to the input.
  - Estimate: `aria-live="polite"`.
- **Complexity:** M
- **Acceptance:** Each item is announced with its name, state and changes. Focus is never dropped to `<body>`.

### A11Y-28 · P3 · Decorative glyphs, redundant alt text and heading polish

- **Route / component:** all routes
- **Location:**
  - Glyphs:
    - `FinalCtaSection.tsx:51-53` (✳)
    - `CampaignConfirmation.tsx:15` (✓)
    - `AnnouncementBar.tsx:78` (→)
    - `ContactForm.tsx:131, 137` (→)
    - `CampaignBuilder.tsx:959, 1017` (►)
  - Alt text:
    - `Nav.tsx:50`: the link name becomes "Music Mandi logo Music Mandi"
    - `Footer.tsx:113`, `AnnouncementBar.tsx:62`, `RouteArt.tsx:12`: decorative disc
    - `OnePlatformSection.tsx:116`: chart `<svg>` without `aria-hidden`
  - Structure:
    - `about/page.tsx:316` and `tele-ads/page.tsx:145`: `<b>` used as headings
    - `tele-ads/page.tsx:173-180`: should be a `<dl>`
    - `CampaignBuilder.tsx:1089`: `<h2>` used for a number
- **Current:** Assistive tech announces arrows, stars and checkmarks, repeats names, and misses headings.
- **Expected:** SC 1.1.1, 1.3.1 (best practice).
- **Evidence:** Code-verified.
- **Fix:** Use `aria-hidden` on the glyphs, `alt=""` on decorative images, and correct the elements, keeping the same classes.
- **Complexity:** S
- **Acceptance:** None of these glyphs or duplicate names appears in the accessibility tree.

**Checked and not reproduced**
- **Fixed header covering focus (SC 2.4.11):** Shift+Tab through 40 stops on `/` at 1440 px found no focused element under the nav. It still needs re-checking after the A11Y-04 and A11Y-09 fixes.
- **Untested:**
  - the Nine Systems pinned section at 400% zoom or in short landscape viewports;
  - `AdPreviewModal` reflow at 320 px (code suggests it fails; see RES-06);
  - whether password managers fill the contact-form honeypot (`ContactForm.tsx:86-91`, `name="website"`).

## Performance (PERF)

**Benchmark status.** PRODUCT.md records DEC-038's benchmark: about 1.5 MB first load, slow-4G LCP 1.8 s, CLS 0. This audit could not confirm or refute it.

What the dev build measured (390 px, 1.6 Mbps, 150 ms RTT):

| Route | CLS | LCP | LCP element |
|---|---|---|---|
| `/` | 0 | 7.2 s | hero video |
| `/about` | 0 | 6.8 s | h1, hidden until hydration |
| `/tele-ads` | 0 | — | — |
| `/artists/submit` | 0 | — | — |

Dev JavaScript is about 840 KB unminified, so these LCP figures are pessimistic.

The benchmark also predates the DEC-044 video re-encode. See PERF-05.

### PERF-01 · P1 · The About hero copy is invisible until JavaScript hydrates

- **Route / component:** `/about` hero, plus every below-the-fold `Reveal` (20 on `/`, 16 on `/about`)
- **Location:**
  - `src/app/(public)/about/page.tsx:119-132`
  - `src/components/public/Reveal.module.css:1-7` (`.reveal { opacity: 0; transform: translateY(70px) rotate(1deg) }`)
  - `src/components/public/Reveal.tsx:27-42`
- **Current:**
  - The kicker, h1, paragraph and CTA are server-rendered at opacity 0. They appear only after roughly 200 KB gz of JS has loaded, hydrated and fired the observer.
  - On a slow connection the first paint is a spinning record and an empty hero.
  - With JavaScript disabled the copy never appears: 13 hidden blocks on `/about`, 10 on `/`.
- **Expected:** Above-the-fold copy painted at first paint, as on `/`, `/tele-ads` and `/contact`. This is PRODUCT.md's slow-network phone context.
- **Evidence:**
  - LCP on `/about` was the h1 at 6.8 s (dev, slow profile).
  - JS-disabled render: [`nojs-about-390.jpg`](audit-evidence/nojs-about-390.jpg).
- **Fix:**
  - Hero: replace `Reveal` with a CSS-only load animation using the same 34 px lift-and-fade on `--mm-ease` (`animation-fill-mode: both`). It plays at first paint without JS.
  - Below the fold: keep `Reveal`, but add `.on` when JS is unavailable, via a `<noscript>` style or a `js` class on `<html>` that gates the hidden state.
  - The entrance motion looks the same.
- **Complexity:** M
- **Acceptance:**
  - With JS disabled, `/about` shows its h1, paragraph and CTA.
  - On a production build under slow 4G, the About h1 paints before hydration.

### PERF-02 · P2 · The home hero downloads all three slide videos, whether or not anyone watches them

- **Route / component:** `/` · `HeroCarousel`
- **Location:** `src/components/public/home/HeroCarousel.tsx:109, 123-146`; `:132` (`preload="auto"`); `:134-137` (`onCanPlayThrough` → `markLoaded(i + 1)`)
- **Current:**
  - After `load`, each video's `canplaythrough` mounts the next slide's video. The chain downloads every slide even if the visitor has scrolled away (`inView` gates only `play()`).
  - There is no Save-Data or slow-connection check.
  - Cost: **945 KB on phones** (960 px cuts) and **2.9 MB on desktop** (1920 px cuts).
- **Expected:** Visitors on metered phone data download only the media they actually see.
- **Evidence:**
  - Code-verified.
  - On the slow profile, `release-track-960.mp4` (358 KB) and `tamasha-music-960.mp4` (224 KB) both downloaded within 6 s of landing on `/` at 390 px.
- **Fix:**
  - Mount the next slide's video only while the hero is `playing`, about 2 s before its turn.
  - Skip video entirely when `navigator.connection?.saveData` is set or `effectiveType` is 2g/3g. The posters still crossfade.
  - Use `preload="metadata"` on slides that aren't active.
- **Complexity:** M
- **Acceptance:**
  - At 390 px, scrolling past the hero within 2 s requests no slide-2 or slide-3 video.
  - With `saveData`, no `.mp4` is requested without interaction.
  - Visitors who stay on the hero still see every video.

### PERF-03 · P2 · Lazy videos start too early and send desktop posters to phones

- **Route / component:** `/tele-ads` hero; `/` Tamasha section · `LazyVideo`
- **Location:**
  - `src/components/public/LazyVideo.tsx:31-51` (starts at hydration), `:42, 47` (`play()` fires at the 400 px preload margin), `:60-63` (single `poster`)
  - `src/app/(public)/tele-ads/page.tsx:107-113`
  - `src/components/public/home/TamashaLaunchSection.tsx:27-32`
- **Current:**
  - The `/tele-ads` hero video (427 KB desktop / 243 KB phone) loads right after hydration rather than after `load`.
  - Phones get `tele-ads-desktop.webp`, 1280 × 720, cropped to portrait. The matching `tele-ads-mobile.webp` (540 × 960, 10 KB) exists but is never used.
  - The Tamasha section sends its 68 KB 1280 × 720 poster to phones that play a 640 × 360 video.
- **Expected:** The DEC-038 pattern used by the home hero: a responsive poster first, video after `load`.
- **Evidence:** Code-verified. File sizes measured from `public/assets/`.
- **Fix:**
  - Give `LazyVideo` a `mobilePoster` prop and render the poster as `<picture>` with a `(max-width: 619.98px)` source.
  - Add a `deferUntilLoad` option.
  - Call `play()` only while the video is actually intersecting.
  - Export a 640 px Tamasha poster.
- **Complexity:** M
- **Acceptance:**
  - At 390 px, `/tele-ads` requests the mobile poster and no `.mp4` before `load`.
  - The Tamasha poster on phones is ≤20 KB.

### PERF-04 · P2 · Logos are fetched at many times their displayed size

- **Route / component:** all routes · `next/image` logos
- **Location:**
  - `src/components/public/Nav.tsx:47-53` (`width={250}`)
  - `src/components/public/AnnouncementBar.tsx:59-65`
  - `src/components/public/home/PartnerRunway.tsx:10-30, 48-54`
  - `src/app/(public)/about/page.tsx:99-108, 336-342`
  - `src/components/public/RouteArt.tsx:10-15` (96 px source rendered at 143–223 px, upscaled and soft)
- **Current:**
  - At 390 px and DPR 3, `/` requested 40–58 px logos at `w=640`: Sony 58 KB, Jazz 31 KB, Orchard 18 KB, Music Mandi 12 KB, plus the same logo again at `w=256` and `w=128`.
  - The partner runway alone is about 112 KB, against about 50 KB at the right size.
- **Expected:** Image widths that match the rendered size.
- **Evidence:** Playwright network log (DPR 3, 390 px):
  - `music-mandi-logo.png` at w=640, w=256 and w=128;
  - `SonyMusic.png`, `Jazz.png`, `TheOrchard.png` and `TamashaMusic.png` at w=640.
- **Fix:**
  - Set `width`/`height` to the rendered size, or pass `sizes`.
  - Reuse one size for the small Music Mandi logo instances.
  - Use `width={224}` on RouteArt.
  - The visual output is identical or sharper.
- **Complexity:** S
- **Acceptance:**
  - No `w=640` logo requests on `/` at 390 px DPR 3.
  - Runway image bytes ≤55 KB.
  - RouteArt's natural width is at least 2× its CSS width.

### PERF-05 · P2 · The PRODUCT.md performance benchmark needs re-measuring on a production build

- **Route / component:** `/`, then all routes
- **Location:** `PRODUCT.md` (operating context); `docs/DECISIONS.md` DEC-038 and DEC-044; `src/tests/e2e/home-performance.spec.ts`
- **Current:**
  - The benchmark (≈1.5 MB first load, LCP 1.8 s, CLS 0) was recorded before the DEC-044 re-encode.
  - Hero video alone is now 945 KB on phones and 2.9 MB on desktop if every slide loads (PERF-02).
  - This audit's dev-server numbers can't confirm the benchmark, though CLS 0 does hold.
- **Expected:** A current production baseline, so the fixes in this report can be shown to preserve or improve it, as you asked.
- **Evidence:** Dev-only measurement (see the table at the top of this section).
- **Fix:**
  - Run `pnpm build && pnpm start`.
  - Re-run `home-performance.spec.ts` and the slow-4G LCP/CLS probe on `/`, `/about`, `/tele-ads` and `/artists/submit` before and after the fix batches.
  - Update PRODUCT.md if the figures have moved.
- **Complexity:** S
- **Acceptance:** PRODUCT.md shows a dated production baseline, and each fix batch reports before/after numbers.

### PERF-06 · P3 · Lenis runs a never-ending animation loop, even on touch devices where it does nothing

- **Route / component:** all routes · `SmoothScroll`
- **Location:** `src/components/public/SmoothScroll.tsx:15-37` (the rAF loop at 26-31)
- **Current:**
  - Lenis only smooths the mouse wheel; touch scrolling is native.
  - Phones still download Lenis (about 5.4 KB gz) and run `requestAnimationFrame` continuously.
- **Expected:** No idle work on touch devices.
- **Evidence:** Code-verified.
- **Fix:**
  - Skip Lenis (dynamic import) under `(hover: none)` or `(pointer: coarse)`.
  - On desktop, run the loop only while scrolling.
  - Wheel feel on desktop is unchanged.
- **Complexity:** S
- **Acceptance:** With touch emulation, an idle trace shows no SmoothScroll callbacks and no Lenis request.

### PERF-07 · P3 · For returning visitors, the announcement bar flashes and then slides away, and the nav jumps

- **Route / component:** all routes · `AnnouncementBar` and `Nav`
- **Location:** `src/components/public/AnnouncementBar.tsx:29-34, 55`; `PublicDesignTokens.theme.css:139-141, 171-176`
- **Current:**
  - The server always renders the bar.
  - For visitors who dismissed it, it slides up after hydration, and the nav's `top` animates from 34 px to 0.
  - On the slow profile this happened at about 6.6 s.
- **Expected:** First paint already in the dismissed state. CLS 0 per PRODUCT.md.
- **Evidence:** Playwright with the dismissal key set, on the slow profile:
  - CLS **0.0028**;
  - six `nav` layout shifts between 6.65 and 6.74 s.
- **Fix:**
  - An inline head script sets `html[data-ann-dismissed]` from `localStorage` before paint.
  - Two CSS rules hide the bar and set the nav to `top: 0` under that attribute.
  - Live dismissal keeps its animation.
- **Complexity:** S
- **Acceptance:** A returning visitor gets CLS 0 and the nav at the top from first paint.

### PERF-08 · P3 · Unused fonts and theme CSS ship on public pages

- **Route / component:** all routes · root layout
- **Location:** `src/app/layout.tsx:2, 7-17, 32` (Geist and Geist Mono); `src/app/globals.css:11-12, 52-124` (the shadcn theme and base layer)
- **Current:**
  - Public pages use Arial, Georgia and Courier New, yet the Geist `@font-face` rules ship.
  - According to the production-build review, Next.js emits a `preconnect` to the site's own origin because the fonts aren't preloaded. That wasn't visible in the dev HTML.
  - The shadcn base layer also causes A11Y-01's gray focus ring.
- **Expected:** Public pages load only what they use. The dashboard keeps its own setup when it is built.
- **Evidence:**
  - Code-verified.
  - The prod-build observation comes from the code review and was not reproduced in dev.
- **Fix:** Move the font setup into the future dashboard/app layout. Keep the shadcn theme but scope it away from `.mm-public`. No font is removed from anything visible.
- **Complexity:** S
- **Acceptance:** Production HTML for `/` has no Geist `@font-face` and no self-preconnect.

### PERF-09 · P3 · Asset caching and duplicate files

- **Route / component:** all routes · `public/`
- **Location:** `next.config.ts:10` (immutable caching only for `/assets`); `public/images/tamasha-music-logo.png` vs `public/silderlogo/TamashaMusic.png`; `public/images/amazon-music.svg`, `public/images/orbit-badge.svg`
- **Current:**
  - `/images/*` and `/silderlogo/*` are revalidated on every visit.
  - The Tamasha logo exists twice with the same MD5, and `/` requests both URLs.
  - Two SVGs are about 10–12 KB unminified.
  - `tele-ads-mobile.webp`, `file.svg`, `globe.svg`, `next.svg`, `vercel.svg` and `window.svg` are unused.
- **Expected:** Long caching for static media, one copy per asset.
- **Evidence:** `md5sum` (identical hashes). The Playwright network log shows both Tamasha URLs.
- **Fix:**
  - Extend the immutable cache header to the other static folders, or move the files into `/assets`.
  - Point both references at one file.
  - Minify the two SVGs.
  - Remove the unused files, but use `tele-ads-mobile.webp` in PERF-03.
- **Complexity:** S
- **Acceptance:** One Tamasha logo request per visit, and static images served `immutable`.

### PERF-10 · P3 · Client JavaScript that could be trimmed

- **Route / component:** all routes
- **Location:**
  - `src/lib/utils.ts:1`: the `cn` runtime, about 13.5 KB gz on every route
  - `src/components/public/tele-ads/TeleHeroActions.tsx:1`: `"use client"` for a plain link
  - `src/components/public/home/OnePlatformSection.tsx:1`: the whole section is a client component for the tilt alone
  - `SampleAdInline`: ships but can never show (CQ-08)
- **Current:** Every public route carries these bytes and hydration costs.
- **Expected:** Client JS only where interaction needs it.
- **Evidence:** Chunk sizes from the existing production build in `.next` (code review).
- **Fix:**
  - Consider `cn/next`'s compile-time mode after CQ-01. HeroCarousel and SystemsCarousel rely on runtime merging, so verify them.
  - Drop `"use client"` from `TeleHeroActions`.
  - Isolate the tilt in a small client wrapper.
- **Complexity:** S–M
- **Acceptance:** Route JS (gz) on a production build drops, with no behaviour change.

**Measured and fine:**
- CLS is 0 on every route for first-time visitors.
- Off-screen pausing works on `/` (5 animations at the top, 1 running).
- Scroll frame pacing on `/` at a 4× CPU throttle: p50 17 ms, p95 17 ms.
- The nav's 18 px backdrop blur produced no long frames in that probe.
- No web-font swaps occur.
- Every `.mp4` has faststart and no audio track.
- `/assets` is cached `immutable`.
- Unused-but-approved dependencies (sonner, zod, react-hook-form, date-fns, lucide-react) are reserved for dashboards in `docs/DEPENDENCIES.md` and are not shipped, because nothing imports them.

## Code quality and design-system integrity (CQ)

### CQ-01 · P1 · `cn()` silently drops the site's custom font-size classes

- **Route / component:** all routes · `src/lib/utils.ts` (53 `cn()` call sites in 25 files, plus 22 `Reveal` `className` values)
- **Location:** `src/lib/utils.ts:1` (`export { cn } from "cn";`)
- **Current:**
  - The `cn` package (a tailwind-merge replacement) doesn't know the custom `mm-*` theme tokens.
  - It treats `text-mm-*` as a text **colour**, so any class string that combines a custom size with `text-white` loses the size. That is how VIS-01 happens.
  - It also misclassifies:
    - `shadow-mm-cta` as a shadow colour;
    - `bg-mm-grid`, `bg-mm-hero-shade` and `bg-mm-record` as background colours;
    - `animate-about-*` as part of the `animate` group.

    These are latent bugs that will bite the next time two such classes meet.
- **Expected:** Merging understands the project's own tokens.
- **Evidence:**
  - Running the real package on every call site (88 branch combinations): `cn("text-mm-11 font-bold text-white")` returns `"font-bold text-white"`.
  - With the config below, only intended conflicts are dropped, for example the hero dot's `w-2` → `w-7`.
- **Fix:** Configure the package that is already installed (`cn/config`), with no new dependency:

  ```ts
  import { createCn } from "cn/config";
  export const cn = createCn({
    extend: {
      theme: {
        text: ["mm-8", "mm-9", "mm-11", "mm-17", "mm-mobile-link", "mm-hero", "mm-hero-mobile", "mm-final"],
        tracking: ["mm-menu", "mm-wide", "mm-hero"],
        shadow: ["mm-cta"],
        radius: ["mm-pill"],
        blur: ["mm-nav"],
        ease: ["mm"],
        aspect: ["mm-tele-video"],
      },
      classGroups: {
        "text-shadow": [{ "text-shadow": ["mm-hero"] }],
        "bg-image": [{ bg: ["mm-grid", "mm-hero-shade", "mm-record"] }],
      },
    },
  });
  ```

  Do **not** register `leading` tokens: that makes `about/page.tsx:209` lose `leading-mm-hero` to `text-5xl`. Add a unit test for the announcement string.
- **Complexity:** S
- **Acceptance:**
  - `cn("text-mm-11 font-bold text-white")` keeps all three classes (unit test).
  - The announcement bar computes 11 px.
  - A screenshot diff of all routes at 390 and 1440 px shows no change except VIS-01.

### CQ-02 · P1 · An unlayered global reset overrides component styles and forces `!important` workarounds

- **Route / component:** all routes · `public-base.css`
- **Location:** `src/app/(public)/public-base.css:76-81`: `.mm-public a, .mm-public button, .mm-public input { font: inherit; color: inherit; }`
- **Current:**
  - The rule sits outside any `@layer`, so it beats every Tailwind utility (in `@layer utilities`) and every single-class module rule on links, buttons and inputs, whatever their specificity.
  - Victims: VIS-02 (footer), VIS-03 (TELE ADs FAQ, date-picker days, campaign chips), and the `/contact` phone and path links.
  - It also explains 20 of the 37 Tailwind `!` modifiers (Nav 24, FinalCta 5, AnnouncementBar 4, CampaignBuilder 3, ArtistSubmitForm 1).
  - Tailwind's preflight already does `font: inherit; color: inherit` in `@layer base`, so the rule adds nothing except the override.
- **Expected:** Component and utility styles win over the reset.
- **Evidence:**
  - Compiled CSS shows the rule unlayered.
  - Runtime: footer links compute 16 px Paper, and the `/tele-ads` FAQ computes 16 px.
  - A cascade harness on the real stylesheets confirmed each victim.
- **Fix:**
  - Delete the rule, or wrap it in `@layer base`.
  - Then remove the `!` modifiers that existed only to beat it.
  - Because this restores authored sizes in several places (the VIS items), ship it alone, with a screenshot comparison at 390, 800 and 1440 px on every route.
- **Complexity:** M
- **Acceptance:**
  - The VIS-02 and VIS-03 values compute as authored.
  - No `!` remains whose only purpose was beating the reset.
  - Every other pixel is unchanged in the screenshot comparison.

### CQ-03 · P2 · `TargetingSection.module.css` is declared twice

- **Route / component:** `/tele-ads` · `TargetingSection`
- **Location:** `src/components/public/tele-ads/TargetingSection.module.css`:
  - `:64-234` duplicates `:387-557` (one value differs)
  - `:269-335` is byte-identical to `:581-647`
  - `:8-50` is superseded by `:337-380`
  - The 950 px overrides at `:236-267` are cancelled by the later base rules.
- **Current:** About 330 of 653 lines (10 KB) are dead, and the tablet layout never applies (RES-05).
- **Expected:** One definition per selector, with media overrides after the base rules.
- **Evidence:** Diff of the two blocks; runtime overlap in RES-05.
- **Fix:**
  - Delete the duplicated block, keeping the keyframes and the few rules that exist only once.
  - Place the 950 px overrides after the base rules.
- **Complexity:** S
- **Acceptance:** RES-05 passes, and each selector appears once (apart from intentional media overrides).

### CQ-04 · P2 · Competing breakpoint systems disagree at the edges

- **Route / component:** all routes
- **Location (inventory):**
  - Site `max-mm-*` utilities: <620, <950, <1180.
  - Tailwind `sm`/`md`/`lg`/`xl`: 640/768/1024/1280.
  - Tailwind `max-sm`: `DspMarquee.tsx:49, 57`.
  - Module `@media (max-width)`:
    - 600 (`CampaignBuilder.module.css:410`)
    - 620
    - 650 (`shared.css:235-258`, `ArtistSubmitForm.module.css:15`, …)
    - 700
    - 900 (`CampaignBuilder.module.css:395`, `SellerContactModal.module.css:26`)
    - 950
    - 1000 (`shared.css:229`)
    - 1100
  - JS: `HeroCarousel.tsx:19` (<620) vs `LazyVideo.tsx:68` (≤620).
- **Current:**
  - Tailwind max variants mean `< X`, while module CSS means `≤ X`.
  - At exactly **950 px**, `public-base.css:105` restores the native cursor while the custom dot is still shown, so two cursors appear.
  - At exactly **620 px**, the home hero is in desktop mode while FAQ, Contact and TELE ADs modules are in phone mode.
  - Other changes switch at different widths for the same intent:
    - the FAQ goes two-column at 768 px on `/` but at >950 px on `/tele-ads`;
    - form grids collapse at 650 px (Submit Music), 620 px (Contact) and 900 px (campaign).
- **Expected:** One breakpoint per intent, with no width that shows mixed modes. DESIGN.md's `mm-sm` 620 / `mm-md` 950 / `mm-lg` 1180 are the site's own system.
- **Evidence:** Inventory from the code review; the 950 px double cursor follows from the two rules.
- **Fix:**
  - Use `max-width: 619.98px` / `949.98px` in modules.
  - Map the stray 600/650/700/900/1000/1100 queries to the nearest `mm-*` breakpoint where the intent is the same.
  - **TBD:** keep any that are genuinely component-specific, for example the campaign builder's 900.
- **Complexity:** M
- **Acceptance:**
  - At 619, 620, 621, 949, 950 and 951 px, every component agrees on the mode.
  - Forms collapse at one width.

### CQ-05 · P2 · Some styles depend on stylesheet load order

- **Route / component:** `/tele-ads/create` campaign modal; `/contact` phone and path links
- **Location:**
  - `src/components/public/tele-ads/SellerContactModal.module.css:1-5` vs `src/components/public/shared.css:318-326`: equal specificity
  - `src/app/(public)/contact/page.module.css:50-57, 104-109` vs the global reset
- **Current:**
  - The campaign modal is 660 px / 24 px radius / `#0b101b` or 520 px / 22 px / `#0b121e`, depending on which CSS chunk loads last.
  - The contact phone link is 28 px / 800 or 16 px / 400, by the same mechanism.
  - Route-level code splitting can flip either one.
- **Expected:** Deterministic styling.
- **Evidence:** Cascade harness: swapping the stylesheet order flipped both results.
- **Fix:**
  - Raise the module selector's specificity (`:global(.mm-public) .seller-account-modal :global(.flow-modal-card)`).
  - The contact links are fixed by CQ-02.
- **Complexity:** S
- **Acceptance:** The same computed values with either stylesheet order.

### CQ-06 · P3 · Duplicate selector blocks and redundant `!important`

- **Route / component:** all routes · `shared.css`, `tele-ads/page.module.css`, `FaqAccordion.module.css`
- **Location:**
  - `src/components/public/shared.css`:
    - `.btn` at 16-30 and 56-61
    - `.btn.fill` at 32-36 and 63-68 (the first is dead)
    - `.btn.light` at 38-42 and 70-74 (the first is dead)
    - `.eyebrow` / `.route-kicker` at 48-54, 87-95, 260-268, 296-301
    - `.route-hero2 h1` across five blocks (107-113 … 289-294)
    - four separate `@media (max-width: 650px)` blocks (235-258)
    - 14 `!important`
  - `src/app/(public)/tele-ads/page.module.css:343-414`: 23 `!important`, all redundant
  - `src/components/public/FaqAccordion.module.css:9-21` vs `53-57`
- **Current:** The effective values are correct, but you can only find them by reading every block. Several declarations are dead (`shared.css:21, 26, 53, 93, 108-110, 249-251, 298`).
- **Expected:** One block per selector.
- **Evidence:** Effective values verified at runtime (code review).
- **Fix:** Merge each selector into one block and drop the `!important`s.
- **Complexity:** S
- **Acceptance:** Computed styles are unchanged (screenshot comparison) and `shared.css` has no `!important`.

### CQ-07 · P3 · Token drift: near-duplicate colours, radii and component variants

- **Route / component:** mostly the TELE ADs and form modules
- **Location (DESIGN.md "Known Inconsistencies", each re-verified):**
  - **Pinks:** 12 near-duplicates (`ContactForm.module.css:44`, `CampaignBuilder.module.css:297, 362`, `SellerContactModal.module.css:18`, `TargetingSection.module.css:207, 530`, `contact/page.module.css:47, 61, 89`, …).
  - **Error colours:** 4 (`shared.css:215, 226`, `LoginForm.module.css:19`, `rose-400` at `ArtistSubmitForm.tsx:370, 391`, `CampaignBuilder.tsx:841`, `SellerContactModal.tsx:113`).
  - **Gradient variants:** `#ff8a3d` ×6 including `CampaignConfirmation.module.css:29`; `#ff843d` (`shared.css:150`); RouteArt `#ff7b3f`/`#ffb43d`.
  - **Dark surfaces:** about 16 near-duplicates.
  - **Grays:** 7 muted plus about 18 light, and warm `#cfcac0` / `stone-300`.
  - **Hairline opacities:** 9 (7–18%).
  - **Card radii:** 13.
  - **Dropdowns:** radius, padding, max-height and option padding all vary.
  - **Chips:** 4 chip styles with 3 transition setups.
  - **Placeholders:** 2 colours. **Textarea heights:** 2.
  - **Focus pseudo-classes:** `:focus` and `:focus-visible` mixed.
  - **Transitions:** `transition: all` in `Toast`, the FAQ icon, targeting chips and `.btn`.
- **Current:** Same role, slightly different values. Invisible one at a time, but it makes the TELE ADs flow feel subtly off-system and makes every edit a guess.
- **Expected:** Each role uses its DESIGN.md token: Kicker, TELE, Focus and Error Pink; the Form, Field and TELE surfaces; Muted, Helper, Label and Lead Gray; Hairline 10% / Field Border 14%; the documented radius scale; `--mm-ease` with explicit properties.
- **Evidence:** Grep counts from the code review. `impeccable detect` raised 140 design-system advisories (67 font-size, 42 colour, 31 radius); 81 of them are in `TargetingSection` (24), `CampaignBuilder` (22), `tele-ads/page` (14), `contact/page` (11) and `shared.css` (10).
- **Fix:**
  - Map each value to its existing token by role. **No new tokens and no renames.**
  - Do it module by module, each with a screenshot comparison. The differences are small by design, so the visible change should be minimal.
- **Complexity:** L (spread across many files, each change trivial)
- **Acceptance:**
  - Grep finds only the four documented pinks, one error text colour and the documented radii in public CSS.
  - The detector's design-system advisory count drops substantially.

### CQ-08 · P3 · Decision needed · Dead, unreachable and undefined code

- **Route / component:** various
- **Location and current state:**
  - **`SampleAdInline`** (`src/components/public/tele-ads/SampleAdInline.tsx`; `TeleAdsContext.tsx:44`):
    - It renders with `hidden={!sampleVisible}`, and `showSample()` is never called, so the block can never appear.
    - If it were shown:
      - its play button would be invisible (`#f7f7fb` ▶ on white, about 1.06:1, because of CQ-02);
      - it toggles an icon without playing audio;
      - its `wave` keyframes animate `height` to 58 px inside a 36 px container, whether or not anything is "playing".
  - **`MultiSelectField`** (`src/components/public/forms/MultiSelectField.tsx`): imported nowhere.
  - **Unused `--mm-*` variables** (`public-base.css:24-36`): 9 of them. `--mm-lime` is actually orange.
  - **Dead selectors:**
    - `ContactForm.module.css:1-3, 20-38`
    - `SampleAdInline.module.css:7-17`
    - `SellerContactModal.module.css:13-15, 31-33`
    - `MultiSelectField.module.css:89-91`
    - `tele-ads/page.module.css:189-191, 364-378, 403-409`: `.tele-detail-video-shade`, whose element was removed in af46d55. The `/tele-ads` hero copy now sits on unshaded video and its contrast should be checked.
  - **Class references with no rule:**
    - `styles["faq-intro"]` (`tele-ads/page.tsx:184`)
    - `styles["contact-pro-form"]` (`ContactForm.tsx:80`)
    - `className="helper"` (`CampaignBuilder.tsx:815`)
  - **Unused theme token:** `size-mm-orbit-ring` (see ANI-05).
- **Expected:** No unreachable UI and no dead rules.
- **Evidence:** Static scan plus grep, and the `showSample` call graph.
- **Fix:**
  - **Decision needed (TBD):** should the TELE ADs sample ad be wired up, or removed?
    - If wired: fix the play-button colour (Button Ink), animate the bars with `transform: scaleY` only while playing, and keep them inside the container.
    - If removed: delete the component, the context field and the CSS.
  - Delete `MultiSelectField`, unless dashboards will need it (TBD).
  - Delete the dead variables, selectors and undefined references.
- **Complexity:** S
- **Acceptance:** A dead-CSS scan reports nothing, and every rendered component is reachable.

## DESIGN.md Known Inconsistencies: verification

Every entry in DESIGN.md's "Known Inconsistencies" was re-checked against the code and, where possible, the running site.

**Verdicts**
- **Intentional:** a deliberate variation. Keep it.
- **Defect:** an accident. It is fixed by the linked issue.
- **Decision:** your call.
- **Corrected:** the DESIGN.md entry itself was inaccurate and has been fixed.

| DESIGN.md entry | Verdict | Notes | Issue |
|---|---|---|---|
| Two heading weights (700 home and About, 400 inner pages) | **Decision** | Caused by Tailwind preflight (`h1…h6 { font-weight: inherit }`): the inner-page rules never set a weight. Most likely a migration side-effect, but recorded as you asked. The scope is wider than documented (also Contact, campaign builder, login). | VIS-04 |
| Announcement bar 16 px instead of 11 px | **Defect** | Confirmed by running `cn` and by computed style | VIS-01, CQ-01 |
| Missing space before "Watch →" | **Defect** | Confirmed (0 px gap) | VIS-07 |
| One Platform headline tracking | **Defect** | Confirmed (`normal` vs −0.05em) | VIS-08 |
| Labels: `.field` vs `.seller-field` | **Intentional** | Documented split; code comment at `shared.css:344-346` | — |
| Labels: Contact form label | **Defect** | Same role as `.field`, different style | VIS-06 |
| Labels: genre and city group headings | **Defect** (minor) | Should share one style on the label token | CQ-07 |
| Global reset overrides local sizes | **Defect** | Confirmed. **Corrected:** the home FAQ's 15 px rule does win. Victims are the TELE ADs FAQ, date-picker days, campaign chips and footer links. | CQ-02, VIS-02, VIS-03 |
| Near-duplicate pinks | **Defect** | All 12 confirmed | CQ-07 |
| Four error colours | **Defect** | Confirmed. Keep `#ff4f73` for invalid borders (documented role). | CQ-07 |
| Gradient hex variants | **Defect** | Confirmed, plus a sixth use in `CampaignConfirmation.module.css:29` | CQ-07 |
| Gradient OKLab vs sRGB blending | **Intentional** (framework behaviour) | Tailwind v4 interpolates in OKLab. No action. | — |
| Near-duplicate dark surfaces | **Defect** | Confirmed | CQ-07 |
| Near-duplicate grays and warm grays | **Defect** | Confirmed (7 muted, about 18 light) | CQ-07 |
| Hairline opacities | **Defect** · **Corrected** | There is no 16%. 7% and 18% exist. | CQ-07 |
| Unused or misnamed `--mm-*` variables | **Defect** | Confirmed (9 unused) | CQ-08 |
| Three input styles: `.field` vs `.seller-field` | **Intentional** | Documented | — |
| Three input styles: Contact | **Defect** | | VIS-06 |
| Two focus rings: seller 8% | **Intentional** | Documented for the campaign builder | — |
| Two focus rings: Contact uses the seller ring; `:focus`/`:focus-visible` mix | **Defect** | | VIS-06, CQ-07 |
| Placeholders and textarea heights | **Defect** (minor) | | CQ-07 |
| Four chip styles | **Defect** | Unselected campaign chips also lose their colour to the reset | CQ-07, VIS-03 |
| Dropdown radius and padding | **Defect** (minor) | | CQ-07 |
| Modal override depends on load order | **Defect** | Confirmed: 660 vs 520 px | CQ-05 |
| Thirteen card radii | **Defect** for same-role pairs | Different roles using different steps of the documented scale is intentional | CQ-07 |
| Three phone side margins | **Defect**, worse than documented | Padding also *shrinks* between 640 and 959 px | RES-06 |
| Three overlapping breakpoint systems | **Defect** at the edges | Off-by-one at exactly 620 and 950 px (double cursor) | CQ-04 |
| Same change at different widths | **Defect** | Plus `/contact`'s stacked top offset | CQ-04, RES-10 |
| Shared easing not used everywhere; `transition: all` | **Defect** (minor) | Also `.btn` | CQ-07 |
| Duplicate keyframes (RouteArt `float`) | **Defect** (minor) | | ANI-07 |
| `TargetingSection.module.css` declared twice | **Defect** | Causes a visible overlap at 621–699 px | CQ-03, RES-05 |
| Sample ad `wave` runs regardless of playback | **Defect** (latent) | The whole block is unreachable | CQ-08 |
| No designed focus style | **Defect** · **Corrected** | Outlines aren't removed on `.btn` and similar elements. The default ring is repainted 50% gray by the shadcn base layer. The three genre-picker rules are the weak ones. | A11Y-01 |
| Cursor hiding "correctly limited" | **Defect** · **Corrected** | Three rules hide the cursor unconditionally | A11Y-10 |
| Unused Geist fonts | **Defect** (minor) | | PERF-08 |
| Unused shadcn theme and Button | **Intentional** | Reserved for dashboards (`docs/DEPENDENCIES.md`), but its base layer leaks onto public pages | A11Y-01, PERF-08 |
| Dead CSS and undefined class references | **Defect** | Confirmed, plus more | CQ-08 |
| `docs/UI_DESIGN_SYSTEM.md` out of date | **Resolved** | Updated in this audit | — |

**Other DESIGN.md corrections applied:**
- The eyebrow and kicker line-height is **1.4**, not 1.35. The YAML and the sidecar were updated too.
- Footer links render at 16 px (noted against the "Small caps" role).
- The seller label is weight **800**.
- The Fair Rights orbit ring is **not currently rendered** (see ANI-05).
- The reset entry now names its real victims.

## Patterns and systemic issues

1. **The live site doesn't always render its own code.** Four mechanisms cause about ten visible symptoms:
   - `cn` drops classes (CQ-01);
   - an unlayered reset (CQ-02);
   - a self-cancelling duplicate stylesheet (CQ-03);
   - Tailwind v4 `translate` vs `transform` (ANI-02).

   Fix the mechanisms, not the symptoms, and screenshot-compare each one.
2. **Accessibility mechanics stop at the visual layer.** Every custom interactive pattern was built visually but lacks state, focus and naming: the menu, the modals, the carousel, the artist search, genre, date and city pickers, the chips, the toast and the wizard.
   - A few small shared building blocks, written once, would fix most of A11Y-04 to A11Y-21: a disclosure hook, a native `<dialog>` wrapper, a combobox pattern, a `useReducedMotion` hook and a status/live-region component.
   - No new dependency is needed. `@base-ui/react` is already installed as the shadcn foundation if you prefer its primitives.
3. **One brand choice drives most contrast failures.** White small text on the pink → orange → marigold gradient appears on the buttons, the announcement bar and the closing section. A single decision (A11Y-02 and A11Y-03) resolves all of them.
4. **Two code generations.** The Tailwind-era home components are consistent and token-driven. The older CSS-module components (the TELE ADs flow, Contact, the forms, `shared.css`) carry nearly all of the drift, duplicates and `!important`s.
5. **Motion guarantees are opt-in per component.** Off-screen pausing and reduced motion work wherever a component opted in (`/`, `/tele-ads`, `LazyVideo`, the cursor, Lenis). They are missing where it didn't: `/about`, RouteArt, the hero's JS, the tilt.
6. **Content waits for JavaScript.** `Reveal` and `StoryCopy` keep content hidden or dimmed until hydration, which works against PRODUCT.md's slow-network phone context.

## Positive findings

- **Layout stability:** CLS 0 on every route for first-time visitors. Video boxes reserve their aspect ratio, and every `next/image` has dimensions or `fill` plus `sizes`.
- **Fonts:** none are downloaded. The system typefaces (Arial, Georgia, Courier New) are both a brand choice and a big speed win.
- **Hero media (DEC-038):**
  - the slide-1 poster is server-rendered, with a mobile `<source>` and `fetchPriority="high"`;
  - video waits for `load`;
  - only the active slide plays;
  - playback pauses off-screen and in hidden tabs.
- **Event handling:** every scroll listener is passive and rAF-throttled, and attached only while needed. The nav's compact state uses an IntersectionObserver sentinel, not scroll reads.
- **Custom cursor:** moves by transform, stops its loop when idle, is skipped on touch and under reduced motion, and hides the body cursor only once it is running.
- **Reduced motion:** a global rule covers every CSS animation and transition. `LazyVideo`, the cursor and Lenis honour the setting.
- **Off-screen pausing** works on `/` and `/tele-ads`.
- **Animation cost:** marquees, spinners and signal dots animate only transform and opacity.
- **Media files:** every `.mp4` has faststart and no audio track, and `/assets` is cached `immutable`.
- **Responsive:** no overflow on 5 of 7 routes at any of the 9 widths.
- **Accessibility groundwork:**
  - every icon-only button has an `aria-label`;
  - `lang="en"` is set, with a `<main>` landmark and Next.js's route announcer;
  - the FAQ uses real buttons with `aria-expanded`;
  - the targeting chips use `aria-pressed`;
  - `RequiredMark` is paired with native `required`;
  - the bio counter is a polite live region;
  - submit errors use `role="alert"`;
  - `validateForm` focuses the first invalid field;
  - input types are correct throughout;
  - the honeypot is properly hidden.
- **Design-system strength:** the Tailwind-era components use the `mm-*` tokens consistently, and the brand's rules (one light, one italic word, poster tracking) are applied with discipline. That is why the remaining drift stands out.

## Prioritized implementation checklist

**Step 0:**
- [ ] Settle the 10 items in "Decisions needed".
- [ ] PERF-05: record a production performance baseline.

Then work top to bottom. Within each severity, items are ordered so that foundations land first. Ship CQ-01 and CQ-02 alone, with a screenshot comparison, because they visibly restore authored sizes.

### P1: fix before release (27)

- [ ] **CQ-01** · Configure `cn` to know the `mm-*` tokens (S)
- [ ] **CQ-02** · Remove or layer the global a/button/input reset, then drop the reset-only `!` modifiers (M)
- [ ] **A11Y-01** · Site-wide `:focus-visible` ring in Focus Pink (S)
- [ ] **A11Y-09** · Make the dismissed announcement bar inert (S)
- [ ] **A11Y-10** · Gate `cursor: none` on the active custom cursor (S)
- [ ] **A11Y-06** · `inert` on hidden hero slides; one h1; current dot (S)
- [ ] **A11Y-04** · Mobile menu state, focus management and Escape (M)
- [ ] **RES-02** · Wrap `/artists/submit` in `PageShell` (S)
- [ ] **A11Y-05** · Hero: pause control, reduced motion, pause on focus (M) · *decision: placement*
- [ ] **A11Y-07** · Video pause controls; hero video under reduced motion (M) · *decision: placement*
- [ ] **A11Y-08** · Site-wide pause-motion toggle; DSP pause on focus (M) · *decision: placement*
- [ ] **ANI-01** · `/about` off-screen pausing; transform-only travel and node (S–M)
- [ ] **PERF-01** · About hero visible without hydration (M)
- [ ] **A11Y-12** · Contact-modal labels and blank-input error (S)
- [ ] **A11Y-11** · Shared native `<dialog>` for both TELE ADs modals (M)
- [ ] **A11Y-13** · `aria-describedby` and `aria-invalid` on fields (S–M)
- [ ] **A11Y-14** · `autocomplete` tokens (S)
- [ ] **A11Y-15** · Focus the confirmation or step heading after submit and Continue (S)
- [ ] **A11Y-16** · Announced toast; inline contact error (S)
- [ ] **A11Y-17** · Artist search combobox (M)
- [ ] **A11Y-18** · Genre picker combobox and focus return (M)
- [ ] **A11Y-19** · Date picker naming, dialog semantics and focus return (M)
- [ ] **A11Y-20** · Chip selected state exposed (S)
- [ ] **A11Y-21** · Label the schedule select and budget slider; thumb focus (S)
- [ ] **A11Y-22** · `/tele-ads/login`: restore or remove (S) · *decision*
- [ ] **A11Y-02** · Gradient button label contrast (S) · *decision*
- [ ] **A11Y-03** · Announcement and closing-section text contrast (S) · *decision*

### P2: next pass (29)

- [ ] **VIS-01**, **VIS-02**, **VIS-03** · Verify after CQ-01 and CQ-02 (S)
- [ ] **CQ-03** · Remove the duplicate TargetingSection block (S) → also closes **RES-05**
- [ ] **RES-05** · Verify no targeting overlap at 621–950 px (S)
- [ ] **ANI-02** · `translate` in the slide and menu transitions (S)
- [ ] **CQ-05** · Specificity fix for the campaign modal (S)
- [ ] **RES-07** · Close the mobile menu when crossing 950 px (S)
- [ ] **RES-03** · Campaign-builder top offset (S)
- [ ] **RES-01** · `overflow-x: clip` around the tilted dashboard (S)
- [ ] **RES-04** · StoryCopy shift, opacity and no-JS state (S)
- [ ] **A11Y-24** · Footer row, Systems cards and hero dot contrast (S)
- [ ] **VIS-05** · Nav tint over the Tamasha band (S)
- [ ] **VIS-06** · Contact form on the shared field styles (S)
- [ ] **A11Y-23** · FAQ: hide closed answers; grid-rows transition (S)
- [ ] **A11Y-27** · Campaign builder secondary semantics (M)
- [ ] **RES-08** · Ad preview modal reflow (S)
- [ ] **RES-09** · Enlarge primary touch targets (S)
- [ ] **A11Y-25** · Skip link, landmark labels, title template, mock dashboard as image (S)
- [ ] **A11Y-26** · Hide duplicated marquee content (S)
- [ ] **ANI-04** · Reduced motion for the tilt and smooth scrolling (S)
- [ ] **ANI-03** · Runway width and DSP seam (S)
- [ ] **VIS-04** · Inner-page heading weight (S) · *decision*
- [ ] **RES-06** · One gutter, never shrinking (M) · *decision*
- [ ] **PERF-05** · Production baseline, if not already done in Step 0 (S)
- [ ] **PERF-02** · Hero video chain and Save-Data (M)
- [ ] **PERF-03** · `LazyVideo` responsive posters and deferral (M)
- [ ] **PERF-04** · Right-size logo images (S)
- [ ] **CQ-04** · Align breakpoints; fix the off-by-one edges (M)

### P3: when time permits (17)

- [ ] **VIS-07** · Space before "Watch →" (S)
- [ ] **VIS-08** · One Platform headline tracking (S)
- [ ] **VIS-09** · Brand gradient on the violet badge (S)
- [ ] **VIS-10** · Closing disc clearance at 1024 px (S)
- [ ] **RES-10** · `/contact` top offset (S)
- [ ] **ANI-05** · Orbit ring: restore or remove (S) · *decision*
- [ ] **ANI-06** · Magnetic buttons keep the hover lift (S)
- [ ] **ANI-07** · Animation polish (S)
- [ ] **A11Y-28** · Decorative glyphs, alt text and headings (S)
- [ ] **PERF-06** · Lenis only where it helps (S)
- [ ] **PERF-07** · Returning-visitor announcement state before paint (S)
- [ ] **PERF-08** · Move Geist and the shadcn base styles off public pages (S)
- [ ] **PERF-09** · Static caching and duplicate assets (S)
- [ ] **PERF-10** · Client JS trimming (S–M)
- [ ] **CQ-06** · Merge duplicate selector blocks; drop `!important` (S)
- [ ] **CQ-07** · Map drifted values to existing tokens (L)
- [ ] **CQ-08** · Dead and unreachable code (S) · *decision: sample ad*

## Totals

### By category and severity

| Category | P0 | P1 | P2 | P3 | Total |
|---|---|---|---|---|---|
| Visual design (VIS) | 0 | 0 | 6 | 4 | 10 |
| Responsive (RES) | 0 | 1 | 8 | 1 | 10 |
| Animation (ANI) | 0 | 1 | 3 | 3 | 7 |
| Accessibility (A11Y) | 0 | 22 | 5 | 1 | 28 |
| Performance (PERF) | 0 | 1 | 4 | 5 | 10 |
| Code quality (CQ) | 0 | 2 | 3 | 3 | 8 |
| **Total** | **0** | **27** | **29** | **17** | **73** |

### Other counts

- **Decision needed:** 10 issues.
- **Verification method:**
  - Runtime-verified in a browser: VIS-01–05, VIS-07–08, VIS-10, RES-01–07, RES-09, RES-10, ANI-01–03, A11Y-01, A11Y-04–06, A11Y-09, A11Y-10, A11Y-22, A11Y-23, A11Y-24 (computed), PERF-01, PERF-02, PERF-04, PERF-07, CQ-01, CQ-02.
  - The rest are code-verified, with file:line spot-checked.

## Recommended Actions

In priority order. Each runs within this audit's constraints: no redesign, no new colours, fonts or animation concepts, no new dependencies.

1. **[P1] `/impeccable harden`: the silent-override foundations.**
   - CQ-01 (configure `cn`) and CQ-02 (layer or remove the reset).
   - Then CQ-03, CQ-05 and ANI-02.
   - Verify VIS-01–03 and RES-05 by screenshot comparison.
2. **[P1] `/impeccable harden`: keyboard, focus and ARIA mechanics.**
   - A11Y-01, A11Y-04, A11Y-06, A11Y-09 and A11Y-10.
   - Then the forms and widgets: A11Y-11 to A11Y-21.
   - Then A11Y-22 and the contrast items A11Y-02 and A11Y-03, once decided.
3. **[P1] `/impeccable harden`: motion controls and reduced motion.** A11Y-05, A11Y-07, A11Y-08 and ANI-04, once the control placements are decided.
4. **[P1] `/impeccable optimize`: `/about` main-thread cost and hydration-gated content.**
   - ANI-01 and PERF-01.
   - Then PERF-05 (baseline), PERF-02, PERF-03 and PERF-04.
5. **[P1] `/impeccable adapt`: chrome offsets and small-screen issues.**
   - RES-02, RES-03, RES-01, RES-04, RES-07, RES-08 and RES-09.
   - Then A11Y-24 and VIS-05.
6. **[P2] `/impeccable layout`: gutters and spacing rhythm.** RES-06 (once decided), RES-10 and VIS-10.
7. **[P2] `/impeccable typeset`: heading weight and tracking, label consistency.** VIS-04 (once decided), VIS-08 and VIS-06.
8. **[P3] `/impeccable distill`: remove what doesn't earn its place.** CQ-08 (once the sample-ad decision is made), CQ-06, CQ-04 and CQ-07.
9. **`/impeccable polish`: final pass.**
   - VIS-07, VIS-09, ANI-03, ANI-05–07, A11Y-23, A11Y-25–28 and PERF-06–10.
   - Then a full-route screenshot comparison at 390, 800 and 1440 px against the pre-fix captures in `docs/audit-evidence/`.
   - Then re-run `/impeccable audit`.
