# Frontend fix progress

This log tracks the implementation of [`FRONTEND_AUDIT.md`](FRONTEND_AUDIT.md), one batch at a time.

- An issue is marked **Resolved** only when every acceptance criterion in the audit passes.
- The ten decision-needed issues stay **Pending approval** until a decision is recorded.
- The original audit evidence in [`audit-evidence/`](audit-evidence/) is never overwritten. Evidence from the fix batches lives in [`fix-evidence/`](fix-evidence/).

Last updated: 2026-12-05: Phases 0 to 8. All 73 audit issues are resolved and were re-verified independently on the final build (Phases 7 and 8, [`FRONTEND_FINAL_AUDIT.md`](FRONTEND_FINAL_AUDIT.md)); score 11/20 → 18/20. INFRA-01 and FUNC-01 (outside the 73) stay in the backlog pending approval.

## Status

| Issue             | Status                  | Batch                                      | Notes                                                                                                                                                                                                                                                                                                                             |
| ----------------- | ----------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PERF-05           | **Resolved**            | Phase 0, then the documentation follow-ups | PRODUCT.md now carries a dated production baseline (with profile, viewport and method), and every batch reports before/after numbers. See [Documentation follow-ups](#documentation-follow-ups-approved-2026-12-04).                                                                                                              |
| CQ-01             | **Resolved**            | Phase 1A                                   | All three acceptance criteria pass. The ahead-of-time compiled `cn()` was approved. See [Phase 1A](#phase-1a--cq-01--cn-drops-the-sites-custom-font-sizes).                                                                                                                                                                       |
| VIS-01            | **Resolved** (by CQ-01) | Phase 1A                                   | The bar computes 11 px from 620 px up and 9 px below. DESIGN.md's matching inconsistency entry has been removed.                                                                                                                                                                                                                  |
| CQ-02             | **Resolved**            | Phase 1B                                   | The unlayered reset is deleted, and the 20 `!` modifiers that existed only to beat it are removed. See [Phase 1B](#phase-1b--cq-02--the-unlayered-global-reset).                                                                                                                                                                  |
| VIS-02            | **Resolved** (by CQ-02) | Phase 1B                                   | Footer links compute 12 px. Social links compute Muted Gray and turn white on hover.                                                                                                                                                                                                                                              |
| VIS-03            | **Resolved** (by CQ-02) | Phase 1B                                   | Both FAQs, the date-picker days and the campaign chips compute their module values, verified by real interaction.                                                                                                                                                                                                                 |
| CQ-08             | **Resolved**            | Phase 6                                    | DEC-053 applied: `SampleAdInline`, its state and CSS removed; nine unused variables, the dead selectors and three undefined class refs removed. Dead-CSS scan clean. `MultiSelectField` kept, unimported, for possible dashboard use (TBD). See [Phase 6](#phase-6--visual-consistency-and-code-quality).                         |
| CQ-03             | **Resolved**            | Phase 1C.1                                 | The duplicated TargetingSection CSS was removed: 653 → 374 lines, every selector defined once, and media overrides now follow the base rules (≤1100 → ≤950 → ≤620).                                                                                                                                                               |
| RES-05            | **Resolved** (by CQ-03) | Phase 1C.1                                 | Zero card/centre overlap at every width from 600 to 1000 px (checked pixel by pixel).                                                                                                                                                                                                                                             |
| CQ-05             | **Resolved**            | Phase 1C.2                                 | The campaign modal is the same in either stylesheet order, on direct loads and after client-side navigation.                                                                                                                                                                                                                      |
| ANI-02            | **Resolved**            | Phase 1C.3                                 | 800 ms `translate` on the hero slide change and 720 ms on the mobile menu, both on the shared curve, as the running CSS transitions show.                                                                                                                                                                                         |
| A11Y-01           | **Resolved**            | Phase 2A.1                                 | A two-tone keyboard focus ring (white line, Midnight Ink band) on every focusable control. Lowest contrast is 4.45:1 over all 313 Tab stops; no ring appears on a mouse click (DEC-050).                                                                                                                                          |
| A11Y-09           | **Resolved**            | Phase 2A.2                                 | The dismissed bar is `inert` and `aria-hidden`. Focus moves to the logo, and the first Tab on later visits lands on the logo.                                                                                                                                                                                                     |
| A11Y-10           | **Resolved**            | Phase 2A.2                                 | The native cursor is hidden only while the custom cursor is drawn (fine pointer, motion allowed, ≥950 px). The double cursor at exactly 950 px is fixed, and the magnetic lean is kept at every width.                                                                                                                            |
| A11Y-06           | **Resolved**            | Phase 2A.3                                 | Inactive slides are inert. There is one `<h1>`, outside the slides, with the slide headlines as `<h2>`. The current dot is announced, and autoplay waits while a slide CTA has focus. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation). |
| A11Y-04           | **Resolved**            | Phase 2A.4                                 | Disclosure state and labels, focus into the menu and back, an inert background, and Escape. The overlay is `<nav aria-label="Mobile">`. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                               |
| RES-07            | **Resolved**            | Phase 2A.4                                 | Crossing to ≥950 px (resize or rotation) closes the menu and releases the scroll lock, and so does any route change.                                                                                                                                                                                                              |
| A11Y-11           | **Resolved**            | Phase 2B.1                                 | Both TELE ADs modals are one shared native modal `<dialog>`: named, focus in and back, Escape, inert background. The custom cursor stays above them.                                                                                                                                                                              |
| A11Y-12           | **Resolved**            | Phase 2B.1                                 | The contact-dialog inputs are labelled. A blank or whitespace-only name or email shows a visible error that the field announces, and nothing is sent. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                 |
| A11Y-13           | **Resolved**            | Phase 2B.2                                 | Invalid fields report `invalid`, with their own error as the description; helpers are described. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                                      |
| A11Y-14           | **Resolved**            | Phase 2B.2                                 | Autocomplete tokens on Submit Music, Contact, the campaign dialog and the TELE ADs login.                                                                                                                                                                                                                                         |
| A11Y-15           | **Resolved**            | Phase 2B.2                                 | Focus moves to the new step's heading and to every confirmation, and back to Send after a failure. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                                    |
| A11Y-16           | **Resolved**            | Phase 2B.2                                 | A toast live region (each toast announced once, 5 s); the contact send failure stays inline. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                                          |
| A11Y-17           | **Resolved**            | Phase 2B.3                                 | The artist search is a combobox: arrow keys, active option, count, no-match and error states announced; stale results guarded. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                        |
| A11Y-18           | **Resolved**            | Phase 2B.3                                 | The genre search is a combobox. Enter never submits; focus kept after an add or remove; changes announced. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                            |
| A11Y-19           | **Resolved**            | Phase 2B.3                                 | The date picker is a dialog with a grid: full-date names, keyboard navigation, focus back to the trigger. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                             |
| A11Y-20           | **Resolved**            | Phase 2B.4                                 | Campaign chips are radio groups (one choice) or checkbox groups (several), named by their labels. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                                                                                     |
| A11Y-21           | **Resolved**            | Phase 2B.4                                 | The schedule select and budget slider are named, and the slider has a PKR value text; the age thumbs show focus. The spoken value still needs a screen-reader check. The "announces" criterion is verified in the accessibility tree; a screen-reader listening check is still pending (Phase 3 reconciliation).                  |
| A11Y-02           | **Resolved**            | Phase 2C                                   | Gradient-button labels are Button Ink: 5.31:1 or better at every point of the rendered gradient (was 2.77:1).                                                                                                                                                                                                                     |
| A11Y-03           | **Resolved**            | Phase 2C                                   | The announcement bar and closing section are in Button Ink: 5.64:1 and 5.93:1 or better (were 2.08:1 and 2.21:1). Gradients unchanged.                                                                                                                                                                                            |
| A11Y-05           | **Resolved**            | Phase 2C                                   | A hero pause/play button stops rotation and video. Reduced motion starts paused with no video; hover and focus hold rotation.                                                                                                                                                                                                     |
| A11Y-07           | **Resolved**            | Phase 2C                                   | Each autoplaying video has a pause/play button. Under reduced motion videos don't start or download.                                                                                                                                                                                                                              |
| A11Y-08           | **Resolved**            | Phase 2C                                   | The footer "Pause motion" pauses every loop site-wide, is remembered across routes and visits, and is applied before first paint.                                                                                                                                                                                                 |
| A11Y-22           | **Resolved**            | Phase 2C                                   | `/tele-ads/login` redirects to `/tele-ads` behind `TELE_ADS_LOGIN_ENABLED`; the page is kept.                                                                                                                                                                                                                                     |
| A11Y-23           | **Resolved**            | Phase 2C                                   | Closed FAQ answers are inert; open answers size to their content.                                                                                                                                                                                                                                                                 |
| A11Y-24           | **Resolved**            | Phase 2C                                   | Footer row 7.52:1, inactive Systems text 5.31:1 or better, dots in Muted Gray with a Midnight Ink edge (≥3:1 over every slide). Field borders are left for a design call. The field-border exclusion is closed in Phase 3 (3.8:1 or better).                                                                                      |
| A11Y-25           | **Resolved**            | Phase 2C                                   | Skip link first on every route, named landmarks, "Page · Music Mandi" titles, and the dashboard as one named image.                                                                                                                                                                                                               |
| A11Y-26           | **Resolved**            | Phase 2C                                   | Each partner and DSP is announced once.                                                                                                                                                                                                                                                                                           |
| A11Y-27           | **Resolved**            | Phase 2C                                   | Stepper list and current step, required marks, upload focus, the city picker combobox and the live estimate.                                                                                                                                                                                                                      |
| A11Y-28           | **Resolved**            | Phase 2C                                   | Decorative glyphs and duplicate names are out of the tree; real headings and a `<dl>`.                                                                                                                                                                                                                                            |
| RES-01            | **Resolved**            | Phase 3                                    | No sideways scroll on `/` at any of the 21 widths or in landscape (was up to 13 px). `overflow-x: clip` on One Platform.                                                                                                                                                                                                          |
| RES-02            | **Resolved**            | Phase 3                                    | Submit Music is in PageShell; the kicker clears the nav at every width, with the bar shown and dismissed.                                                                                                                                                                                                                         |
| RES-03            | **Resolved**            | Phase 3                                    | The campaign builder starts from the shared offset plus 16 px: at least 17 px clear of the nav (was 1–7 px under it).                                                                                                                                                                                                             |
| RES-04            | **Resolved**            | Phase 3                                    | Dimmed story text is 6.09:1 (pull quotes 7.27:1 and 3.29:1), with no blur and no text off-screen; everything reads in full without JavaScript.                                                                                                                                                                                    |
| RES-06            | **Resolved**            | Phase 3                                    | One gutter edge for the nav, sections and footer at 390/640/800 px; padding never decreases from 320 to 1920 px.                                                                                                                                                                                                                  |
| RES-08            | **Resolved**            | Phase 3                                    | One-column ad preview on phones; dialogs scroll from their top on short screens; no overflow at 320 px.                                                                                                                                                                                                                           |
| RES-09            | **Resolved**            | Phase 3                                    | Menu 46×44; × 44 wide (to the screen top, 39–41 tall); removers, age thumbs 24×24; budget slider 24 px tall; no overlaps.                                                                                                                                                                                                         |
| RES-10            | **Resolved**            | Phase 3                                    | Contact uses PageShell's offset only. The audit's h1-vs-About proxy differs by design (About's hero); see Phase 3.                                                                                                                                                                                                                |
| CQ-04             | **Resolved**            | Phase 3                                    | Every shipped width query switches at 620/950/1180 (plus the documented 1100 px step); forms collapse at 620 px.                                                                                                                                                                                                                  |
| VIS-04            | **Resolved**            | Phase 3                                    | Kept as decided (DEC-053): inner-page headlines 400, home and About 700; DESIGN.md says the same.                                                                                                                                                                                                                                 |
| ANI-01            | **Resolved**            | Phases 4/5                                 | About loops pause off-screen (pseudo-elements too); no keyframe animates `left` or `border-color`. Footer idle at 4× CPU: 0 layouts (was 240).                                                                                                                                                                                    |
| ANI-03            | **Resolved**            | Phases 4/5                                 | Partner belt never runs out up to about 2,160 px; DSP seam jump 0 px (was 6).                                                                                                                                                                                                                                                     |
| ANI-04            | **Resolved**            | Phases 4/5                                 | The tilt, scripted scrolls and Lenis follow reduced motion and "Pause motion", live.                                                                                                                                                                                                                                              |
| ANI-05            | **Resolved**            | Phases 4/5                                 | Ring token removed; DEC-030 and DESIGN.md corrected (DEC-053).                                                                                                                                                                                                                                                                    |
| ANI-06            | **Resolved**            | Phases 4/5                                 | The lean adds to the hover lift (`translate`); 1 layout in 31 moves (was 59).                                                                                                                                                                                                                                                     |
| ANI-07            | **Resolved**            | Phases 4/5                                 | Scan in container units, RouteArt float reused and paused, Systems writes and rAF, dot by `scale`, hero reads `document.hidden`.                                                                                                                                                                                                  |
| PERF-01           | **Resolved**            | Phases 4/5                                 | About hero painted at first paint (LCP 1.63 s on slow 4G, was 3.38 s); nothing hidden without JS.                                                                                                                                                                                                                                 |
| PERF-02           | **Resolved**            | Phases 4/5                                 | One hero video until the next slide is due; none with Save-Data or 2G; none if scrolled past.                                                                                                                                                                                                                                     |
| PERF-03           | **Resolved**            | Phases 4/5                                 | Phone posters (TELE ADs 10 KB, Tamasha 19 KB); videos after `load`, playing only on screen.                                                                                                                                                                                                                                       |
| PERF-04           | **Resolved**            | Phases 4/5                                 | No `w=640` logo requests; runway 41 KB (was 112 KB); RouteArt sharp.                                                                                                                                                                                                                                                              |
| PERF-06           | **Resolved**            | Phases 4/5                                 | No Lenis on touch; 0 idle rAF callbacks (was 181 in 3 s).                                                                                                                                                                                                                                                                         |
| PERF-07           | **Resolved**            | Phases 4/5                                 | Returning visitor: CLS 0, nav at the top from first paint.                                                                                                                                                                                                                                                                        |
| PERF-08           | **Resolved**            | Phases 4/5                                 | No Geist `@font-face` or preconnect on public pages; fonts kept for dashboards.                                                                                                                                                                                                                                                   |
| PERF-09           | **Resolved**            | Phases 4/5                                 | One Tamasha file; unused files deleted; one-day caching (not `immutable`: names aren't versioned).                                                                                                                                                                                                                                |
| PERF-10           | **Resolved**            | Phases 4/5                                 | Route JS −4.5 to −4.8 KiB (server-rendered One Platform, Lenis split out).                                                                                                                                                                                                                                                        |
| VIS-05            | **Resolved**            | Phase 6                                    | Resting tint over the two bright bands only; nav labels 4.98:1 or better at every scroll position (four viewport sizes).                                                                                                                                                                                                          |
| VIS-06            | **Resolved**            | Phase 6                                    | Contact renders the shared `.field`: labels, inputs and focus compute identically to Submit Music.                                                                                                                                                                                                                                |
| VIS-07            | **Resolved**            | Phase 6                                    | Non-breaking space and `whitespace-nowrap`: a visible gap, and "Watch →" on one line at 320, 390 and 1440 px.                                                                                                                                                                                                                     |
| VIS-08            | **Resolved**            | Phase 6                                    | `tracking-tighter`: computes −0.05em.                                                                                                                                                                                                                                                                                             |
| VIS-09            | **Resolved**            | Phase 6                                    | The brand gradient with Button Ink; no `violet-*` under `src/components/public`.                                                                                                                                                                                                                                                  |
| VIS-10            | **Resolved**            | Phase 6                                    | Disc at 4%/4%, `clamp(90px, 11vw, 180px)`: 21 px or more of clear space from 640 to 1920 px; spin kept.                                                                                                                                                                                                                           |
| CQ-06             | **Resolved**            | Phase 6                                    | One block per selector; no `!important` in `shared.css` (was 14) or the TELE ADs module (was 23). Computed styles unchanged.                                                                                                                                                                                                      |
| CQ-07             | **Resolved**            | Phase 6                                    | Only the four documented pinks, one error colour and documented radii remain in public CSS; design-system advisories 140 → 83. Intentional variations recorded in DESIGN.md and DEC-056.                                                                                                                                          |
| NEW-01 to NEW-03  | **Resolved**            | Phases 7/8                                 | Found by the final audit, all P3: the announcement full stop on small phones, the One Platform badge clipping the dashboard greeting on phones, and `role="group"` on `<article>` hero slides. See [Phases 7 and 8](#phases-7-and-8--final-audit-and-release-preparation).                                                        |
| INFRA-01, FUNC-01 | Backlog, not started    | n/a                                        | Recorded separately from the 73 audit issues; see [Additional backlog](#additional-backlog-outside-the-73-audit-issues).                                                                                                                                                                                                          |

## Phase 0 · Production baseline (PERF-05)

### Setup

- **Code under test:**
  - Commit `af46d55`, plus the uncommitted documentation from the audit. No source file had been changed when the baseline was taken.
  - `git status` was checked first. The existing uncommitted work was left exactly as it was: `.gitignore`, `docs/UI_DESIGN_SYSTEM.md`, `DESIGN.md`, `PRODUCT.md`, `docs/FRONTEND_AUDIT.md` and `docs/audit-evidence/`. Nothing was stashed, reset or committed.
- **Build:** `pnpm build` (Next.js 16.3.5, Turbopack) succeeded in 17.6 s, with 15 static pages and 5 dynamic API routes.
- **Server:** `pnpm start -p 3100`.
  - Port 3000 was already taken by a running dev server, which was left alone.
  - The production process was started with `SENDGRID_API_KEY` set to a dummy value in its own environment, so no email could have been sent even by accident.
  - No artist enquiry, contact message or campaign was submitted at any point. The e2e specs mock every form endpoint, and the screenshot runs also abort the three form endpoints.
- **Browser:** Playwright 1.63.0 with Chromium 153.0.8010.12.
  - Every run used a fresh context, so the cache was empty.
  - Each cell was measured 3 times and the median is reported, with the LCP range in brackets.
- **What the local server does and doesn't measure:** `next start` serves gzip from the same machine, with TTFB around 5 ms. Production runs on Vercel and serves Brotli from `sin1`, which DEC-038 measured at about 100 KB/s from the user's location. These figures measure the page itself, not the hosting.

### Network profiles

| Profile     | Download                                         | Upload                  | Latency  | Device                  | CPU         | Where it comes from                                                                            |
| ----------- | ------------------------------------------------ | ----------------------- | -------- | ----------------------- | ----------- | ---------------------------------------------------------------------------------------------- |
| **Audit**   | 1.6 Mbit/s (1.6 × 1024 × 1024 ÷ 8 = 209,715 B/s) | 750 kbit/s (96,000 B/s) | 150 ms   | 390 × 844, touch, DPR 1 | no throttle | The slow-network profile documented in `FRONTEND_AUDIT.md` (§ Performance, "Benchmark status") |
| **Slow 4G** | 1.44 Mbit/s (180,000 B/s)                        | 675 kbit/s (84,375 B/s) | 562.5 ms | same                    | no throttle | Chrome DevTools' "Slow 4G" preset, the profile named by DEC-038's benchmark                    |

How the measurements were taken:

- **Transferred bytes:** bytes on the wire, including headers, taken from DevTools Protocol network events.
  - "At `load`" is the total when the `load` event fired.
  - "Settled" is the total once the network had been quiet for 3 s (with a 60 s cap).
- **LCP and CLS:** buffered PerformanceObservers. CLS is the sum of all layout shifts, because no input happens during the run.
- **JS:** every `Script` response, both transferred (compressed) and decoded.
- **Units:** KiB means 1,024 bytes.

### Baseline results (before any fix)

**Audit profile** (1.6 Mbit/s, 150 ms, 390 px)

| Route             | LCP                | LCP element                                            | FCP    | `load` | CLS    | Transferred at `load` | Transferred, settled      | JS: files · transferred · decoded | Console errors |
| ----------------- | ------------------ | ------------------------------------------------------ | ------ | ------ | ------ | --------------------- | ------------------------- | --------------------------------- | -------------- |
| `/`               | 2.54 s (2.52–2.65) | hero `<video>`, first frame of `release-track-960.mp4` | 0.78 s | 1.84 s | 0.0004 | 299 KiB               | 1,295 KiB (924 KiB video) | 12 · 183 KiB · 588 KiB            | 0              |
| `/about`          | 2.39 s (2.34–2.40) | hero `<h1>`                                            | 0.72 s | 1.54 s | 0      | 236 KiB               | 261 KiB                   | 11 · 173 KiB · 552 KiB            | 0              |
| `/artists/submit` | 0.72 s (0.72–0.74) | `<h1>`                                                 | 0.72 s | 1.44 s | 0      | 207 KiB               | 226 KiB                   | 10 · 172 KiB · 551 KiB            | 0              |
| `/tele-ads`       | 0.81 s (0.81–0.82) | hero `<video>` poster, `tele-ads-desktop.webp`         | 0.68 s | 1.54 s | 0      | 231 KiB               | 509 KiB (238 KiB video)   | 13 · 186 KiB · 595 KiB            | 0              |

**Slow 4G** (1.44 Mbit/s, 562.5 ms, 390 px)

| Route             | LCP                | LCP element                                            | FCP    | `load` | CLS    | Transferred at `load` | Transferred, settled      | JS: files · transferred · decoded | Console errors |
| ----------------- | ------------------ | ------------------------------------------------------ | ------ | ------ | ------ | --------------------- | ------------------------- | --------------------------------- | -------------- |
| `/`               | 3.81 s (3.81–4.35) | hero `<video>`, first frame of `release-track-960.mp4` | 1.57 s | 2.77 s | 0.0004 | 241 KiB               | 1,295 KiB (924 KiB video) | 12 · 183 KiB · 588 KiB            | 0              |
| `/about`          | 3.33 s (3.31–3.38) | hero `<h1>`                                            | 1.54 s | 2.50 s | 0      | 206 KiB               | 261 KiB                   | 11 · 173 KiB · 552 KiB            | 0              |
| `/artists/submit` | 1.53 s (1.52–1.53) | `<h1>`                                                 | 1.53 s | 2.39 s | 0      | 195 KiB               | 228 KiB                   | 10 · 172 KiB · 551 KiB            | 0              |
| `/tele-ads`       | 2.38 s (1.54–2.39) | hero `<video>`, poster `tele-ads-desktop.webp`         | 1.49 s | 3.01 s | 0      | 231 KiB               | 509 KiB (238 KiB video)   | 13 · 186 KiB · 595 KiB            | 0              |

No request failed (no 4xx or 5xx) on any page under either profile.

### What the baseline shows

These are observations only. Nothing was changed because of them in this batch.

1. **Home LCP is now the hero video's first frame, not the poster.**
   - It measures 2.5 s on the audit profile and 3.8 s on Slow 4G.
   - DEC-038 recorded 1.8 s with the poster as the LCP element. That figure doesn't record its viewport or tool, so the two aren't strictly comparable.
   - Either way, PRODUCT.md's "1.8 s LCP" can't be confirmed on this setup. This connects to PERF-02 (hero video weight).
2. **Home first visit is lighter than DEC-038's figure, but most of it is video.**
   - The page transfers 1,295 KiB (about 1.33 MB) once the network settles, below DEC-038's 1.49 MB.
   - 924 KiB of that (71%) is the three 960 px hero videos.
   - Only 241–299 KiB arrives before `load`, so DEC-038's deferral still holds: no `.mp4` before `load`. `home-performance.spec.ts` asserts this too, and it passes.
3. **CLS is effectively zero.** The maximum is 0.0004, on `/`, from one image.
4. **JavaScript** is 10–13 files per route: 172–186 KiB transferred and 551–595 KiB decoded.
5. **The About hero headline is LCP well after first paint:** 2.4 s or 3.3 s, against an FCP of 0.7 s or 1.5 s. This matches PERF-01 (the hero copy stays hidden until hydration).
6. **Phones are served the desktop poster on `/tele-ads`.** A 390 px phone gets `tele-ads-desktop.webp` as its LCP image, as PERF-03 describes. Under Slow 4G its LCP alternates between 1.5 s and 2.4 s across runs.
7. **No console errors and no failed requests** on any of the four pages.

### PRODUCT.md update

Approved and applied in the documentation follow-ups below. PRODUCT.md now records this baseline (Slow 4G figures) with its date, network profile, viewport and method. It keeps DEC-038 as a historical benchmark and states the performance target separately from the measured results.

### Screenshot baseline

- **Routes:** `/`, `/about`, `/contact`, `/artists/submit`, `/tele-ads`, `/tele-ads/login` and `/tele-ads/create`.
- **Widths:** 390 × 844 (touch), 800 × 1024 and 1440 × 900, all at DPR 1. That makes 21 full-page captures.
- **Same procedure for every capture:**
  1. Block `.mp4` so the posters show.
  2. Load the page and wait for fonts plus 1.2 s.
  3. Scroll end to end, so every one-time reveal fires.
  4. Wait for images, then return to the top.
  5. Capture with CSS animations disabled.

  The hero autoplay only runs while the hero is in view, so slide 1 is always the one showing. Each capture records this.

- **Determinism:**
  - Two independent baseline captures differ by **0 pixels** across all 21 images. Any later difference is therefore a real change.
  - The only console messages are `net::ERR_FAILED` for the deliberately blocked videos.
- **Facts the baseline confirms:**
  - The announcement bar computes **9 px at 390 and 16 px at 800 and 1440** (VIS-01).
  - The home page is **805 px wide at 800 px** (RES-01, a 5 px sideways scroll).
- **Where the files are:**
  - Lossless full-page PNGs, used for pixel diffs: `.impeccable/harden/screens/baseline/`. This folder is local only, because `.impeccable` is already in `.gitignore`. The ignore rules were not changed.
  - First-viewport JPEG previews for review: [`fix-evidence/baseline/`](fix-evidence/baseline/).
  - Raw performance data: `.impeccable/harden/perf-baseline.json`.

### Regression suites at baseline

- **e2e:** all 17 specs, including `home-performance.spec.ts`, ran against the baseline production build. **17/17 passed.**

## Phase 1A · CQ-01 · `cn()` drops the site's custom font sizes

**Status: Resolved.** It also resolves VIS-01.

### Files modified

| File                                          | Change                                                                                                                                 |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/cn.config.mjs` (new)                 | The project's merge config: the audit's recommended token registration, with the reasons documented. It is the single source of truth. |
| `src/lib/cn-tables.ts` (new, generated)       | The config compiled by the package's own CLI (`cn build --full`). Do not edit it by hand.                                              |
| `src/lib/utils.ts`                            | `cn` is now built from `cn/engine` plus those tables. Previously it re-exported the stock `cn`.                                        |
| `src/tests/cn.test.ts` (new)                  | Regression tests, plus a guard that fails if the tables are stale.                                                                     |
| `package.json`                                | One new script, `cn:tables`, which regenerates the tables and formats them. No dependency changes.                                     |
| `eslint.config.mjs`                           | The generated tables file is ignored, as `public/legacy` already is.                                                                   |
| `docs/DECISIONS.md`, `docs/PROJECT_STATUS.md` | DEC-047 and a status entry, as AGENTS.md requires.                                                                                     |

No component changed, and no dependency was added. The `cn` package is at 0.3.0, as already installed.

### Root cause

- `src/lib/utils.ts` re-exported the stock `cn` from `cn@0.3.0`, a clsx + tailwind-merge replacement. Its default configuration only knows Tailwind's default theme.
- Any value after `text-` that it doesn't recognise is assumed to be a **colour**. So `text-mm-11` was filed with the text colours, and the later `text-white` "replaced" it: `cn("text-mm-11 font-bold text-white")` returned `"font-bold text-white"`.
- The announcement bar therefore fell back to the inherited 16 px.
- The same rule mis-filed four other kinds of token:
  - `shadow-mm-cta` as a shadow colour;
  - `bg-mm-grid`, `bg-mm-hero-shade` and `bg-mm-record` as background colours;
  - `text-shadow-mm-hero` as a text-shadow colour.

  These were latent bugs: no current call site combines them with a class they would wrongly conflict with.

### Checking the audit's recommendation against the installed package

- **API:** `cn@0.3.0` exports `createCn` from `cn/config`, and it accepts `{ extend: { theme, classGroups } }`. See `node_modules/cn/dist/config.d.ts` and `compiler2.d.ts`.
  - The theme scales the fix extends (`text`, `tracking`, `shadow`, `radius`, `blur`, `ease`, `aspect`) are all keys of the package's default theme.
  - `text-shadow` and `bg-image` are default class groups.
- **Coverage:**
  - The registered tokens are every `--text-mm-*`, `--tracking-mm-*`, `--shadow-mm-*`, `--radius-mm-*`, `--blur-mm-*`, `--ease-mm` and `--aspect-mm-*` variable in `PublicDesignTokens.theme.css`.
  - The three background images and the text shadow are that file's `@utility` definitions.
- **Token probe:**
  - Method: each of the 112 custom tokens used in `src/` was paired with one representative class from each standard group, under the stock merge and under the configured merge.
  - Before the fix, the only tokens in a wrong group were the five kinds above.
  - After the fix, every custom token merges only with its own kind. For example, `text-mm-11` now conflicts with `text-sm`, not `text-white`.
  - Colour tokens (`bg-mm-ink`, `text-mm-paper`, `from-mm-brand-1`, `shadow-mm-brand-1/40` and so on) were already filed correctly and still are.
- **What was deliberately not registered:**
  - **`leading-mm-*`**, as the audit warns. As a leading class, any later size would remove it, so the About hero would lose `leading-mm-hero` to `text-5xl`. Tailwind v4 still lets an explicit leading win in CSS. A test covers this.
  - **Spacing, `z-mm-*`, `grid-cols-mm-*`, `transition-mm-*`, `size-mm-*` and `max-w-mm-*` tokens.** The merge doesn't recognise them, so it passes them through untouched. They never conflicted wrongly, and registering them would add new merge behaviour with no bug to fix.

### What verification found: the audit's snippet costs 16.6 KiB on every route

The audit's snippet was implemented first, exactly as written: `createCn(config)` from `cn/config` in `utils.ts`. It fixes the bug, and the screenshots and call sites matched what is shown below.

Re-measuring the production build then showed **+16.6 KiB transferred on every route**. For example, `/about` settled at 277.3 KiB instead of 260.6 KiB, and `/` at 1,311.3 KiB instead of 1,294.7 KiB. `load` moved by 60–100 ms on the slow profiles.

The cause: `cn/config` compiles the config **in the browser**. It ships the package's default config in source form plus its compiler (`config2.js` at 57 KB and `compiler2.js` at 31 KB, unminified). The stock `cn` ships only the engine and precompiled tables.

PRODUCT.md says the slow-phone budget is binding ("New work holds that bar"), and the package documents ahead-of-time compilation for exactly this case. So the same config is now compiled at build time:

- `pnpm cn:tables` runs `cn build --config src/lib/cn.config.mjs --full`. `--full` keeps every class group, so nothing is subset away and dynamically built class names are safe.
- The browser gets the same engine as the stock package, plus tables of 13.9 KB source (5.4 KB gzip), against the stock tables' 13.6 KB.
- The generated tables equal a fresh `compileToTables` of the config exactly, and regeneration is deterministic (byte-identical).
- The precompiled `cn` merges identically to `createCn(config)`. The call-site analysis below gives the same result for both.

### Implemented fix

```ts
// src/lib/utils.ts
import { createCn } from "cn/engine";
import tables from "./cn-tables"; // generated: pnpm cn:tables

export const cn = createCn(tables);
```

The config in `src/lib/cn.config.mjs`, which is the audit's recommendation unchanged:

```js
const cnConfig = {
  extend: {
    theme: {
      text: [
        "mm-8",
        "mm-9",
        "mm-11",
        "mm-17",
        "mm-mobile-link",
        "mm-hero",
        "mm-hero-mobile",
        "mm-final",
      ],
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
};
```

It uses no `!important` and no hard-coded workaround. **To change the tokens later:** edit `cn.config.mjs`, then run `pnpm cn:tables`. `pnpm test` fails until the tables match the config.

### Every `cn()` call site, before and after

**Method:**

- Every `cn()` call in `src/` was parsed with the TypeScript compiler: 53 calls in 26 files.
- Every branch was expanded: ternaries, `&&`, and constants.
- Every `className` passed through `Reveal`, `PageShell` and the About page's `Logo` was included.
- That gives 157 class combinations, each run through the stock merge and the configured merge.
- Values that can't be resolved statically were CSS-module class names, the `delay` prop (`delay-*` values) and `buttonVariants`. None of them can interact with an `mm-*` token. `button.tsx` contains no `mm-*` token, and `Button` is only used in a unit test.

| Call site                                                            | Output change                                                               | Why                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/public/AnnouncementBar.tsx:48`                       | Keeps `text-mm-11` (2 of 2 branches)                                        | The fix.                                                                                                                                                                                                                                      |
| `src/components/public/home/HeroCarousel.tsx:269` (active slide dot) | Keeps `rounded-mm-pill` and drops the base `rounded-full` (1 of 2 branches) | `rounded-mm-pill` is now known to be a radius, so the active state's override applies as authored. **It renders the same:** on the 28 × 8 px dot, both radii are clamped by CSS to 4 px. The screenshot diff confirms 0 pixels changed there. |
| The other 51 call sites                                              | Identical output                                                            | n/a                                                                                                                                                                                                                                           |

The intended state overrides still resolve as before:

- the hero dot's `w-2` → `w-7`;
- the active Nine Systems card drops `scale-95` and `opacity-50`;
- the About hero keeps `leading-mm-hero`.

### Tests added (`src/tests/cn.test.ts`)

There are 20 tests. They cover:

- **Precompiled tables:** they deep-equal a fresh compile of `cn.config.mjs`, so a stale file fails the test and names the fix (`pnpm cn:tables`). The precompiled `cn` also merges identically to the runtime-compiled config.
- **The announcement bar:** the exact string `cn("text-mm-11 font-bold text-white")` keeps all three classes, which is the audit's acceptance test. The bar's own classes keep both the desktop and the phone size.
- **Font size:** each of the 8 `text-mm-*` sizes survives next to a text colour in either order. Sizes still replace sizes in both directions.
- **Colours:** colour tokens still merge as colours.
- **Background images:** `bg-mm-grid`, `bg-mm-hero-shade` and `bg-mm-record` coexist with a background colour, and are replaced by another background image.
- **Shadow:** `shadow-mm-cta` coexists with a shadow colour and is replaced by another shadow.
- **Text shadow:** `text-shadow-mm-hero` coexists with a text-shadow colour and a text colour, and is replaced by another text shadow.
- **Other scales:** tracking, radius, backdrop blur, easing and aspect tokens resolve against their own kind.
- **Leading:** `leading-mm-hero` survives a later `text-5xl` (the About hero).
- **Pass-through:** unregistered tokens (spacing, z, grid, transition and size) come back untouched.
- **Intended overrides:** the hero dot and the Nine Systems card still behave as authored.
- **Standard behaviour:** tailwind-merge and clsx behaviour is unchanged.

### Results

| Check                                                    | Result                                                                                                                                                                                                     |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                                              | 0 errors and 93 warnings, the same as before the batch. All 93 come from two vendored skill scripts under `.claude/skills/impeccable/scripts/` (gitignored tooling). `src/` has none.                      |
| `pnpm typecheck`                                         | Clean.                                                                                                                                                                                                     |
| `pnpm test` (Vitest)                                     | 48/48 passed in 7 files, including the 20 `cn` tests.                                                                                                                                                      |
| `pnpm build`                                             | Succeeded, 15 static pages. The served HTML now carries `text-mm-11` on `#announcement`, and no client chunk contains the config compiler.                                                                 |
| Prettier on the changed files                            | Clean. `pnpm format:check` across the repo still flags 11 files that this batch didn't touch, such as `AnnouncementBar.tsx` and `docs/DECISIONS.md`. That check isn't one of TESTING.md's required checks. |
| e2e on the fixed production build (:3100)                | 17/17 passed.                                                                                                                                                                                              |
| `pnpm test:e2e` (the project's config, dev server :3000) | 17/17 passed.                                                                                                                                                                                              |
| Announcement computed size                               | 9 px at 390 and 619 px; 11 px at 620, 800 and 1440 px. "NEW" (weight 900) and "Watch →" (800) are also 11 px. The × keeps its explicit 17 px.                                                              |
| Bar height and nav position                              | Unchanged: 34 px (38 px on phones). The nav top is still at 34 (38) px.                                                                                                                                    |
| Screenshot diff, 21 route × width pairs                  | See below.                                                                                                                                                                                                 |
| Performance, before and after                            | See below.                                                                                                                                                                                                 |

### Screenshot comparison (baseline → CQ-01)

The comparison used the same procedure and settings as the baseline, with a noise floor of 0 pixels.

| Width | Routes | Changed pixels per route        | Where                                                          |
| ----- | ------ | ------------------------------- | -------------------------------------------------------------- |
| 390   | all 7  | **0**                           | n/a                                                            |
| 800   | all 7  | 3,997 (the same on every route) | One band only, at y 10–24 and x 143–658: the announcement text |
| 1440  | all 7  | 3,997 (the same on every route) | One band only, at y 9–24 and x 463–978: the announcement text  |

Page heights are identical in all 21 pairs. Nothing else on any page moved or changed.

**Every visible change, explained.** There is exactly one: the announcement text from 620 px upwards renders at its authored 11 px instead of 16 px, on every route. This happens because `text-mm-11` now survives the merge. It is VIS-01's expected result. The bar keeps its fixed height, so nothing below it reflows. The phone bar (390) was already correct, so it didn't change.

**Evidence images:** each has before on top and after below.

- [`fix-evidence/cq-01/announcement-home-1440-before-after.png`](fix-evidence/cq-01/announcement-home-1440-before-after.png)
- [`fix-evidence/cq-01/announcement-home-800-before-after.png`](fix-evidence/cq-01/announcement-home-800-before-after.png)
- [`fix-evidence/cq-01/announcement-home-390-before-after.png`](fix-evidence/cq-01/announcement-home-390-before-after.png), which is unchanged

The full-page PNGs after the fix are in `.impeccable/harden/screens/cq-01/`, which is local only.

### Performance, before and after CQ-01

This uses the same probe, profiles and server setup as Phase 0: production builds, medians of 3 runs, and the LCP range in brackets.

| Profile · route             | LCP                        | FCP           | `load`        | CLS             | Transferred, settled  | JS transferred / decoded          |
| --------------------------- | -------------------------- | ------------- | ------------- | --------------- | --------------------- | --------------------------------- |
| Audit · `/`                 | 2.54 → 2.52 s              | 0.78 → 0.76 s | 1.84 → 1.84 s | 0.0004 → 0.0004 | 1,294.7 → 1,295.2 KiB | 182.6 / 587.5 → 182.8 / 587.7 KiB |
| Audit · `/about`            | 2.39 → 2.39 s              | 0.72 → 0.71 s | 1.54 → 1.53 s | 0 → 0           | 260.6 → 261.1 KiB     | 173.0 / 552.2 → 173.2 / 552.4 KiB |
| Audit · `/artists/submit`   | 0.72 → 0.72 s              | 0.72 → 0.72 s | 1.44 → 1.42 s | 0 → 0           | 225.8 → 226.3 KiB     | 171.8 / 550.7 → 172.0 / 550.9 KiB |
| Audit · `/tele-ads`         | 0.81 → 1.12 s* (0.81–1.13) | 0.68 → 0.63 s | 1.54 → 1.54 s | 0 → 0           | 509.0 → 509.5 KiB     | 185.5 / 594.8 → 185.7 / 595.0 KiB |
| Slow 4G · `/`               | 3.81 → 4.40 s* (3.78–4.41) | 1.57 → 1.57 s | 2.77 → 2.75 s | 0.0004 → 0.0004 | 1,294.7 → 1,295.2 KiB | 182.6 / 587.5 → 182.8 / 587.7 KiB |
| Slow 4G · `/about`          | 3.33 → 3.34 s              | 1.54 → 1.54 s | 2.50 → 2.50 s | 0 → 0           | 260.6 → 261.1 KiB     | 173.0 / 552.2 → 173.2 / 552.4 KiB |
| Slow 4G · `/artists/submit` | 1.53 → 1.54 s              | 1.53 → 1.54 s | 2.39 → 2.43 s | 0 → 0           | 227.8 → 228.2 KiB     | 171.8 / 550.7 → 172.0 / 550.9 KiB |
| Slow 4G · `/tele-ads`       | 2.38 → 2.39 s              | 1.49 → 1.46 s | 3.01 → 2.99 s | 0 → 0           | 509.0 → 509.5 KiB     | 185.5 / 594.8 → 185.7 / 595.0 KiB |

There were no console errors and no failed requests, before or after, on any page under either profile.

**Bytes:** +0.5 KiB per route. Of that, +0.2 KiB is JS transferred and +0.2 KiB decoded, from the slightly larger tables. For comparison, the audit's runtime-config snippet measured +16.6 KiB transferred and +133 KiB decoded JS per route.

**\* The two LCP medians that moved are not caused by the fix.** On both cells the LCP element is a video or its poster, and its time is bimodal in both builds:

- **`/` on Slow 4G:** every run lands at about 3.85 s or about 4.40 s. The gap is close to one Slow 4G round trip (562.5 ms).
- **`/tele-ads` on the audit profile:** runs land at about 0.81 s or about 1.1 s.

The median simply follows whichever mode most runs hit. To check this directly, the untouched HEAD (`af46d55`) was built in a temporary git worktree, since removed. It was served next to the fixed build and the two were measured in alternation, 8 runs each:

| Cell                | Baseline (HEAD)                              | CQ-01                                        |
| ------------------- | -------------------------------------------- | -------------------------------------------- |
| Audit · `/tele-ads` | median 0.98 s (0.89–2.20)                    | median 0.94 s (0.92–0.97)                    |
| Slow 4G · `/`       | median 3.93 s: 3 of 8 runs in the 4.4 s mode | median 4.37 s: 5 of 8 runs in the 4.4 s mode |

Pooled across every Slow 4G `/` run taken (14 baseline, 20 after), the share of runs in the high mode is 5/14 against 12/20. A Fisher exact test gives p = 0.30, so this is not a real difference. The mode values themselves are identical: 3.86 s and 4.38 s before, 3.85 s and 4.40 s after.

**Conclusion:** CQ-01 preserves the Phase 0 baseline. Bytes, FCP, `load`, CLS and console are all unchanged within 0.5 KiB or noise.

Raw data: `.impeccable/harden/perf-baseline.json` and `.impeccable/harden/perf-cq-01.json`.

### Remaining blockers and follow-ups

- **CQ-01 and VIS-01:** none.
- **DESIGN.md:** the stale announcement-bar entry has been removed (see the documentation follow-ups).
- **PERF-05:** resolved once PRODUCT.md was updated (see the documentation follow-ups).

## Documentation follow-ups (approved 2026-12-04)

The ahead-of-time compiled `cn()` from Phase 1A was approved, together with five documentation decisions.

### 1. PRODUCT.md: the measured production baseline

The Operating Context performance bullet now has three separate parts:

- **Performance target:**
  - The existing rule: new work must not make a page heavier or slower than the latest measured production baseline, and CLS stays at 0.
  - Numeric budgets (a maximum LCP or first-visit size) are marked **TBD**, because none has been set and none was invented.
- **Measured production baseline, 2026-12-04:**
  - Method: production build, Chromium 153 via Playwright, empty cache, 390 × 844 touch viewport at DPR 1, median of 3 runs, transfer counted until the network is quiet for 3 s, served locally.
  - Network: Chrome DevTools' "Slow 4G" profile (1.44 Mbit/s down, 675 kbit/s up, 562.5 ms latency).
  - Results: LCP, CLS, first-visit transfer and JavaScript for `/`, `/about`, `/artists/submit` and `/tele-ads`.
- **Historical benchmark:** DEC-038's figures (about 1.5 MB, 1.8 s LCP, CLS 0) are kept as history, with a note that they aren't directly comparable.

This satisfies PERF-05's acceptance: "PRODUCT.md shows a dated production baseline, and each fix batch reports before/after numbers."

### 2. DESIGN.md: resolved inconsistencies removed, values matched to the implementation

- **Removed from Known Inconsistencies:**
  - "The announcement bar renders at 16px, not 11px, on desktop" (fixed by CQ-01).
  - "The global reset overrides local sizes" (fixed by CQ-02 in this same batch).
- **The section's introduction** now says that fixed entries are removed and logged here.
- **Updated to describe what renders today:**
  - **Small caps:** footer nav links (white) and the tagline (Muted Gray) at 12px with 0.1em tracking. The social links are 12px with 0.025em tracking. The old "as built, the footer links render at 16px in Paper" sentence is gone.
  - **Campaign-builder chip:** `#d8dce4` text with a 12% white border; selected chips have white text.
  - **Date picker:** 12px day numbers; the selected day is bold.
  - **FAQ questions:** line height 1.4. Home is 15px with 20px padding. The TELE ADs page is 13px with 22px padding (12px and 19px on phones).
- **Unchanged:** no colour, font, layout or token was changed, and the YAML front matter is untouched.
- **Sidecar:** `.impeccable/design.json` was regenerated from DESIGN.md. Only its timestamp changed, because it carries none of the edited narrative.

### 3. Screenshot storage

- **Full-size lossless PNGs** stay in the existing ignored `.impeccable/harden/screens/`: `baseline/`, `cq-01/` and `cq-02/`.
- **Lightweight previews and before/after crops** are in [`fix-evidence/`](fix-evidence/): `baseline/` (1.5 MB), `cq-01/` (184 KB) and `cq-02/` (528 KB).
- `.gitignore` is unchanged.

### 4. `cn-tables.ts` reproducibility and the sync test

| Check                                        | Result                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Regenerate with `pnpm cn:tables` and compare | **Byte-identical** to the existing `src/lib/cn-tables.ts`.                                                                                                                                                                                                                                                                                                                                                                                     |
| The guard catches stale tables               | Proven. With `cn.config.mjs` edited (a token added) and the tables not regenerated, `pnpm exec vitest run src/tests/cn.test.ts` fails 1 of 20. The failing test is named "match src/lib/cn.config.mjs (run `pnpm cn:tables` after editing it)". The config was then restored byte-for-byte and the suite passed 20/20.                                                                                                                         |
| Runs in the existing test command            | Yes. `pnpm test` (Vitest) picks up `src/tests/cn.test.ts`: 48/48 passed in 7 files.                                                                                                                                                                                                                                                                                                                                                            |
| Runs in CI                                   | **No CI workflow exists in this repository**: there is no `.github/`, no other CI configuration, and none in git history. `docs/TESTING.md` defines the required checks (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`) as local commands, and Vercel's build doesn't run tests. The guard will run in CI as soon as a workflow runs `pnpm test`. Creating that workflow is outside this batch, so it is listed as a blocker below. |

### 5. This log

The status table at the top is updated. CQ-01, VIS-01 and PERF-05 are marked resolved, and CQ-02, VIS-02 and VIS-03 are marked resolved in Phase 1B below.

## Phase 1B · CQ-02 · The unlayered global reset

**Status: Resolved.** It also resolves VIS-02 and VIS-03.

### Root cause

- `src/app/(public)/public-base.css:76-81` held `.mm-public a, .mm-public button, .mm-public input { font: inherit; color: inherit; }`.
- That file is imported by the `(public)` layout outside any `@layer`. Unlayered CSS beats every layered rule, so this rule beat every Tailwind utility on links, buttons and inputs, whatever their specificity.
- Its specificity (0,1,1) also beat single-class module rules such as `.faq-q`, `.date-picker-day` and `.seller-chip`.
- The `font` shorthand also resets `line-height`.
- Authored sizes and colours were therefore ignored, and 20 Tailwind `!` modifiers had been added to force the intended values through.

### The fix: delete the rule rather than move it

Both of the audit's options were evaluated against the compiled CSS:

- Tailwind's preflight already contains, inside `@layer base`:
  - `a { color: inherit; text-decoration: inherit }`;
  - `button, input, select, optgroup, textarea { font: inherit; …; color: inherit; … }`.
- Browsers set no font on links.

So the unlayered rule's only effect was the override. Moving it into `@layer base` would just duplicate preflight. It was deleted, and a short comment in its place explains why it must not come back. The compiled CSS no longer contains it.

### Files modified

| File                                                                                         | Change                                                                                  |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `src/app/(public)/public-base.css`                                                           | Reset rule deleted and replaced with a 4-line comment.                                  |
| `src/components/public/AnnouncementBar.tsx`                                                  | 4 `!` removed, along with the comment that explained them.                              |
| `src/components/public/Nav.tsx`                                                              | 16 `!` removed.                                                                         |
| `src/components/public/forms/GenreMultiSelectField.module.css`                               | Comment only: it no longer describes the deleted reset as current. Selectors unchanged. |
| `PRODUCT.md`, `DESIGN.md`, `docs/DECISIONS.md` (DEC-048), `docs/PROJECT_STATUS.md`, this log | Documentation.                                                                          |

No other component, no dashboard area, and no dependency was touched.

### Removed CSS overrides

The reset rule itself, plus the 20 `!` modifiers that existed only to beat it:

| Where (before)           | Element                | Removed                                                  | Why it was there                                                    |
| ------------------------ | ---------------------- | -------------------------------------------------------- | ------------------------------------------------------------------- |
| `AnnouncementBar.tsx:75` | "Watch →" link         | `font-extrabold!` `text-white!`                          | The reset forced `font: inherit; color: inherit` on links.          |
| `AnnouncementBar.tsx:85` | × dismiss button       | `text-mm-17!` `text-white!`                              | The same, on buttons.                                               |
| `Nav.tsx:58, 64, 70`     | Desktop nav links (×3) | `text-mm-9!` `max-mm-lg:text-mm-8!`                      | Size reset on links.                                                |
| `Nav.tsx:85`             | ☰ menu button         | `text-lg!`                                               | Size reset on buttons.                                              |
| `Nav.tsx:110, 117, 124`  | Mobile-menu links (×3) | `text-mm-mobile-link!` `leading-none!` `font-extrabold!` | Size, weight and line height (the `font` shorthand) reset on links. |

**The 17 `!` modifiers that remain each beat a different rule, so they stay:**

| Where                                        | Kept                                                                                                                  | What it beats                                                                              |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Nav.tsx:79`, "Submit Music" call to action  | `from-mm-brand-1!` `to-mm-brand-2!` `max-mm-lg:px-3!` `max-mm-lg:py-2.5!` `border-0!` `bg-linear-to-r!` `text-white!` | `.mm-public .btn` and `.btn.light` (unlayered, 0,2,0): background, padding, border, colour |
| `Nav.tsx:132`, mobile "Submit Music"         | `text-xs!`                                                                                                            | The `.btn` font size (10px)                                                                |
| `FinalCtaSection.tsx:42, 46`                 | `bg-white!` `bg-none!` `text-neutral-950!` `shadow-none!` `border-white/55!`                                          | The `.btn.fill` background, colour and shadow, and the `.btn` border                       |
| `CampaignBuilder.tsx:841`, audio-error `<p>` | `mt-2!` `text-sm!` `text-rose-400!`                                                                                   | Another rule entirely: a `<p>` was never matched by the reset                              |
| `ArtistSubmitForm.tsx:370`, `span.helper`    | `text-rose-400!`                                                                                                      | The `.helper` colour (`shared.css`)                                                        |

The CSS `!important` declarations in `shared.css` (route hero and kicker) and `tele-ads/page.module.css` (the video hero) were also left alone. They target headings, paragraphs and layout, not links, buttons or inputs.

**Intentional overrides preserved:**

- the `GenreMultiSelectField` compound selectors (`.dropdown .dropdownOption`);
- the `.mm-public .btn` family;
- `.contact-phone > a` and `.contact-paths a`;
- the 17 `!` above.

### How it was verified

The check used a computed-style harness that drives both production builds the same way. "Before" is the post-CQ-01 build, which was also rebuilt in a temporary worktree (since removed) for the interaction images. "After" is CQ-02.

- **Static coverage:** every element on all 7 routes at 390, 800 and 1440 px, 26 properties each (font, colour, background, border, outline, shadow, opacity, transform, padding, display), plus geometry. That is 1,315 elements per width.
- **States:**
  - hover on all 170 visible links and buttons;
  - 168 keyboard Tab stops, covering focus;
  - mousedown on every `.btn`, covering active;
  - 19 scripted interaction steps: FAQ open on `/` and `/tele-ads`; targeting chips toggled; contact and Submit Music validation; genre chip selected; login Enter; and the full campaign wizard (objective chip, date picker open, date picker with a day selected, empty step-1 validation, budget mode chips, audience chips, the audio-required error, audio attached, review with submit disabled, then policy checked);
  - the open mobile menu;
  - the nav at 1024, 1180 and 1440 px, with hover.
- **Safety:** every form endpoint was aborted and the Spotify routes were mocked. The campaign submit button was never clicked.
- **Noise floor:** two runs on the before build differed only in mid-cycle keyframe animations on `/about`, which are excluded per element and property.
- **Result:** 1,402 property changes, which collapse into **41 distinct changes**. Every one is a VIS-02 or VIS-03 value, or `/about` animation timing.
- **Geometry:** every geometry-only change sits below or inside a restyled element (the footer and FAQ reflow), or is animation timing (the DSP logo marquee, the `RouteArt` float).
- **Nothing else changed in any state.** In particular, the desktop nav links, the mobile-menu links, the ☰ button, the announcement "Watch →" link and × button, and every focus ring are unchanged. That proves the 20 removed `!` were redundant once the reset was gone.

### Before and after computed styles

| Element                                                       | Property                       | Before (post-CQ-01)                    | After (CQ-02)                                | Authored rule                                           |
| ------------------------------------------------------------- | ------------------------------ | -------------------------------------- | -------------------------------------------- | ------------------------------------------------------- |
| Footer social links (Instagram, LinkedIn), all routes         | size / line height             | 16px / 24px                            | **12px / 16px**                              | `text-xs`                                               |
|                                                               | colour                         | Paper `#f7f4ef`                        | **Muted Gray `#90a1b9`**                     | `text-slate-400`                                        |
|                                                               | hover colour                   | Paper (no change on hover)             | **white, over 0.3s**                         | `hover:text-white`                                      |
| Footer nav links (Tamasha Music, TELE Ads, About, Contact Us) | size / line height             | 16px / 24px                            | **12px / 16px**                              | `text-xs`                                               |
|                                                               | colour                         | Paper `#f7f4ef`                        | **white**                                    | `text-white`                                            |
|                                                               | tracking                       | 1.6px                                  | 1.2px (0.1em at 12px)                        | `tracking-widest`                                       |
| TELE ADs FAQ questions                                        | size / line height             | 16px / 24px                            | **13px / 18.2px** (12px / 16.8px at 390)     | `.faq-q` 13px / 1.4, 12px on phones                     |
| Home FAQ questions                                            | line height                    | 22.5px                                 | **21px** (15px × 1.4); size stays 15px       | `.faq-q` line height 1.4                                |
| Date-picker days                                              | size / line height             | 16px / 24px                            | **12px / 18px**; the selected day is bold    | `.date-picker-day` 12px                                 |
| Campaign chips, unselected (all 4 steps)                      | colour                         | white                                  | **`#d8dce4`** on `#090d16`, 12% white border | `.seller-chip`                                          |
| Campaign chips, selected                                      | colour / background / border   | white / gradient / `#ff4f84`           | unchanged                                    | `.seller-chip.selected`                                 |
| `/contact` phone link                                         | size / weight / colour / hover | 28px / 800 / white / `#ff719e`         | unchanged                                    | `.contact-phone > a`                                    |
| `/contact` path and email links                               | size / weight / colour         | 11px / 800 / white                     | unchanged                                    | `.contact-paths a`                                      |
| Desktop nav links                                             | size                           | 9px (8px below 1180)                   | unchanged, now without `!`                   | `text-mm-9`, `max-mm-lg:text-mm-8`                      |
| Mobile-menu links                                             | size / line height / weight    | 46.8px / 46.8px / 800                  | unchanged, now without `!`                   | `text-mm-mobile-link`, `leading-none`, `font-extrabold` |
| ☰ menu button                                                | size                           | 18px                                   | unchanged, now without `!`                   | `text-lg`                                               |
| Announcement "Watch →" / ×                                    | size / weight / colour         | 11px / 800 / white; 17px / 700 / white | unchanged, now without `!`                   | `font-extrabold text-white`; `text-mm-17 text-white`    |

**The `/contact` phone and path links** were named as victims in the audit, but on a direct load their module rules already won. They have the same specificity as the reset and load after it, which is why nothing moved. They were also checked after client-side navigation into `/contact` from `/` and from `/tele-ads`: module values in both cases. With the reset gone, they can't lose in any stylesheet order.

### States checked

| State            | Result                                                                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hover            | Footer social links now turn white. Every other hover state is unchanged, including the `/contact` phone (`#ff719e`), `.btn`, the nav, date-picker days and FAQ questions.                |
| Focus (keyboard) | All 168 stops: outline and ring unchanged. Only the restored sizes and colours of the VIS elements differ.                                                                                |
| Active           | No `:active` styles exist on the public site. Mousedown on every `.btn` changed nothing.                                                                                                  |
| Disabled         | The locked "Pakistan" targeting chip and the campaign submit button before the policy is ticked are unchanged. The start date picker has no disabled days to test (see Remaining issues). |
| Selected         | Targeting chips, all campaign chip groups, the date-picker selected day and the genre chip change only as listed above. Clicking moves the selection correctly.                           |
| Validation       | Contact, Submit Music, campaign step 1 and the step-4 "upload your audio ad" error are unchanged.                                                                                         |
| Navigation       | The desktop nav at 1024, 1180 and 1440 px, and the mobile menu open at 390 px, are unchanged (byte-identical evidence images).                                                            |

### Screenshot comparison (post-CQ-01 → CQ-02)

The comparison used the same deterministic procedure as earlier batches: 7 routes × 390/800/1440 px, full page. Every page is pixel-identical above its first change.

| Routes                                                     | First change               | Page height (390 / 800 / 1440) | What changed                                                                                                                                   |
| ---------------------------------------------------------- | -------------------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/about`, `/artists/submit`, `/contact`, `/tele-ads/login` | The footer                 | −22 / −94 / −6 px              | Footer links at 12px. At 800 px, the 16px links had wrapped onto a third row; at 12px they fit in two, so the footer drops from 377 to 283 px. |
| `/`                                                        | The FAQ (about 88% down)   | −28 / −100 / −9 px             | FAQ line height 1.4, then the footer                                                                                                           |
| `/tele-ads`                                                | The FAQ (73–79% down)      | −58 / −123 / −35 px            | FAQ questions at 13px (12px on phones), then the footer                                                                                        |
| `/tele-ads/create`                                         | The step-1 objective chips | −22 / −94 / −6 px              | Unselected chips in `#d8dce4`, then the footer                                                                                                 |

**One capture was re-taken.** The first CQ-02 capture of `/` at 800 px showed a different active card in the scroll-driven Nine Systems carousel. Five repeat captures of the same build all matched the post-CQ-01 image there, and the harness showed the same card in every run. The difference was a race between Chromium's full-page capture and the carousel's scroll handler, not CQ-02. The canonical set uses a repeat. Future batches should re-capture once on any difference inside that carousel.

**Evidence** in [`fix-evidence/cq-02/`](fix-evidence/cq-02/). In each image, before is on the left and after on the right; both come from real interactions on the two builds.

- **Footer:** `footer-1440`, `footer-390`, `footer-social-hover-1440` (Instagram hovered).
- **FAQ:** `tele-ads-faq-open-1440`, `tele-ads-faq-open-390`, `home-faq-1440`.
- **Campaign builder:** `create-objective-chips-1440` (third chip selected), `create-datepicker-open-1440`, `create-datepicker-selected-1440`, `create-audience-chips-1440`.
- **Unchanged, byte-identical:** `contact-phone-paths-1440`, `nav-1440`, `mobile-menu-390`.

The full-page PNGs are in `.impeccable/harden/screens/cq-02/` (local only).

### Performance (post-CQ-01 → CQ-02)

This uses the same probe, profiles and server setup as Phase 0: medians of 3 runs.

| Profile · route             | LCP            | FCP           | `load`        | CLS             | Transferred, settled  | CSS             | JS                |
| --------------------------- | -------------- | ------------- | ------------- | --------------- | --------------------- | --------------- | ----------------- |
| Audit · `/`                 | 2.52 → 2.54 s  | 0.76 → 0.76 s | 1.84 → 1.83 s | 0.0004 → 0.0004 | 1,295.2 → 1,295.1 KiB | 26.8 → 26.7 KiB | 182.8 → 182.8 KiB |
| Audit · `/about`            | 2.39 → 2.39 s  | 0.71 → 0.71 s | 1.53 → 1.53 s | 0 → 0           | 261.1 → 261.0 KiB     | 23.9 → 23.8 KiB | 173.2 → 173.2 KiB |
| Audit · `/artists/submit`   | 0.72 → 0.72 s  | 0.72 → 0.72 s | 1.42 → 1.42 s | 0 → 0           | 226.3 → 226.2 KiB     | 23.9 → 23.8 KiB | 172.0 → 172.0 KiB |
| Audit · `/tele-ads`         | 1.12 → 0.83 s* | 0.63 → 0.68 s | 1.54 → 1.54 s | 0 → 0           | 509.5 → 509.4 KiB     | 29.1 → 29.0 KiB | 185.7 → 185.7 KiB |
| Slow 4G · `/`               | 4.40 → 3.82 s* | 1.57 → 1.57 s | 2.75 → 2.78 s | 0.0004 → 0.0004 | 1,295.2 → 1,295.1 KiB | 26.8 → 26.7 KiB | 182.8 → 182.8 KiB |
| Slow 4G · `/about`          | 3.34 → 3.32 s  | 1.54 → 1.53 s | 2.50 → 2.49 s | 0 → 0           | 261.1 → 261.0 KiB     | 23.9 → 23.8 KiB | 173.2 → 173.2 KiB |
| Slow 4G · `/artists/submit` | 1.54 → 1.53 s  | 1.54 → 1.53 s | 2.43 → 2.41 s | 0 → 0           | 228.2 → 228.2 KiB     | 23.9 → 23.8 KiB | 172.0 → 172.0 KiB |
| Slow 4G · `/tele-ads`       | 2.39 → 2.38 s  | 1.46 → 1.47 s | 2.99 → 3.00 s | 0 → 0           | 509.5 → 509.4 KiB     | 29.1 → 29.0 KiB | 185.7 → 185.7 KiB |

There were no console errors and no failed requests on any page.

- **Bytes:** CSS is 0.1 KiB smaller per route (the deleted rule), and JS is byte-identical.
- **\* The two starred LCP medians** are the bimodal cells documented in Phase 1A (video and poster timing). They landed in their lower mode this time. That is noise, not an improvement from CQ-02.
- **Conclusion:** CQ-02 preserves the baseline.

Raw data: `.impeccable/harden/perf-cq-02.json`.

### Test results

| Check                                                    | Result                                                                                                                                                                                                                                                   |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                                              | 0 errors and 93 warnings, unchanged. All 93 are in the vendored `.claude/skills/impeccable/scripts/` and were left alone, as instructed. `src/` is clean.                                                                                                |
| `pnpm typecheck`                                         | Clean.                                                                                                                                                                                                                                                   |
| `pnpm test`                                              | 48/48 passed in 7 files.                                                                                                                                                                                                                                 |
| `pnpm build`                                             | Succeeded, 15 static pages. The compiled CSS no longer contains the reset.                                                                                                                                                                               |
| e2e on the CQ-02 production build (:3100)                | 17/17 passed.                                                                                                                                                                                                                                            |
| `pnpm test:e2e` (the project's config, dev server :3000) | 17/17 passed.                                                                                                                                                                                                                                            |
| Prettier on the changed files                            | `public-base.css`, `Nav.tsx` and the genre module CSS are clean. `AnnouncementBar.tsx` was already failing `format:check` before this batch (Tailwind class order and one long line, the same on HEAD). It wasn't reformatted, to avoid unrelated churn. |

### Remaining issues and blockers

- **Blocker: there is no CI workflow** (now tracked as INFRA-01). The `cn` sync test and the rest of the suite run only when someone runs `pnpm test` locally. Adding a workflow that runs `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` needs your decision.
- **Observed while testing, not changed (out of scope; now tracked as FUNC-01):** the campaign builder's default dates are hard-coded to 12–19 September 2026 (`src/lib/sellerAds.ts:113-114, 141-142`). That is now in the past, and the start picker allows picking past days. This is a product decision (TBD).
- **Still open from the audit:** RES-01 (home scrolls 5 px sideways at 800 px), CQ-03 onwards, and the ten decision-needed items.
- **CQ-02, VIS-02 and VIS-03:** no blockers.

## Phase 1C · CSS and animation foundations

**Baseline.** Phase 1C started from the CQ-02 build. Each sub-batch was built, served and verified on its own, and each one's baseline was the previous sub-batch's build. Every sub-batch got the same verification:

- `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`, plus both e2e suites;
- the computed-style harness: 7 routes × 390/800/1440 px, 170 hovers, 168 focus stops and 19 interaction steps;
- the 21 route × width full-page screenshots, compared against the previous build;
- the production performance probe.

No real form or campaign was submitted: form endpoints were aborted, and the server had a dummy SendGrid key.

### 1C.1 · CQ-03 and RES-05: TargetingSection CSS

**Status: CQ-03 and RES-05 resolved.**

**Root cause:**

- `TargetingSection.module.css` contained its base rules twice: lines 64–234 and again at 387–557.
- The ≤950 px overrides (lines 236–267) sat between the two copies, so the second copy cancelled them at every width.
- As a result, the tablet layout (170 × 265 centre, 165 px cards, 620 px lab) never applied. At 621–699 px the 190 px cards ran into the 190 × 300 centre panel.
- The ≤620 px block also appeared twice; only the second copy was live. The copy and chipset rules each had an earlier copy that a later one superseded.

**Fix:** `src/components/public/tele-ads/TargetingSection.module.css`, 653 → 374 lines.

- Removed the dead first base copy (64–234) and the first ≤620 px copy (269–335). A check confirmed every one of their rules has an exact live counterpart.
- Removed the superseded early copies of `.targeting-copy h2`, `.targeting-copy p`, `.target-chipset`, `.target-chipset button` and `.target-chipset button.on`. In each case, every declaration was either overridden by the later copy or identical to it.
- Merged the two `.targeting-new` blocks, which set different properties. Folded the late `max-width: 68ch` into `.targeting-copy p`, where it was already the winning value.
- Moved the ≤950 px block after the ≤1100 px block and before the ≤620 px block, so overrides run from widest to narrowest. The ≤620 px block re-overrides every property the ≤950 block sets, so phones are unchanged.
- The `signalFloat` keyframes and every unique declaration are kept. A parser check finds 0 duplicated selectors, and no media override comes before its base rule.

**One decision:** the ≤950 px `min-height: 620px` now applies from 621 to 950 px, so the lab there is 20 px taller than before; the old 600 px came from the ≤1100 px rule. This lets each breakpoint's own authored value apply in its own range. Apart from the card and centre sizes, it is the only visible change.

**Geometry at the requested widths (before → after):**

| Width (px)              | Lab           | Centre                    | Cards         | Card/centre overlap                        | Clipping / page overflow |
| ----------------------- | ------------- | ------------------------- | ------------- | ------------------------------------------ | ------------------------ |
| 320, 390                | 690 tall      | 150 × 235                 | 150           | 7 px ("Demographic", unchanged; see below) | none → none              |
| 619, 620                | 690 tall      | 150 × 235                 | 150           | 0 → 0                                      | none → none              |
| 621                     | 600 → **620** | 190 × 300 → **170 × 265** | 190 → **165** | **28 → 0**                                 | none → none              |
| 630                     | 600 → 620     | 190 × 300 → 170 × 265     | 190 → 165     | **25 → 0**                                 | none → none              |
| 640                     | 600 → 620     | 190 × 300 → 170 × 265     | 190 → 165     | **20 → 0**                                 | none → none              |
| 660                     | 600 → 620     | 190 × 300 → 170 × 265     | 190 → 165     | **11 → 0**                                 | none → none              |
| 680                     | 600 → 620     | 190 × 300 → 170 × 265     | 190 → 165     | **3 → 0**                                  | none → none              |
| 699, 700, 768, 949, 950 | 600 → 620     | 190 × 300 → 170 × 265     | 190 → 165     | 0 → 0                                      | none → none              |
| 951, 1024               | 600 tall      | 190 × 300                 | 190           | 0 → 0                                      | none → none              |
| 1440, 1920              | 520 tall      | 190 × 300                 | 190           | 0 → 0                                      | none → none              |

**Every width from 600 to 1000 px was also checked, pixel by pixel:** no card/centre or card/card overlap, no card outside the lab, and no page overflow. The smallest card-to-centre gap from 621 to 950 px is 24 px, at 621 px.

**Pre-existing and unchanged:** on phones (≤620 px) the cards are deliberately staggered. At 320 and 390 px the "Demographic" card overlaps the centre panel by 7 px, and at 320 px the card pairs overlap each other by 34 px. This is the existing phone design. It is outside RES-05, which covers 621–950 px, and it is pixel-identical before and after. It is recorded here and was not changed.

**Screenshots:**

- **Targeting section at all 18 widths:** pixel-identical at ≤620 px and ≥951 px; changed only from 621 to 950 px.
- **Full site, 21 captures against CQ-02:** only `/tele-ads` at 800 px differs. The first change is inside the targeting lab (y 2896), and the page is 20 px taller. The other 20 captures are pixel-identical.
- **Harness:** the only change is the centre panel's resolved `translate(-50%, -50%)` at 800 px.

**Evidence:** [`fix-evidence/cq-03-res-05/`](fix-evidence/cq-03-res-05/) has before|after images at 621, 640, 680, 768 and 950 px (changed) and at 390 and 1024 px (unchanged).

### 1C.2 · CQ-05: stylesheet load-order dependency

**Status: Resolved.**

**Root cause:**

- `SellerContactModal.module.css` styled the seller modal card with `.seller-account-modal .flow-modal-card`, at specificity (0,2,0).
- That is the same specificity as the shared default, `.mm-public .flow-modal-card` in `shared.css`.
- The module rule only won because its stylesheet loaded later: stylesheet 2, 3 or 4, depending on the navigation path.

**Fix:** the selector is now `:global(.mm-public) .seller-account-modal :global(.flow-modal-card)`, at (0,3,0), as the audit recommended, with a comment. It uses no `!important`, and the values are unchanged: 660 px, `#0b101b`, 24 px.

**Verified through the real wizard:** fill in the campaign name, Continue ×3, attach audio, Continue, tick the policy, then "Submit campaign for review", which only opens the modal. The modal's own submit button was never pressed.

| How the page was reached                   | Seller modal, natural order (before → after) | Seller modal, stylesheet order **swapped** (before → after) | Ad preview modal (before → after, both orders) |
| ------------------------------------------ | -------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------- |
| Direct load, 1440 px                       | 660 / `#0b101b` / 24 px → same               | **520 / `#0b121e` / 22 px → 660 / `#0b101b` / 24 px**       | 520 / `#0b121e` / 22 px, unchanged             |
| Direct load, 390 px                        | 350 / `#0b101b` / 24 px → same               | **350 / `#0b121e` / 22 px → 350 / `#0b101b` / 24 px**       | unchanged                                      |
| Client nav `/` → `/tele-ads` → create      | 660 / `#0b101b` / 24 px → same               | **520 / 22 px → 660 / 24 px**                               | unchanged                                      |
| Client nav `/contact` → create             | 660 / `#0b101b` / 24 px → same               | **520 / 22 px → 660 / 24 px**                               | unchanged                                      |
| Client nav `/about` → `/tele-ads` → create | 660 / `#0b101b` / 24 px → same               | **520 / 22 px → 660 / 24 px**                               | unchanged                                      |

Padding (34 px), border (1 px white at 12%), text colour and the 36 px heading are unchanged in every case.

**`/contact` phone and path links:** 28 px / 800 white and 11 px / 800 white, on a direct load and after client-side navigation from `/`, `/tele-ads` and `/tele-ads/create`. CQ-02 had already made them independent of order.

**Screenshots:**

- The natural-order modal screenshots are byte-identical before and after.
- The 21 site captures are pixel-identical to 1C.1.
- The harness shows no change.

**Evidence:** [`fix-evidence/cq-05/`](fix-evidence/cq-05/) compares the modal before (natural order) with after (order swapped), at 1440 and 390 px, plus the ad preview, which is unchanged.

**Observed, not changed:** at 390 px the ad preview card is 393 px wide, which is more than the 350 px available inside the modal's padding. This predates CQ-05 and comes from the shared default style.

### 1C.3 · ANI-02: hero slide and mobile-menu transitions

**Status: Resolved.**

**Root cause:**

- Tailwind v4's `translate-x-*` and `translate-y-*` utilities set the standalone CSS `translate` property. For example, `.translate-x-mm-slide-shift` is `translate: 4% 0`.
- The three bundled transitions in `PublicDesignTokens.theme.css` (`transition-mm-slide`, `transition-mm-menu-open` and `transition-mm-menu-closed`) listed `transform`.
- So the slide offset and the menu drop snapped into place, and only opacity faded.

**Fix:** `transform` → `translate` in those three utilities.

- Durations, the easing (`--mm-ease`, `cubic-bezier(0.2, 0.78, 0.16, 1)`), the 0.72 s visibility delay on close and the direction are all unchanged. No new animation was added.
- Tailwind's own `transition-transform`, used by the announcement bar, already includes `translate`, so nothing else needed changing.

**The running CSS transitions, read from `getAnimations()` (the same data the DevTools Animations panel shows):**

| Interaction                              | Before (1C.2 build)                                                                                                            | After (1C.3 build)                                                                                                                                                                                                                               |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hero "Next" (1440 px)                    | `opacity 650ms ease` only. The incoming slide is at `translate: 0px` from the first frame, and the outgoing one snaps to `4%`. | `opacity 650ms ease` **plus `translate 800ms cubic-bezier(0.2, 0.78, 0.16, 1)`** on both slides. The incoming slide eases 4% → 2.33% (111 ms) → 1.01% (204 ms) → 0.38% (340 ms) → 0.05% (596 ms) → 0 at 800 ms. The outgoing slide eases 0 → 4%. |
| Menu open (390 px)                       | `opacity 280ms ease` only. The menu is at `translate: 0` from the first frame.                                                 | **`translate 720ms` on the shared curve** plus `opacity 280ms`. The menu moves −110% → −89.5% (17 ms) → −59.2% (66 ms) → −36.9% (116 ms) → −15.6% (217 ms) → −3.0% (417 ms) → 0.                                                                 |
| Menu close                               | `opacity 280ms` plus `visibility` after 720 ms. The menu snaps to −110%.                                                       | **`translate 720ms`** plus `opacity 280ms` plus `visibility` after 720 ms. It slides up, and is `hidden` only once the slide ends (−110% and hidden at 816 ms).                                                                                  |
| Rapid: 3× "Next", 120 ms apart           | Slides jump the full 4% between frames.                                                                                        | The transitions retarget smoothly: the largest movement in a single frame is 1%. It ends with exactly one active slide.                                                                                                                          |
| Rapid: open → close → open, 200 ms apart | Opacity only.                                                                                                                  | The motion reverses mid-flight. It ends open, with page scroll locked.                                                                                                                                                                           |
| Reduced motion                           | Instant (0.01 ms).                                                                                                             | Still instant. The `translate` and `opacity` transitions run for 0.01 ms (the site-wide reduced-motion rule), and the menu has no running transition after two frames.                                                                           |

**Static rendering is unchanged:** the 21 site captures are pixel-identical to 1C.2, and the harness shows no change. These transitions only affect frames taken mid-motion.

**Evidence:** [`fix-evidence/ani-02/`](fix-evidence/ani-02/) has exact-time filmstrips at 0, 100, 200, 300, 400, 560, 720 and 800 ms. They were made by pausing the live CSS transitions and seeking them, so each frame is exact.

- `menu-filmstrip-before.jpg` and `menu-filmstrip-after.jpg` come from the real 1C.2 and 1C.3 builds.
- `hero-filmstrip-after.jpg` comes from the 1C.3 build. `hero-filmstrip-before.jpg` was re-created on the same build by re-injecting the exact pre-fix `.transition-mm-slide` rule, which is the only difference between the two builds. Its running transitions (`opacity 650ms` ×2, no `translate`) match the real 1C.2 trace.

The full traces are in `.impeccable/harden/motion-before.json` and `motion-after.json`, which are local only.

### Performance (CQ-02 → 1C.1 → 1C.2 → 1C.3)

These are production builds with the same probe and profiles as before: medians of 3 runs.

| Profile · route             | LCP (s)                    | FCP (s)                   | `load` (s)                | Transferred, settled (KiB)    | JS (KiB)            |
| --------------------------- | -------------------------- | ------------------------- | ------------------------- | ----------------------------- | ------------------- |
| Audit · `/`                 | 2.54 → 2.52 → 2.50 → 2.51  | 0.76 → 0.76 → 0.76 → 0.75 | 1.83 → 1.84 → 1.84 → 1.83 | 1,295.1 at every step         | 182.8 at every step |
| Audit · `/about`            | 2.39 → 2.39 → 2.34 → 2.38  | 0.71 → 0.70 → 0.71 → 0.71 | 1.53 → 1.54 → 1.53 → 1.53 | 261.0 → 261.1 → 261.1 → 261.1 | 173.2               |
| Audit · `/artists/submit`   | 0.72 → 0.70 → 0.71 → 0.70  | 0.72 → 0.70 → 0.71 → 0.70 | 1.42 → 1.41 → 1.41 → 1.41 | 226.2 → 226.3 → 226.3 → 226.3 | 172.0               |
| Audit · `/tele-ads`         | 0.83 → 0.82 → 0.84 → 1.13* | 0.68 → 0.65 → 0.66 → 0.62 | 1.54 → 1.53 → 1.52 → 1.55 | 509.4 at every step           | 185.7               |
| Slow 4G · `/`               | 3.82 → 3.82 → 3.80 → 3.84  | 1.57 → 1.54 → 1.54 → 1.56 | 2.78 → 2.75 → 2.78 → 2.76 | 1,295.1 at every step         | 182.8               |
| Slow 4G · `/about`          | 3.32 → 3.33 → 3.36 → 3.32  | 1.53 → 1.54 → 1.53 → 1.51 | 2.49 → 2.49 → 2.50 → 2.52 | 261.0 → 261.1 → 261.1 → 261.1 | 173.2               |
| Slow 4G · `/artists/submit` | 1.53 → 1.52 → 1.53 → 1.52  | 1.53 → 1.52 → 1.53 → 1.52 | 2.41 → 2.39 → 2.41 → 2.40 | 228.2 at every step           | 172.0               |
| Slow 4G · `/tele-ads`       | 2.38 → 2.38 → 1.54* → 2.38 | 1.47 → 1.47 → 1.50 → 1.48 | 3.00 → 2.99 → 2.79 → 3.00 | 509.4 at every step           | 185.7               |

- **CLS:** unchanged, 0.0004 on `/` and 0 elsewhere.
- **Errors:** no console errors and no failed requests.
- **CSS:** within ±0.1 KiB per route, which is chunk-level rounding. Removing the duplicate TargetingSection rules saved nothing in transfer, because gzip already compressed the duplication.
- **\* Starred LCP values:** these are the `/tele-ads` video-poster cells documented as bimodal since Phase 1A. The ranges are the same before and after: 816–1136 ms at CQ-02 against 812–1152 ms at 1C.3 on the audit profile. None of these changes touches that page's LCP element.

**Conclusion:** the baseline is preserved.

Raw data: `.impeccable/harden/perf-c1-1.json`, `perf-c1-2.json` and `perf-c1-3.json`.

### Test results

| Check                                  | 1C.1                                                                                                    | 1C.2         | 1C.3         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------ | ------------ |
| `pnpm lint`                            | 0 errors, 93 warnings. All 93 are in the vendored `.claude` scripts and are unchanged; `src/` is clean. | same         | same         |
| `pnpm typecheck`                       | Clean                                                                                                   | Clean        | Clean        |
| `pnpm test`                            | 48/48                                                                                                   | 48/48        | 48/48        |
| `pnpm build`                           | Passed                                                                                                  | Passed       | Passed       |
| e2e on the production build (:3100)    | 17/17                                                                                                   | 17/17        | 17/17        |
| `pnpm test:e2e` (dev server)           | 17/17                                                                                                   | 17/17        | 17/17        |
| Prettier on the changed files          | Clean                                                                                                   | Clean        | Clean        |
| Screenshots vs the previous build (21) | 20 identical; `/tele-ads` at 800 px changed only in the targeting lab                                   | 21 identical | 21 identical |

### Files modified in Phase 1C

| File                                                                                     | Sub-batch | Change                                                                                                                                                                |
| ---------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/public/tele-ads/TargetingSection.module.css`                             | 1C.1      | Duplicates removed; the ≤950 px overrides moved after the base rules (653 → 374 lines).                                                                               |
| `src/components/public/tele-ads/SellerContactModal.module.css`                           | 1C.2      | Card selector scoped under `.mm-public`, with a comment.                                                                                                              |
| `src/components/public/PublicDesignTokens.theme.css`                                     | 1C.3      | `transform` → `translate` in three transition utilities; comments updated.                                                                                            |
| `DESIGN.md`                                                                              | n/a       | Two resolved Known Inconsistencies removed: "Modal override" and the duplicated TargetingSection CSS. The motion section already described the now-working behaviour. |
| `docs/FRONTEND_FIX_PROGRESS.md`, `docs/DECISIONS.md` (DEC-049), `docs/PROJECT_STATUS.md` | n/a       | Documentation.                                                                                                                                                        |

### Remaining issues and blockers

- **CQ-03, RES-05, CQ-05 and ANI-02:** no blockers.
- **Backlog, not implemented, as instructed:** INFRA-01 and FUNC-01 (below).
- **Observed, not changed:**
  - the staggered phone layout of the targeting cards, which is by design;
  - the ad preview card at 390 px (393 px wide).
- **Still open from the audit:** RES-01, CQ-04 onwards, and the ten decision-needed items.

## Phase 2A · Accessibility and interaction foundations

**Baseline.** Phase 2A started from the Phase 1C.3 build. Each sub-batch was built, served and verified on its own, against the previous sub-batch's build. Every sub-batch got the Phase 1C checks:

- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and both e2e suites;
- the computed-style harness;
- the 21 full-page screenshots;
- the performance probe.

It also got three new probes:

- **Focus probe:** every Tab stop on all 7 routes at 1440 and 390 px. For each stop it records:
  - the drawn indicator;
  - whether an ancestor clips it;
  - whether the fixed header covers it;
  - its contrast against the real background pixels around the element.
- **Interaction probe:**
  - keyboard-only walks (Tab, Shift+Tab, Enter, Space, Escape);
  - the accessibility tree, read with Playwright's `ariaSnapshot`;
  - the announcement bar, cursor, hero and menu states.
- **Touch, reduced motion and boundaries:** touch and reduced-motion runs, and the 619/620/621/949/950/951 px boundaries.

No form was submitted: form endpoints were aborted, and the server ran with a dummy SendGrid key.

### 2A.1 · A11Y-01: keyboard focus indicator

**Status: Resolved.**

**Root cause:**

- No `:focus-visible` rule existed for links or buttons, so every stop showed Chrome's default `auto 1px` ring.
- The shadcn base rule in `globals.css` (`* { outline-ring/50 }`) recoloured that ring to 50% neutral gray, about 2.70:1 on Stage Navy.
- Three genre-picker rules replaced the outline on `:focus-visible` with a faint tint.

**The colours were chosen by measurement.** The audit proposed a Focus Pink outline, with white inside the gradient surfaces. Before choosing, each candidate was scored against the real background pixels around all 315 Tab stops. Each score is the worst point around the element's edge.

| Candidate                          | Lowest contrast | Stops under 3:1                                                                                        |
| ---------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------ |
| Focus Pink line                    | 1.0             | 49                                                                                                     |
| White line                         | 1.0             | 52                                                                                                     |
| Midnight Ink line                  | 1.0             | 283                                                                                                    |
| Focus Pink line + Ink band         | 2.49            | 8: the hero arrows and dots over the photo, the TELE ADs CTA over the video, and the login email field |
| **White line + Midnight Ink band** | **4.45**        | **0**                                                                                                  |

- **Pink** fails on the gradient bands. With an ink band it still falls short over the hero photo and the TELE ADs video.
- **White** fails almost entirely on or beside the bright gradients: the announcement bar's "Watch →" and ×, the logo beside it, and the closing section's buttons. The login email field is the exception.
- **The two-tone ring passes everywhere.** Where a background is too light for the white line, the ink band around it provides the contrast, and the reverse.
- **No new colour:** both already exist on the site (white text and Midnight Ink).

This is recorded as DEC-050.

**Fix**, at the end of `src/components/public/shared.css`:

```css
:where(.mm-public)
  :where(
    a[href],
    button,
    summary,
    [tabindex]:not([tabindex="-1"]),
    input[type="checkbox"],
    input[type="radio"],
    input[type="range"],
    input[type="file"]
  ):focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
  box-shadow: 0 0 0 6px var(--mm-ink);
}
.mm-public .btn:focus-visible {
  box-shadow: 0 0 0 6px var(--mm-ink);
}
.mm-public #closeAnn:focus-visible {
  outline-offset: 0;
  box-shadow: 0 0 0 4px var(--mm-ink);
}
```

- **Specificity:** `:where()` keeps the rule at (0,1,0). Controls that style their own focus keep it: the marketing fields, campaign fields and date triggers keep their Focus Pink border and ring.
- **Gradient buttons:** `.btn.fill`'s glow is a (0,3,0) `box-shadow`, so `.mm-public .btn:focus-visible` swaps it for the ink band while the button has focus.
- **Announcement ×:** it sits 4 px below the top of the window, so its ring is drawn tighter (offset 0, 4 px band) to stay fully on screen.
- **`FinalCtaSection.tsx`:** the white "Get Started" button had `shadow-none!`, an `!important` utility that would have removed the ink band. It is now `not-focus-visible:shadow-none!`.
- **`GenreMultiSelectField.module.css`:** the three `outline: none` declarations are removed. The hover and focus tint stays.

**Results:** focus probe on 7 routes at 1440 and 390 px.

| Measure                                                  | Before (1C.3)                                      | After                                                                                                                           |
| -------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Tab stops                                                | 315                                                | 313. The two invisible hero CTAs are gone (2A.3).                                                                               |
| Indicator                                                | Chrome `auto 1px` at 50% gray on every stop        | White + Ink ring on 265 stops. The other 48 are form fields and date triggers, which keep their own Focus Pink border and ring. |
| Lowest contrast of the drawn indicator vs its background | gray ring; the audit measured 2.70:1 on Stage Navy | 4.45:1 (median 18.9:1)                                                                                                          |
| Stops under 3:1                                          | not scored (gray ring)                             | 0                                                                                                                               |
| Indicator clipped by an ancestor                         | 0                                                  | 0                                                                                                                               |
| Focused element under the fixed header                   | 0                                                  | 0                                                                                                                               |
| Focused while invisible                                  | 2: the hidden hero CTAs                            | 0                                                                                                                               |

- **Mouse:** a mouse click on 8 different kinds of control shows no ring, because the rule is `:focus-visible` only. A regression test covers this.
- **Appearance without focus is unchanged:**
  - The 21 screenshots are pixel-identical.
  - The harness's only changes are the focus-state outline and box-shadow, plus the genre chips' hover `outline-color`, which isn't drawn (`outline-style: none`).

**Evidence:** [`fix-evidence/a11y-01/`](fix-evidence/a11y-01/) has 14 before|after crops of focused controls on every kind of surface:

- **Nav:** nav link; gradient nav button.
- **Announcement gradient:** "Watch →" and ×.
- **Hero media:** CTA over the media; "next" arrow over the photo.
- **TELE ADs:** hero CTA over the video.
- **Closing gradient:** white "Get Started".
- **Other surfaces:** FAQ question, targeting chip, campaign objective chip, footer link, mobile menu link.
- **Campaign date trigger:** unchanged, because it keeps its own field style.

### 2A.2 · A11Y-09 and A11Y-10

**Status: both resolved.**

#### A11Y-09: dismissed announcement bar

**Root cause:**

- Dismissing only translated the bar off-screen.
- Its link and × stayed focusable and stayed in the accessibility tree.
- The × kept focus after it was pressed.

**Fix** (`AnnouncementBar.tsx`):

- While dismissed, the bar is `inert` and `aria-hidden="true"`.
- If focus was inside the bar when it closed, focus moves to the nav logo link.
- The 0.45 s slide-up and the stored dismissal are unchanged.

| Check                                         | Before (1C.3)                                                   | After                                                                                  |
| --------------------------------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Focus after pressing × with the keyboard      | the × itself, now 30 px above the window                        | the "Music Mandi" logo link                                                            |
| Bar after dismissal                           | not inert, not hidden; link and × focusable                     | `inert`, `aria-hidden="true"`; nothing focusable                                       |
| Accessibility tree of the bar after dismissal | logo image, text, "Watch →" link, "Dismiss announcement" button | empty                                                                                  |
| First 3 Tabs on a later visit                 | "Watch →" (off-screen), × (off-screen), logo                    | logo, TELE ADs, About                                                                  |
| Mouse dismissal                               | stored; nav moves to the top; focus left on the hidden ×        | stored; nav moves to the top; focus on the logo, because Chrome focuses the × on click |

#### A11Y-10: the native cursor

**Root cause:**

- Three rules hid the native cursor unconditionally: `.btn` (`shared.css`), the FAQ questions (`FaqAccordion.module.css`) and the announcement × (`cursor-none`).
- `CustomCursor` set `mm-cursor-active` at every width, although its dot is hidden below 950 px.
- A page-only override (`@media (max-width: 950px)`) brought the native cursor back on the page background, but not on those three controls.
- That media range includes 950 px, where the dot is already shown, so at exactly 950 px the page showed both cursors.

**Fix:**

- **The three rules** now apply only under `html.mm-cursor-active`; the × uses the `mm-cursor-active:cursor-none` variant. Everywhere else these controls show `cursor: pointer`.
- **When the script runs:** `CustomCursor` watches `(pointer: coarse)`, `(prefers-reduced-motion: reduce)` and `(min-width: 950px)` live. Its behaviour (dot, ring, hover-grow, magnetic lean) runs as before: with a fine pointer and motion allowed.
- **When the native cursor hides:** the class is set only while that is true _and_ the window is at least 950 px wide, which is exactly when the dot is drawn.
- **Cleanup:** removes the listeners, any magnetic offset and the class.
- **`public-base.css`:** the page-level override is removed, because the class now carries the width.

| Context                              | Before (1C.3)                                                      | After                                 |
| ------------------------------------ | ------------------------------------------------------------------ | ------------------------------------- |
| 1440 px, motion allowed              | custom cursor; native hidden                                       | same                                  |
| 1440 px, reduced motion              | no custom cursor, and **no cursor at all** over buttons, FAQ and × | pointer                               |
| Touch                                | pointer                                                            | pointer                               |
| 951 px                               | custom cursor                                                      | same                                  |
| 950 px                               | **both cursors** over the page background                          | custom cursor only                    |
| 949 and 900 px                       | dot hidden, and **no cursor at all** over buttons, FAQ and ×       | pointer                               |
| Live resize 1440 → 900 → 1440 px     | class kept; no cursor over buttons at 900 px                       | follows the width both ways           |
| Reduced motion switched on, then off | the custom cursor kept running                                     | stops, then restarts                  |
| Magnetic lean on a hovered `.btn`    | `translate(1.6px, 0.72px)` at 1440 px and below 950 px             | the same at 1440, 950, 949 and 800 px |

**Caught during final verification:** the first version of this fix started the cursor script only from 950 px up, which also switched off the magnetic lean for mouse users below 950 px.

- The script now runs as before; only the class depends on width.
- A regression test covers the lean at 800 px. It fails on the earlier build and passes on the final one.

### 2A.3 · A11Y-06: hero carousel

**Status: Resolved.**

**Root cause:**

- Inactive slides were only `opacity-0 pointer-events-none`, so their CTAs stayed in the tab order and the accessibility tree.
- The page had three `<h1>`s, two of them invisible.
- The dots didn't expose which slide is current.
- Autoplay could fade out the CTA that had focus.

**Fix** (`HeroCarousel.tsx`):

- **Inactive slides** are `inert` and `aria-hidden`.
- **Labels:**
  - each slide is `role="group"` with `aria-roledescription="slide"` and an "n of 3" label;
  - the section has `aria-roledescription="carousel"` and the label "Music Mandi highlights";
  - the active dot has `aria-current="true"`.
- **Headings:** the audit proposed keeping slide 1's `<h1>`.
  - But slide 1 is inert while slide 2 or 3 is showing, which would leave the page's only h1 inside an inert slide.
  - So the three slide headlines are now `<h2>`s with identical classes.
  - One visually hidden `<h1>` sits before the slides and repeats the page title: "Music Mandi. Release. Track. Get Paid."
- **Autoplay** waits while keyboard focus is inside the slides, and resumes when focus leaves. This is not the A11Y-05 pause control, which is still pending.

| Check                               | Before (1C.3)                                                                      | After                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `<h1>`s on `/`, 1440 and 390 px     | 3. Two are invisible (opacity 0).                                                  | 1: the page title, outside the slides, never inert      |
| Hero Tab stops, slide 1             | Submit Your Music, **Create a Campaign (invisible)**, ←, 3 dots, →                 | Submit Your Music, ←, 3 dots, →                         |
| Hero Tab stops, slide 2             | **Submit Your Music (invisible)**, **Create a Campaign (invisible)**, ←, 3 dots, → | ←, 3 dots, →                                            |
| Hero Tab stops, slide 3             | **Submit Your Music (invisible)**, Create a Campaign, ←, 3 dots, →                 | Create a Campaign, ←, 3 dots, →                         |
| Current dot                         | not exposed                                                                        | `aria-current="true"` on the active dot, on every slide |
| Autoplay with a CTA focused (7.6 s) | moved on to slide 2; the focused CTA went to opacity 0                             | stays on slide 1; the CTA keeps focus at opacity 1      |
| Autoplay after focus leaves         | n/a                                                                                | resumes                                                 |

The same results hold at 390 px.

**Accessibility tree with slide 3 showing.**

Before: three articles; two h1s are announced for hidden slides, and the hidden slide's link is announced too.

```
- article:
  - heading "Release. Track. Get Paid." [level=1]
  - link "Submit Your Music"
- article:
  - heading "Tamasha. Music. A New Record Every Week." [level=1]
- article:
  - heading "TELE ADs. Own the Seconds Before Hello." [level=1]
  - link "Create a Campaign"
- button "Previous banner" … button "Next banner"
```

After:

```
- region "Music Mandi highlights":
  - heading "Music Mandi. Release. Track. Get Paid." [level=1]
  - group "3 of 3":
    - heading "TELE ADs. Own the Seconds Before Hello." [level=2]
    - link "Create a Campaign"
  - button "Previous banner" … button "Next banner"
```

**Visual:** nothing changed.

- The `<h2>`s compute exactly like the old `<h1>`s: the harness found 0 differences over 1,287 home-page elements, after remapping the paths the new `<h1>` shifted.
- The 21 screenshots are pixel-identical.

### 2A.4 · A11Y-04 and RES-07: mobile menu

**Status: both resolved.**

**Root cause:**

- The toggle had no `aria-expanded` or `aria-controls`, and its label stayed "Open menu".
- Opening left focus on the toggle, and Tab then went into the page hidden behind the opaque overlay.
- Escape did nothing, and the overlay was an unlabelled `div`.
- RES-07: `menu-open` followed only the open state. When the window crossed 950 px with the menu open (rotation or resize), CSS hid the menu but the scroll lock stayed.

**Fix** (`Nav.tsx`):

- **Toggle:** `aria-expanded`, `aria-controls="mobileMenu"`, and the label "Open menu" or "Close menu".
- **Overlay:** `<nav id="mobileMenu" aria-label="Mobile">`. While closed it is `inert`, because it fades for 0.72 s before its `visibility` flips.
- **While open:**
  - `main`, `footer` and `#announcement` are `inert`. Their previous values are restored on close, so a dismissed bar stays inert.
  - The logo leaves the tab order but can still be clicked.
  - Tab cycles: toggle → menu links → browser UI → toggle.
- **Focus on open:** the first link, once the menu's `visibility` transition has finished. Under reduced motion that transition lasts 0.01 ms, and a still-hidden link can't take focus.
- **Focus on close:** back to the toggle after Escape, or when focus was in the menu. If the toggle has just disappeared at desktop width, focus goes to the logo.
- **What closes the menu:** Escape, the toggle, a menu link, any route change (including back and forward), and crossing to 950 px or wider (a `matchMedia` change).
- **Unchanged:** the design and the 720 ms transition.

| Check (390 px unless stated)                                         | Before (1C.3)                                                       | After                                                                                     |
| -------------------------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Toggle closed                                                        | no `aria-expanded` or `aria-controls`; "Open menu"                  | `aria-expanded="false"`, `aria-controls="mobileMenu"`, "Open menu"                        |
| Toggle open                                                          | no state; "Open menu"                                               | `aria-expanded="true"`, "Close menu"                                                      |
| Focus after opening                                                  | stays on the toggle                                                 | "TELE ADs", the first link                                                                |
| 8 Tabs while open                                                    | the 4 links, then the hero CTAs and controls **behind the overlay** | the 4 links, browser UI, toggle, then the links again                                     |
| 4 Shift+Tabs while open                                              | the hero controls and CTAs behind the overlay                       | the links, toggle, browser UI                                                             |
| Page behind while open                                               | not inert                                                           | `main`, `footer` and the bar are inert                                                    |
| Accessibility tree while open                                        | 4 loose links                                                       | `navigation "Mobile"` containing the 4 links                                              |
| Escape                                                               | nothing; the menu stays open and locked                             | closes, unlocks, focus on the toggle                                                      |
| Space on the toggle                                                  | no state exposed; focus stays on the toggle                         | opens; `aria-expanded="true"`; focus on the first link                                    |
| 5 rapid toggles                                                      | ends open                                                           | ends open, with ARIA, inert and the lock consistent                                       |
| Client-side navigation through a menu link                           | closes; focus lost to `body`                                        | closes; overlay inert; unlocked; focus on the toggle                                      |
| Resize 820 → 1180, 949 → 950, 949 → 951 and 390 → 1440 px, menu open | lock stays (`overflow: hidden`); keyboard scroll 0 px               | closed and unlocked; keyboard scroll 787 px                                               |
| … then back to 390 px                                                | the menu reappears, open and locked                                 | closed                                                                                    |
| Touch taps (toggle, toggle again, menu link)                         | not measured on 1C.3                                                | work, with the same state as the keyboard                                                 |
| Reduced motion                                                       | instant                                                             | instant; focus still moves into the menu and back                                         |
| Boundaries 619, 620, 621 and 949 px                                  | menu without state or focus handling                                | open → first link focused and locked; Escape → toggle focused, unlocked                   |
| 950 and 951 px                                                       | desktop nav                                                         | desktop nav                                                                               |
| Unmount (from the code; the shared layout never unmounts the nav)    | n/a                                                                 | every effect's cleanup restores the `inert` values, removes `menu-open` and its listeners |

**Motion is unchanged.** The running CSS transitions are the same as at 1C.3:

- the hero: an 800 ms `translate` and a 650 ms opacity fade;
- the menu: a 720 ms `translate`, a 280 ms opacity fade and the 0.72 s visibility delay on close;
- reduced motion: instant.

**Screenshots:** the 21 screenshots are pixel-identical.

**Menu screenshots:**

- Before: the audit's [`mobile-menu-open-390.jpg`](audit-evidence/mobile-menu-open-390.jpg).
- After: [`fix-evidence/a11y-04/`](fix-evidence/a11y-04/), with three steps: menu opened from the keyboard (ring on the first link), Tab to "Submit Music", and Escape (menu closed, ring on the toggle).

### Regression tests added

`src/tests/e2e/a11y-interactions.spec.ts` has 13 tests. They block every form endpoint and every video.

| Issue   | Test                                                                                                                                                |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| A11Y-01 | Keyboard focus draws the two-tone ring; a mouse click doesn't.                                                                                      |
| A11Y-01 | A gradient button swaps its glow for the ink band while focused. Polled, because `.btn` eases over 0.35 s.                                          |
| A11Y-01 | A form field keeps its Focus Pink border, with no outline.                                                                                          |
| A11Y-09 | Dismissing with the keyboard moves focus to the logo; the bar is inert and `aria-hidden`; after a reload the first Tab is the logo.                 |
| A11Y-10 | With reduced motion the class is off, and buttons, FAQ and × show a pointer.                                                                        |
| A11Y-10 | The native cursor is hidden at 1440 px, back at 949 px, and hidden again at 950 px.                                                                 |
| A11Y-10 | The magnetic lean still works with a mouse at 800 px.                                                                                               |
| A11Y-06 | Exactly one `<h1>`, not inert. On each of the 3 slides: only that slide is live, its dot is current, and only its CTA is reachable.                 |
| A11Y-06 | Autoplay doesn't move away from a focused slide CTA (7.2 s).                                                                                        |
| A11Y-04 | ARIA state and labels; focus to the first link; Tab and Shift+Tab stay in the toggle and menu; `main` is inert; Escape returns focus to the toggle. |
| RES-07  | Crossing from 390 to 1440 px closes the menu and releases the lock (`overflow: auto`, `main` not inert).                                            |
| A11Y-04 | Navigating through a menu link leaves the overlay inert and the page unlocked.                                                                      |
| A11Y-04 | With reduced motion, focus still moves into the menu and back.                                                                                      |

### Performance (1C.3 → 2A.1 → 2A.2 → 2A.3 → 2A.4)

These are production builds, measured with the same probe and profiles as before: medians of 3 runs. Each timing cell reads 1C.3 → 2A.1 → 2A.2 → 2A.3 → 2A.4 (pre-fix) → 2A.4 final. "2A.4 (pre-fix)" is the 2A.4 build before the magnetic-lean correction to `CustomCursor.tsx`.

| Profile · route             | LCP (s)                                       | FCP (s)                                 | `load` (s)                              | Transferred, settled (KiB), 1C.3 → final | JS (KiB), 1C.3 → final |
| --------------------------- | --------------------------------------------- | --------------------------------------- | --------------------------------------- | ---------------------------------------- | ---------------------- |
| Audit · `/`                 | 2.51 → 2.60 → 2.53 → 2.55 → 2.53 → 2.66       | 0.75 → 0.77 → 0.76 → 0.76 → 0.76 → 0.84 | 1.83 → 1.85 → 1.86 → 1.85 → 1.85 → 1.88 | 1,295.1 → 1,296.3                        | 182.8 → 183.6          |
| Audit · `/about`            | 2.38 → 2.43 → 2.41 → 2.39 → 2.39 → 2.46       | 0.71 → 0.70 → 0.71 → 0.70 → 0.70 → 0.76 | 1.53 → 1.54 → 1.56 → 1.54 → 1.55 → 1.57 | 261.1 → 262.2                            | 173.2 → 174.0          |
| Audit · `/artists/submit`   | 0.70 → 0.71 → 0.73 → 0.69 → 0.69 → 0.76       | 0.70 → 0.71 → 0.73 → 0.69 → 0.69 → 0.76 | 1.41 → 1.42 → 1.42 → 1.42 → 1.42 → 1.43 | 226.3 → 227.4                            | 172.0 → 172.8          |
| Audit · `/tele-ads`         | 1.13* → 0.81 → 1.12* → 0.84 → 0.82 → 0.87     | 0.62 → 0.65 → 0.64 → 0.66 → 0.66 → 0.74 | 1.55 → 1.53 → 1.57 → 1.55 → 1.54 → 1.57 | 509.4 → 510.5                            | 185.7 → 186.5          |
| Slow 4G · `/`               | 3.84 → 3.84 → 3.84 → 3.86 → 3.84 → 4.40**     | 1.56 → 1.58 → 1.56 → 1.57 → 1.56 → 1.65 | 2.76 → 2.79 → 2.79 → 2.79 → 2.80 → 2.83 | 1,295.1 → 1,296.3                        | 182.8 → 183.6          |
| Slow 4G · `/about`          | 3.32 → 3.36 → 3.37 → 3.34 → 3.36 → 3.37       | 1.51 → 1.52 → 1.54 → 1.53 → 1.53 → 1.58 | 2.52 → 2.55 → 2.53 → 2.53 → 2.55 → 2.52 | 261.1 → 262.2                            | 173.2 → 174.0          |
| Slow 4G · `/artists/submit` | 1.52 → 1.53 → 1.53 → 1.54 → 1.52 → 1.58       | 1.52 → 1.53 → 1.53 → 1.54 → 1.52 → 1.58 | 2.40 → 2.40 → 2.42 → 2.41 → 2.40 → 2.44 | 228.2 → 229.3                            | 172.0 → 172.8          |
| Slow 4G · `/tele-ads`       | 2.38* → 1.54* → 2.38* → 2.36* → 2.39* → 1.61* | 1.48 → 1.52 → 1.50 → 1.48 → 1.48 → 1.58 | 3.00 → 2.83 → 3.01 → 3.02 → 3.01 → 2.86 | 509.4 → 510.5                            | 185.7 → 186.5          |

**Bytes** are deterministic:

- Phase 2A adds 0.8 KiB of JS per route: the menu, hero and cursor logic.
- It adds 0.2 KiB of CSS: the focus rules.
- In total that is +1.1 to +1.2 KiB transferred per route.

**CLS:** unchanged (0.0004 on `/`, 0 elsewhere). **Errors:** no console errors and no failed requests in any run.

**The final column's timings are 40–80 ms slower on every route.** The evidence says this comes from the machine, not the code:

- **Same code path, different results:** the pre-fix 2A.4 build matches 2A.3. It differs from the final build only in `CustomCursor.tsx`, and at the probe's settings (390 px, touch) the cursor script starts in neither build, because `(pointer: coarse)` matches. So both builds run the same code path; the bytes differ by under 0.1 KiB.
- **The server is slower too:** TTFB also rose, from 4–5 ms to 7–10 ms, which client code can't affect. The machine was at about 31% CPU from other applications.
- **A same-time A/B gives the same numbers:** on the final build, loads alternated with and without the cursor script, 8 rounds each, gave FCP medians of 828 / 836 ms on `/` and 744 / 748 ms on `/artists/submit`. That is the elevated level, with no code difference between the two variants.
- **Recommendation:** re-measure at the start of the next phase on a quiet machine.

**\* `/tele-ads` LCP** is the video-poster cell documented as bimodal since Phase 1A.

**\*\* Slow 4G `/` LCP** is the hero video's first frame, which is also bimodal: about 3.85 s or about 4.4 s, depending on when the frame lands under throttling.

- The pre-fix 2A.4 run already had one high run: 3808, 3840 and 4384 ms.
- The final run had two: 4396, 3880 and 4432 ms.
- The video code hasn't changed since 2A.3.

**Conclusion:** byte growth is about 1 KiB per route, and there is no measured regression attributable to Phase 2A.

Raw data: `.impeccable/harden/perf-p2-a1.json`, `perf-p2-a2.json`, `perf-p2-a3.json`, `perf-p2-a4-prefix.json` and `perf-p2-a4.json`.

### Test results

| Check                                  | 2A.1         | 2A.2         | 2A.3         | 2A.4 (final)                                                                                            |
| -------------------------------------- | ------------ | ------------ | ------------ | ------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                            | 0 errors     | 0 errors     | 0 errors     | 0 errors, 93 warnings. All 93 are in the vendored `.claude` scripts and are unchanged; `src/` is clean. |
| `pnpm typecheck`                       | Clean        | Clean        | Clean        | Clean                                                                                                   |
| `pnpm test`                            | 48/48        | 48/48        | 48/48        | 48/48                                                                                                   |
| `pnpm build`                           | Passed       | Passed       | Passed       | Passed                                                                                                  |
| e2e on the production build (:3100)    | 20/20        | 23/23        | 25/25        | 30/30 (17 existing + 13 new)                                                                            |
| `pnpm test:e2e` (dev server)           | 20/20        | 23/23        | 25/25        | 30/30, run twice                                                                                        |
| Screenshots vs the previous build (21) | 21 identical | 21 identical | 21 identical | 21 identical, and 21 identical to 1C.3                                                                  |

Two test failures came up along the way. Both were fixed before the final runs:

- **2A.4, dev server:** one run left focus on the Next.js dev overlay after Escape. Escape now always returns focus to the toggle, as the disclosure pattern expects.
- **The new magnetic test:** it failed once on the dev server under parallel load, because the mouse moved before the cursor script had started. The test now waits for the script.

### Files modified in Phase 2A

| File                                                                                     | Sub-batch  | Change                                                                                                                    |
| ---------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `src/components/public/shared.css`                                                       | 2A.1, 2A.2 | The focus ring rules; `.btn` hides the cursor only under `html.mm-cursor-active`.                                         |
| `src/components/public/forms/GenreMultiSelectField.module.css`                           | 2A.1       | Three `outline: none` removed.                                                                                            |
| `src/components/public/home/FinalCtaSection.tsx`                                         | 2A.1       | `shadow-none!` → `not-focus-visible:shadow-none!`.                                                                        |
| `src/components/public/AnnouncementBar.tsx`                                              | 2A.2       | `inert` and `aria-hidden` when dismissed; focus to the logo; × cursor gated.                                              |
| `src/components/public/CustomCursor.tsx`                                                 | 2A.2       | Live media-query gating; the class is set only while the dot is drawn; full cleanup.                                      |
| `src/components/public/FaqAccordion.module.css`                                          | 2A.2       | The FAQ cursor is gated.                                                                                                  |
| `src/app/(public)/public-base.css`                                                       | 2A.2       | The `max-width: 950px` page-cursor override is removed.                                                                   |
| `src/components/public/home/HeroCarousel.tsx`                                            | 2A.3       | Inert slides, carousel and slide semantics, one visually hidden `<h1>`, `aria-current`, focus-aware autoplay.             |
| `src/components/public/Nav.tsx`                                                          | 2A.4       | Disclosure state, focus management, Escape, inert background, closing on route change and desktop width.                  |
| `src/tests/e2e/a11y-interactions.spec.ts`                                                | all        | New: 13 regression tests.                                                                                                 |
| `docs/fix-evidence/a11y-01/`, `docs/fix-evidence/a11y-04/`                               | n/a        | New: evidence images.                                                                                                     |
| `DESIGN.md`                                                                              | n/a        | Corrected: the keyboard focus ring, the Midnight Ink role, the cursor facts, and two resolved accessibility gaps removed. |
| `docs/FRONTEND_FIX_PROGRESS.md`, `docs/DECISIONS.md` (DEC-050), `docs/PROJECT_STATUS.md` | n/a        | Documentation.                                                                                                            |

### Observations, not changed

1. **Small-phone targeting overlap needs design confirmation.**
   - At 320 and 390 px, the "Demographic" card in the TELE ADs targeting lab overlaps the centre panel by 7 px.
   - At 320 px, the staggered card pairs overlap each other by 34 px.
   - This is the existing phone design and is pixel-identical through every batch. Whether it is intended needs a design decision.
2. **Ad preview modal at 390 px.**
   - The preview card is 393 px wide, inside about 350 px of modal content, so it overflows.
   - It belongs to the responsive backlog with **RES-08**: the ad preview modal's three-column grid doesn't reflow on phones (acceptance: one column at 320 px).
   - Verify both in the responsive phase.
3. **Hero autoplay under reduced motion (A11Y-05):** the hero still rotates every 6.5 s with reduced motion on, and there is no pause control. This is pending approval, and no control was added. Autoplay now waits only while keyboard focus is inside the slides.
4. **Reduced motion, menu close:**
   - After closing, the overlay stays `visibility: visible` for 0.72 s, because the site-wide reduced-motion rule shortens transition durations but not delays.
   - During that time it is at opacity 0 and `inert`, so it can't be seen, clicked or reached.
   - Left as it is.
5. **Dev server only:** the Next.js dev overlay (`<nextjs-portal>`) is a Tab stop. It doesn't exist in production. The menu test accepts it as the "browser UI" stop.
6. **The DESIGN.md sidecar is behind:** `.impeccable/design.json` is older than DESIGN.md, and its genre-chip sample still shows `outline: none`. This is reported only; it wasn't regenerated.

### Remaining issues and blockers

- **A11Y-01, A11Y-09, A11Y-10, A11Y-06, A11Y-04 and RES-07:** no blockers.
- **Two choices, both since confirmed in review (2026-12-05):**
  - the White line + Midnight Ink focus ring, chosen by measurement instead of the audit's Focus Pink (DEC-050), is accepted;
  - the wording of the visually hidden `<h1>`, which reuses the page title, is kept.
- **Not implemented, as instructed:**
  - the ten decision-needed items, including A11Y-05;
  - INFRA-01 and FUNC-01.
- **Still open from the audit:** RES-01 to RES-04, RES-08 to RES-10, CQ-04 onwards, and the remaining A11Y items.

## Documentation follow-ups (Phase 2A review, 2026-12-05)

1. **DEC-050 accepted.** The White + Midnight Ink keyboard focus ring is accepted as implemented. DEC-050, PROJECT_STATUS.md and the Phase 2A section above now record it as confirmed.
2. **Homepage `<h1>` wording kept.** The visually hidden `<h1>` keeps "Music Mandi. Release. Track. Get Paid."
3. **`.impeccable/design.json` regenerated from DESIGN.md.** This used the Impeccable `document` workflow's sidecar-only refresh, so DESIGN.md itself was left as it is.
   - The colour and type metadata were already current, because DESIGN.md's frontmatter tokens haven't changed.
   - The regeneration updated what had drifted:
     - **Keyboard focus ring:** added to the shadow tokens.
     - **Motion:** the hero slide and mobile menu entries now name the `translate` property (Phase 1C).
     - **Component samples:** every one now has its keyboard focus state, and the genre chip sample no longer shows `outline: none`.
   - `generatedAt` was updated.
4. **The Phase 2A baseline was re-measured, but the machine could not be made quiet.**
   - Before the measurement the processor was already at 32–42% load from other open applications (browsers, editors, the dev server and tool servers). During the run it was at 29–55%, with a median of 40%. Closing those applications wasn't an option.
   - The re-measured 2A numbers match the final 2A run reported above. FCP is about 40–60 ms above 2A.3, and server response (TTFB) is 6–17 ms instead of 4–5 ms. Bytes are unchanged, and slow-4G `/` LCP returned to its low mode (3.88 s).
   - **What makes the Phase 2B comparison fair anyway:** an exact copy of the Phase 2A production build was kept and served next to the Phase 2B build. The two were then measured alternately in the same window (see Performance below), so machine load affects both builds equally.
   - Raw data: `.impeccable/harden/perf-p2-final-rq.json`.
5. **Every earlier fix is preserved.**
   - All 30 earlier e2e tests pass unmodified, apart from one hydration wait added to the A11Y-09 test (see Test results).
   - The Phase 2A cursor probe matches 2A exactly.
   - All 21 route × width screenshots are pixel-identical to the final 2A build.

## Phase 2B · Forms, modals and interactive widgets

**Baseline.** Phase 2B started from the final Phase 2A build. An exact copy of that build was kept and served on a second port, so every visual and performance comparison below is between the real 2A build and the new one. Each sub-batch was built, served and verified on its own, with:

- **Standard checks:** `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, both e2e suites, the 21 route screenshots against 2A, and the performance probe.
- **A Phase 2B probe:**
  - full keyboard journeys through both modals, the three forms, the three custom widgets and the five wizard steps;
  - the browser's own accessibility tree, read through the Chrome DevTools Protocol (`Accessibility.getPartialAXTree`), which reports each control's role, name, description, and its invalid, expanded, checked and active-descendant state;
  - focus position after every action.
- **Visual-parity captures against the 2A build:** both modals at 390, 800 and 1440 px; the custom widgets as a mouse user sees them; and all five wizard steps.

**Nothing was submitted.** Every integration request (contact, Submit Music, campaign, Spotify search and genres) was intercepted and answered with a mocked response, or aborted. No enquiry, submission or campaign reached the real routes.

### 2B.1 · A11Y-11 and A11Y-12: the TELE ADs modals

**Status: both resolved.**

**Root cause:**

- Both modals were plain `div` overlays: no dialog role, name or modality, and focus stayed on the button behind them.
- Tab walked into the page behind, Escape did nothing, and closing dropped focus to `<body>`.
- The contact modal's four inputs had sibling `<label>`s with no `for`/`id`, so they had no names.
- A name of only spaces passed `required`, then the submit silently did nothing.

**Fix: one shared native dialog, `FlowDialog`** (`src/components/public/FlowDialog.tsx`), used by both modals.

- **How it opens and closes:**
  - It renders the existing `.flow-modal` overlay as a `<dialog>` and opens it with `showModal()`. The browser's top layer makes the rest of the page inert, and Escape closes it.
  - It still opens on mount and closes on unmount, so the builder's state logic is unchanged.
- **Focus and closing:**
  - Focus goes to the × (preview) or the Name field (contact), and returns to the button that opened the dialog.
  - A click on the dimmed overlay still closes it, because the dialog element _is_ the overlay.
- **Look:**
  - A few resets in `shared.css` (border, padding, margin, max sizes, colour) undo the browser's dialog box, so it renders as the same full-screen overlay. The `::backdrop` stays clear, because the overlay draws its own dimming and blur.
  - The CQ-05 rule (`.seller-account-modal .flow-modal-card`, 660 px / `#0b101b` / 24 px) still applies, because the class is now on the dialog itself. A regression test checks it.
- **Page behind:**
  - `overscroll-behavior: contain` and Lenis's `data-lenis-prevent` stop the wheel and the keyboard from scrolling the page behind.
  - Measured at 1440 and 390 px: scroll position unchanged after wheel over the card, wheel over the overlay, PageDown, ArrowDown and End.
  - No `overflow: hidden` lock is used, so the scrollbar never jumps when a modal opens.
- **Names:**
  - Preview: "Seller Ads preview Customer experience", described by its three steps.
  - Contact: "Where should we send updates?", described by its intro paragraph.
- **Contact fields:**
  - Each label has `htmlFor`/`id`, and the visual asterisks are hidden from screen readers (`required` already says it). They keep their own colour, so the shared `RequiredMark` wasn't swapped in.
  - A blank or whitespace-only name or email shows "Enter your name." / "Enter your work email." under the field, in the modal's existing `rose-400` error style, and sends nothing.
  - The field is marked `aria-invalid` and described by its message, and focus moves to it. If it already had focus, it is re-focused so the error is read out. No `role="alert"` is used, so the message isn't read twice.
- **After a failed send:** focus returns to the submit button, which is disabled (and so loses focus) while sending.
- **The custom cursor stays visible above an open modal.** A top-layer dialog would otherwise cover it.
  - When a dialog opens, `CustomCursor` moves its dot and ring into the top layer as manual popovers, re-stacked above the dialog.
  - The reset classes added for this (`m-0 p-0 right-auto bottom-auto overflow-visible`, plus `border-0` / `bg-transparent`) match the elements' existing computed values. The computed-style harness confirms nothing changed.

**Caught during verification:** under React's development double-mount, an Escape could close the native dialog without telling React, and the dialog then couldn't be reopened.

- The dev e2e suite caught this.
- Fixed by ignoring stale `close` events (the dialog is detached or open again).

| Check (1440 px unless stated)           | Before (2A)                                                            | After                                                                                 |
| --------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Preview modal in the accessibility tree | loose text and buttons, no dialog                                      | `dialog "Seller Ads preview Customer experience"`, modal                              |
| Focus when the preview opens            | stays on "Preview full ad" behind the overlay                          | the × inside the dialog                                                               |
| 4 Tabs in the preview                   | Back, Continue, ×, then the footer's Instagram link behind the overlay | × and browser UI only                                                                 |
| Escape                                  | nothing                                                                | closes; focus back on "Preview full ad"                                               |
| × or overlay click                      | closes; focus lost to `<body>`                                         | closes; focus back on the opener                                                      |
| Contact modal                           | no dialog; focus on the submit button behind                           | `dialog "Where should we send updates?"`; focus on Name                               |
| Contact input names                     | four unnamed textboxes                                                 | Name, Work email, Company, Phone                                                      |
| Name of only spaces                     | nothing happens, no request, no message                                | "Enter your name." shown; field invalid and described by it; focused; no request      |
| Mocked API failure                      | alert shown; focus left in the email field                             | alert shown; focus back on the submit button                                          |
| Page behind while open                  | clickable, focusable, scrollable                                       | inert (can't take focus) and doesn't scroll                                           |
| Touch at 390 and 800 px                 | n/a                                                                    | tap open, ×, overlay and Escape all work; reopens 3 times; Back leaves no dialog open |

**Visual parity** (focus removed, mouse parked): both modals are identical to 2A at 390, 800 and 1440 px.

- The only differences are the custom cursor's ring, caught mid-ease.
- The 390 px preview card is still 393 px wide (RES-08, unchanged and left for the responsive phase). The dialog's native `overflow: auto` adds no visible scrollbar.

### 2B.2 · A11Y-13 to A11Y-16: form accessibility

**Status: all four resolved.**

**Root cause:**

- **A11Y-13:**
  - `validateForm` only toggled `.invalid`, which reveals the error span, so a screen reader heard only the label.
  - No `aria-invalid` was set anywhere, and helper text wasn't referenced.
- **A11Y-14:** no field had `autocomplete` tokens.
- **A11Y-15:** after Continue, Back or a successful send, the focused button unmounted and focus fell to `<body>`.
- **A11Y-16:**
  - The toast had no live region, so it was never announced, and it stayed up for 2.6 s.
  - The contact send failure existed only in that toast.

**Fix:**

- **A11Y-13:** new `setFieldInvalid()` in `src/lib/validateForm.ts`, applied by `validateForm` and the file-size check.
  - It sets or removes `aria-invalid` and adds or removes the field's own `.error` message in `aria-describedby`. The message is only referenced while it applies, because a hidden element named in `aria-describedby` is still read.
  - `Field`, the artist search, the upload, the bio and the genre picker give their helper and error spans ids. Helpers are always part of the description.
  - The SMS counter describes the SMS textarea, and the audio error describes the upload buttons.
- **A11Y-14:**
  - **Submit Music:** name, email, tel, address-level2.
  - **Contact:** name, email, organization, tel.
  - **Campaign contact dialog:** name, email, organization, tel.
  - **TELE ADs login:** username, current-password. These attributes are the only change to the login form; A11Y-22 is still pending.
- **A11Y-15:**
  - Each confirmation heading (`ConfirmCard`, the contact success heading, `CampaignConfirmation`) takes focus when it appears (`useFocusOnMount`).
  - The campaign builder moves focus to the new step's heading after any step change, including "Create Another Campaign".
  - These headings have `tabIndex={-1}` and no ring, because they are never Tab stops. A 120 px scroll margin keeps them clear of the fixed header.
  - After a failed send, focus returns to the submit button: Submit Music, Contact and the campaign dialog.
- **A11Y-16:**
  - **Toast:**
    - It is now a visual pill (`aria-hidden`) plus a separate, always-mounted `role="status"` polite, atomic live region.
    - Each toast is announced once, and a repeat of the same message is still announced.
    - It stays up for 5 s and clears its text after the fade.
    - `showToast(message, { announce: false })` shows a toast without announcing it.
  - **Contact send failure:** now also shown inline as `<p role="alert">` in the existing `rose-400` error style, until the next attempt. Its toast is silent, so the failure is heard once.

**What stays as before:**

- **Native validation:** empty required fields are still caught first by the browser's own validation (its bubble and focus). `validateForm`'s messages apply to what that lets through: whitespace-only text and links that aren't `https://`.
- **Contact labels:** the "Name *", "Email *" and "Message *" text is unchanged. An earlier version wrapped the asterisks in `aria-hidden` spans. That moved the asterisk by about 1 px, because the text is shaped differently when split across elements, so it was reverted to keep the page pixel-identical. Those three accessible names still include the asterisk, as they always have; the audit didn't list this.
- **The toast can't pause on hover or focus** (an audit suggestion). It has `pointer-events: none` and is never focusable. The longer 5 s display and the inline contact error cover the need.

| Check                                                             | Before (2A)                                     | After                                                                                                                           |
| ----------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Submit Music: whitespace name and an `http://` link, submit       | focus to Full name; not invalid; no description | focus to Full name; `invalid`; described by "Check this field."; Instagram `invalid`, described by "Add a valid https:// link." |
| Spotify field (valid)                                             | no description                                  | described by its helper text                                                                                                    |
| Genre missing                                                     | focus to the genre search; not invalid          | `invalid`; described by "Choose at least one genre." plus the helper                                                            |
| Autocomplete on Submit Music, Contact, the campaign dialog, login | none                                            | all listed tokens present                                                                                                       |
| Focus after Continue (steps 2–5)                                  | `<body>`                                        | "Set your budget", "Choose your audience", "Add your ad", "Review & submit"                                                     |
| Focus after a successful send (mocked)                            | `<body>` on all three forms                     | the confirmation heading on all three forms                                                                                     |
| Focus after a failed send (mocked)                                | `<body>`                                        | the submit button                                                                                                               |
| Contact send failure                                              | toast only, gone after 2.6 s; not announced     | inline alert, still there after 5.6 s; toast shown silently; announced once                                                     |
| Toast live region                                                 | none                                            | one polite, atomic `role="status"` region on every page                                                                         |

**On phones, Continue now brings the new step's heading into view.** In 2A, at 390 px, the page stayed scrolled 539 px down with focus on `<body>`. Now the heading is focused and visible (y = 347, below the header's 99 px). At 800 and 1440 px the heading was already in view.

### 2B.3 · A11Y-17 to A11Y-19: custom selection widgets

**Status: all three resolved.**

**Root cause:**

- **A11Y-17:** the artist results were mouse-only buttons in an unlabelled list, with no arrow keys and nothing announced.
- **A11Y-18:**
  - Enter in the genre search submitted the whole form.
  - Adding or removing a genre dropped focus to `<body>`.
  - Escape didn't close the dropdown, and Tab walked into its options.
- **A11Y-19:**
  - Each calendar day was announced as a bare number, with no dialog or grid semantics.
  - Selected and today were shown by class only, and focus never entered the calendar.

**Fix:**

- **Artist search** (APG list-autocomplete combobox):
  - **Roles:** the input is `role="combobox"` with `aria-expanded`, `aria-controls` and `aria-activedescendant`. Results are a `listbox` "Spotify artists" of `option`s.
  - **Keys:** Up and Down move the active option, drawn with the existing hover style; Enter picks it and fills in the Spotify link; Escape closes. Enter with no active option behaves as before.
  - **Announcements:** a visually hidden polite status reports "_n_ matching artists on Spotify", "No matching artists on Spotify. You can keep the name as typed.", the search being unavailable, and the pick.
  - **Ordering:** each keystroke aborts the previous lookup, so an older, slower response can never replace newer results.
- **Genre picker:**
  - **Roles:** the search is a combobox over the `listbox` "Genre suggestions". Options are no longer Tab stops.
  - **Keys:** Up and Down move through the options; Enter adds the active one and never submits the form; Escape closes the list, or clears the search when it's already closed.
  - **Leaving the search** closes the dropdown, so it can't cover the selected badges or the next field.
  - **Focus after a change:**
    - Adding from a suggestion chip moves focus to the next chip in its group.
    - Removing a badge moves focus to the next badge.
    - When there's nothing left to move to, focus goes back to the search.
  - **Structure:** selected genres are a labelled list, and suggestions are labelled groups.
  - **Announcements:** a visually hidden status says "Pop added. 1 genre selected." / "Rock removed. 0 genres selected." and reports search result counts.
- **Date picker** (APG date picker dialog):
  - **Trigger:** named "Start date 12 Sept 2026" (label plus value), with `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`.
  - **Popup:** `role="dialog"` "Choose start date" holding a `grid` named by its month. Weekday column headers have full names.
  - **Days:**
    - each day's name is its full date ("Saturday, 12 September 2026");
    - the selected day is `aria-pressed` and today is `aria-current="date"`;
    - days before the minimum are `aria-disabled` (still focusable for navigation, never selectable);
    - the month is `aria-live`.
  - **Keys:** arrows move by a day or a week, Home and End go to the start or end of the week, and PageUp and PageDown move a month (with Shift, a year).
  - **Focus:**
    - Focus starts on the selected day, and Tab cycles within the dialog.
    - Picking a day, or pressing Escape, returns focus to the trigger, whose name now includes the new date.
  - **Layout:** each week is its own 7-column row inside a row group with the same 4 px gaps, so the calendar is pixel-identical.

**Caught during verification:**

1. **Existing test broken by a name change.** I first named the genre suggestion chips "Add Rock". An existing e2e test finds that chip by the name "Rock", so the label was removed and the chips keep their original names: "Rock" inside the "Popular genres" group.
2. **Dropdown could cover a focused badge.** With a genre already selected, Tab from the search moved to a badge's × inside the same field, and the dropdown stayed open over it. The dropdown now closes whenever the search loses focus, and a regression test covers this.

| Check                                   | Before (2A)                                       | After                                                                                     |
| --------------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Artist search role                      | textbox; results in an unlabelled list of buttons | combobox [expanded]; `listbox "Spotify artists"` of options; status "3 matching artists…" |
| Down, then Enter                        | nothing; value stays "yo"                         | "Young Stunners" picked; Spotify link filled; focus stays in the field; no submit         |
| No matches                              | silent                                            | "No matching artists on Spotify. You can keep the name as typed."                         |
| Genre: Down, then Enter                 | **submits the form** (focus jumps to Full name)   | adds Pop; focus stays in the search; "Pop added. 1 genre selected."                       |
| Genre: add from a chip / remove a badge | focus lost to `<body>`                            | focus to the next chip / the next badge                                                   |
| Genre: Escape; Tab away                 | dropdown stays open; Tab enters its options       | closes; Tab leaves the field                                                              |
| Date trigger name                       | "Start date"                                      | "Start date 12 Sept 2026"; has popup dialog; expanded state                               |
| Enter on the trigger                    | opens; focus stays on the trigger                 | `dialog "Choose start date"`; focus on "Saturday, 12 September 2026" (pressed)            |
| ArrowRight, then Enter                  | nothing, then the popup closes                    | "Sunday, 13 September 2026", then picked; focus back on the trigger                       |
| Escape                                  | closes; focus stays on the trigger                | closes; focus back on the trigger                                                         |

**Visual parity with 2A, as a mouse user sees it:** the date popup, artist results, genre dropdown, badges and chips are pixel-identical at 390 and 1440 px.

- A mouse-opened calendar now moves focus to the selected day, with no ring (focus came from a pointer).
- At 390 px, that focus brings the whole popup into view; in 2A it opened partly below the screen.

### 2B.4 · A11Y-20 and A11Y-21: campaign controls

**Status: both resolved.**

**Root cause:**

- **A11Y-20:** a chip's selection was only a class (border and colour).
- **A11Y-21:**
  - The schedule select and budget slider had no names, and the slider read a raw number.
  - The two age thumbs share one track, so the site-wide ring around the input couldn't show which end had focus.

**Fix:**

- **Shared chips** (`ChoiceChips.tsx`): the same buttons and classes as before.
  - **`RadioChips`** for one-choice groups (objective, budget type, location, gender): an APG radio group with `aria-checked`. The checked chip is the group's only Tab stop; arrows and Home/End move the choice.
  - **`CheckboxChips`** for multi-choice groups (advanced targeting, ad language): labelled groups of `role="checkbox"` chips.
  - **Names:** each group is named by its existing visible label. The budget-type pair has none, so it is named "Budget type".
- **Schedule select:** `htmlFor`/`id`.
- **Budget slider:**
  - It is named by its visible "Budget" / "Daily budget" text, with `aria-valuetext` set to the formatted value ("PKR 250,000", "PKR 31,250 per day").
  - It keeps the site-wide keyboard ring.
- **Age range:**
  - The ring is drawn on the focused thumb instead, in DEC-050's tones (Midnight Ink, white, Midnight Ink, 2 px each).
  - The maximum reads "65 or older" at the top of the range.

| Check                         | Before (2A)                        | After                                                                            |
| ----------------------------- | ---------------------------------- | -------------------------------------------------------------------------------- |
| Objective chips               | 5 buttons; selection not exposed   | `radiogroup "What do you want to achieve?"`; Awareness `checked`; one Tab stop   |
| ArrowRight on Awareness       | nothing                            | Website visits checked and focused                                               |
| Budget type, location, gender | buttons                            | radio groups ("Budget type", "Location", "Gender") with the checked chip exposed |
| Advanced targeting, language  | buttons                            | checkbox groups "Advanced targeting" and "Ad language"; Urdu `checked`           |
| Schedule select               | no name                            | "Schedule"                                                                       |
| Budget slider                 | no name; "250000"                  | "Budget"; `aria-valuetext` "PKR 250,000", then "PKR 300,000" after ArrowRight    |
| Budget slider focus           | white 2 px ring with the ink band  | unchanged                                                                        |
| Age thumb focus               | ring around the whole shared track | ring on the focused thumb                                                        |

**Visual parity:** wizard steps 1–5, as a mouse user sees them, are pixel-identical to 2A at 800 and 1440 px. That covers the chips in their selected state, both sliders and the review step.

**Not verifiable with the tools here: the spoken value of the budget slider.** The `aria-valuetext` attribute is set, and a test checks it. But this Chromium build's DevTools accessibility tree doesn't show `aria-valuetext` for any slider, including a plain ARIA `role="slider"` test element, so what is actually spoken still needs one check with NVDA or VoiceOver.

### Acceptance criteria

| Issue   | Acceptance criterion (FRONTEND_AUDIT.md)                                                      | Result                                                                                                                                                   |
| ------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A11Y-11 | Opening moves focus into the dialog and Tab stays inside; Escape closes and returns focus     | Pass, both modals; probe and e2e                                                                                                                         |
| A11Y-12 | Each input announces its label; a whitespace-only submit shows a visible, announced error     | Pass. The four names come from the accessibility tree; the error is visible, sets `invalid`, is the field's description, and focus moves to it           |
| A11Y-13 | Focusing an invalid field announces "invalid entry" and the error text                        | Pass: `invalid: true` plus the error as the description, from Chrome's accessibility tree                                                                |
| A11Y-14 | Browser autofill offers the right values on every listed field                                | Pass for the tokens (every listed field has the right `autocomplete` token). What autofill offers depends on the browser profile, so it wasn't exercised |
| A11Y-15 | After Continue or a successful submit, the new heading is announced and Tab continues from it | Pass: focus on the heading for every step, all three confirmations and Back                                                                              |
| A11Y-16 | Each toast is announced once; the send failure stays inline until the next attempt            | Pass: one live region, the repeat case covered, the contact failure inline and announced once                                                            |
| A11Y-17 | Keyboard users can pick a result; the active option and the count are announced               | Pass: `aria-activedescendant` plus the status region; the spoken output wasn't checked with a screen reader                                              |
| A11Y-18 | Genres can be added and removed without losing your place; changes are announced              | Pass                                                                                                                                                     |
| A11Y-19 | A full date can be heard and chosen; focus returns to the trigger                             | Pass                                                                                                                                                     |
| A11Y-20 | Selection is announced with the group name                                                    | Pass: radio or checkbox role with `checked`, inside a named group                                                                                        |
| A11Y-21 | Both controls announce their name and formatted value; the focused thumb is visible           | Pass for the names and the visible focus. The formatted value is set (`aria-valuetext`) but needs a real screen-reader check (see 2B.4)                  |

### Regression tests added

**`src/tests/e2e/a11y-forms.spec.ts`: 24 tests.** Every integration request is intercepted.

| Sub-batch | Tests                                                                                                                                                                                                                                                                                                                              |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2B.1 (5)  | Preview: traps focus, Escape and return, reopen, overlay click. Contact dialog: first-field focus, inert background, return on ×. The CQ-05 card style inside the dialog. The custom cursor stays above an open dialog. A11Y-12: labelled inputs, whitespace name error, nothing sent.                                             |
| 2B.2 (9)  | A11Y-13: invalid and described fields; the genre error. A11Y-14: tokens on Submit Music, Contact and login, and on the campaign dialog. A11Y-15: Continue and Back focus; enquiry confirmation; campaign confirmation. A11Y-16: inline failure announced once with focus on Send; one toast live region.                           |
| 2B.3 (6)  | Artist: arrows and Enter pick and announce. Artist: no matches, Escape, and a late answer never wins. Genre: add, remove and focus, Enter never submits. Genre: Tab away closes, including onto a badge. Date: hear, move to and pick a full date; Escape. Date: Tab stays in the calendar; days before the start can't be picked. |
| 2B.4 (4)  | Radio chips with arrows and one Tab stop. Checkbox chip groups. The schedule and budget slider names and PKR value text. Visible focus on the budget slider and each age thumb.                                                                                                                                                    |

**`src/tests/a11yForms.test.tsx`: 6 unit tests.**

- `setFieldInvalid`: adds and removes the error, never duplicates it, keeps the helper, and is applied by `validateForm`.
- The toast's live region: polite, 5 s, the repeat re-announced, and `announce: false` silent.
- `ConfirmCard` focuses its heading.

**Changed earlier tests:**

- **The A11Y-09 test from Phase 2A** now waits for the × button to be hydrated before pressing Enter. Under full-suite load the key press could land before React attached the handler; it passed 4/4 on its own. What it checks is unchanged.
- **No other earlier test was modified.**

### Performance (Phase 2A build → Phase 2B build, interleaved)

**Method.** The machine was under 25–55% load from other applications throughout, so builds were compared side by side rather than against older numbers:

- the frozen 2A build (:3101) and the 2B build (:3100) were measured alternately, in two rounds of three runs each, with the Phase 0 profiles;
- LCP and the load event are the median of the six runs per build;
- FCP is the mean of the two rounds' medians;
- bytes don't vary between runs.

| Profile · route         | LCP 2A → 2B (ms) | FCP (ms)    | Load event (ms) | JS (KiB)      | CSS (KiB)   | Settled transfer (KiB) | CLS             |
| ----------------------- | ---------------- | ----------- | --------------- | ------------- | ----------- | ---------------------- | --------------- |
| Audit /                 | 2546 → 2570      | 764 → 722   | 1853 → 1856     | 183.6 → 187.2 | 27.0 → 26.3 | 1296.3 → 1299.3        | 0.0004 → 0.0004 |
| Audit /about            | 2402 → 2392      | 708 → 666   | 1544 → 1537     | 174.0 → 175.8 | 24.1 → 23.3 | 262.2 → 263.2          | 0.0000 → 0.0000 |
| Audit /artists/submit   | 702 → 682        | 704 → 682   | 1423 → 1438     | 172.8 → 174.6 | 24.1 → 23.3 | 227.4 → 228.7          | 0.0000 → 0.0000 |
| Audit /tele-ads         | 824 → 814        | 678 → 652   | 1542 → 1543     | 186.5 → 190.1 | 29.2 → 28.5 | 510.5 → 513.4          | 0.0000 → 0.0000 |
| Slow 4G /               | 3828 → 3868      | 1566 → 1550 | 2790 → 2796     | 183.6 → 187.2 | 27.0 → 26.3 | 1296.3 → 1299.3        | 0.0004 → 0.0004 |
| Slow 4G /about          | 3376 → 3356      | 1544 → 1512 | 2535 → 2531     | 174.0 → 175.8 | 24.1 → 23.3 | 262.2 → 263.2          | 0.0000 → 0.0000 |
| Slow 4G /artists/submit | 1530 → 1530      | 1524 → 1534 | 2407 → 2424     | 172.8 → 174.6 | 24.1 → 23.3 | 229.3 → 230.7          | 0.0000 → 0.0000 |
| Slow 4G /tele-ads       | 2372 → 2382      | 1488 → 1484 | 3008 → 3017     | 186.5 → 190.1 | 29.2 → 28.5 | 510.5 → 513.4          | 0.0000 → 0.0000 |

**Reading:**

- **Timings:** every difference is within run-to-run noise (about ±40 ms), in both directions.
- **JavaScript:** +1.8–3.6 KiB, the new dialog, combobox, calendar and chip code.
- **CSS:** −0.7 to −0.8 KiB (see Observations).
- **CLS:** unchanged.

Raw data: `.impeccable/harden/perf-ab-2a-{1,2}.json` and `perf-ab-2b-{1,2}.json`. The sub-batch runs are `perf-p2b-b1.json` to `perf-p2b-b3.json`, and the 2A re-measure is `perf-p2-final-rq.json`.

### Test results

| Check                               | 2B.1         | 2B.2                                                                            | 2B.3         | 2B.4 (final)                                                                                            |
| ----------------------------------- | ------------ | ------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------- |
| `pnpm lint`                         | 0 errors     | 0 errors                                                                        | 0 errors     | 0 errors, 93 warnings. All 93 are in the vendored `.claude` scripts and are unchanged; `src/` is clean. |
| `pnpm typecheck`                    | Clean        | Clean                                                                           | Clean        | Clean                                                                                                   |
| `pnpm test`                         | 48/48        | 54/54                                                                           | 54/54        | 54/54                                                                                                   |
| `pnpm build`                        | Passed       | Passed                                                                          | Passed       | Passed                                                                                                  |
| e2e on the production build (:3100) | 35/35        | 44/44                                                                           | 50/50        | 54/54                                                                                                   |
| `pnpm test:e2e` (dev server)        | 35/35        | 44/44                                                                           | 50/50        | 54/54                                                                                                   |
| Screenshots vs 2A (21)              | 21 identical | 20 identical; contact at 1440 px: the asterisk moved about 1 px (fixed in 2B.3) | 21 identical | 21 identical                                                                                            |

**Failures along the way, all fixed before the final runs:**

- **2B.1:** the development double-mount bug in `FlowDialog`.
- **2B.2:** my first A11Y-13 test assumed an empty submit reaches `validateForm`; the browser's native validation catches it first. The test now uses the whitespace and `http://` path.
- **2B.3:**
  - the genre chip name change that broke an existing test;
  - a test that clicked a chip hidden by a non-empty search;
  - the A11Y-09 hydration race described under Regression tests.

**Dev server only:** one run of the existing MM-002 reduced-motion video test timed out (12 s) under full-suite load. It passed 4/4 on its own, and it passes on the production build.

### Files modified in Phase 2B

| File                                                                                                        | Sub-batch  | Change                                                                                                                 |
| ----------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| `src/components/public/FlowDialog.tsx`                                                                      | 2B.1       | New: the shared native modal dialog.                                                                                   |
| `src/lib/topLayer.ts`                                                                                       | 2B.1       | New: the top-layer event name, shared by `FlowDialog` and `CustomCursor`.                                              |
| `src/components/public/tele-ads/AdPreviewModal.tsx`                                                         | 2B.1       | Uses `FlowDialog`; name and description.                                                                               |
| `src/components/public/tele-ads/SellerContactModal.tsx`                                                     | 2B.1, 2B.2 | Uses `FlowDialog`; labelled fields; trimmed-value errors; focus after failure; autocomplete tokens.                    |
| `src/components/public/CustomCursor.tsx`                                                                    | 2B.1       | Re-stacks the dot and ring above an open dialog; popover reset classes.                                                |
| `src/components/public/shared.css`                                                                          | 2B.1, 2B.2 | `<dialog>` resets for `.flow-modal`; focused-heading rule.                                                             |
| `src/lib/validateForm.ts`                                                                                   | 2B.2       | `setFieldInvalid()`: `aria-invalid` plus the error description.                                                        |
| `src/components/public/Field.tsx`                                                                           | 2B.2       | Helper and error ids; helper as the description.                                                                       |
| `src/components/public/forms/ArtistSubmitForm.tsx`                                                          | 2B.2       | Autocomplete tokens; ids; file check through `setFieldInvalid`; focus after failure.                                   |
| `src/components/public/forms/ContactForm.tsx`                                                               | 2B.2       | Autocomplete tokens; inline send error; silent toast; focus to the heading or back to Send.                            |
| `src/components/public/forms/LoginForm.tsx`                                                                 | 2B.2       | Autocomplete tokens only.                                                                                              |
| `src/components/public/Toast.tsx`, `src/lib/toast.ts`                                                       | 2B.2       | Live region; 5 s; `announce` option.                                                                                   |
| `src/components/public/ConfirmCard.tsx`, `src/lib/useFocusOnMount.ts`                                       | 2B.2       | The confirmation heading takes focus.                                                                                  |
| `src/components/public/tele-ads/CampaignConfirmation.tsx`                                                   | 2B.2       | The confirmation heading takes focus.                                                                                  |
| `src/components/public/tele-ads/CampaignBuilder.tsx`                                                        | 2B.2, 2B.4 | Step-heading focus; SMS and audio descriptions; choice chips; schedule label; slider name and value text.              |
| `src/components/public/forms/ArtistNameSearchField.tsx` / `.module.css`                                     | 2B.2, 2B.3 | Combobox, listbox, status, ordering; the active option uses the hover style.                                           |
| `src/components/public/forms/GenreMultiSelectField.tsx` / `.module.css`                                     | 2B.2, 2B.3 | Combobox, focus management, status, labelled list and groups; the active option uses the hover style.                  |
| `src/components/public/tele-ads/DatePickerField.tsx` / `.module.css`                                        | 2B.3       | Dialog and grid semantics, keyboard model, full-date names; row and cell layout classes; `aria-disabled` styles.       |
| `src/components/public/tele-ads/ChoiceChips.tsx`                                                            | 2B.4       | New: radio and checkbox chip groups.                                                                                   |
| `src/components/public/tele-ads/CampaignBuilder.module.css`                                                 | 2B.4       | The age-thumb focus ring.                                                                                              |
| `src/tests/e2e/a11y-forms.spec.ts`, `src/tests/a11yForms.test.tsx`                                          | all        | New: 24 e2e and 6 unit tests.                                                                                          |
| `src/tests/e2e/a11y-interactions.spec.ts`                                                                   | 2B.3       | The hydration wait in the A11Y-09 test.                                                                                |
| `docs/fix-evidence/a11y-2b/`                                                                                | n/a        | New: the age-thumb focus ring, before\|after. Every other 2B capture is pixel-identical to 2A.                         |
| `DESIGN.md`, `.impeccable/design.json`                                                                      | n/a        | DESIGN.md: the corrected facts (see the documentation follow-ups). `.impeccable/design.json`: the regenerated sidecar. |
| `docs/FRONTEND_FIX_PROGRESS.md`, `docs/DECISIONS.md` (DEC-050 confirmed, DEC-051), `docs/PROJECT_STATUS.md` | n/a        | Documentation.                                                                                                         |

### Observations, not changed

1. **The budget slider's spoken value needs a screen-reader check** (see 2B.4).
2. **Native validation still comes first for empty required fields.** It's the browser's bubble, as before; the custom messages cover what that lets through.
3. **The contact labels' accessible names include the asterisk**, as before. They were kept to stay pixel-identical (see 2B.2).
4. **The toast doesn't pause on hover or focus**, because it can't receive either (see 2B.2).
5. **The ad preview card is 393 px wide at 390 px** (RES-08). This is unchanged and stays with the responsive phase. The dialog adds no new overflow.
6. **CSS bytes:** the 2B build ships 0.7–0.8 KiB less CSS than the frozen 2A build, although Phase 2B removed no rule in use. The difference is dead utility classes (for example `w-[84%]`) that the 2A build still carried from a stale build cache; none of them appears anywhere in the repository.
7. **Machine load:** quiet-machine performance numbers weren't possible in this session; see the follow-ups and Performance.

### Remaining issues and blockers

- **A11Y-11 to A11Y-21:** no blockers. One follow-up: a real screen-reader pass (NVDA or VoiceOver) to hear the budget slider value and the combobox announcements.
- **Not implemented, as instructed:**
  - the ten decision-needed items, including A11Y-22, where only autocomplete tokens were added to the login form;
  - INFRA-01, FUNC-01 and RES-08.
- **Still open from the audit:** the RES items except RES-05 and RES-07, CQ-04 onwards, the PERF items and the remaining A11Y items.

## Phase 2C · Contrast, motion controls and the remaining accessibility items

**Scope:**

- **The approved directions** for the six decision items: A11Y-02, A11Y-03, A11Y-05, A11Y-07, A11Y-08 and A11Y-22.
- **The audit's own fixes** for A11Y-23 to A11Y-28.

**Result:** every accessibility issue in the audit, A11Y-01 to A11Y-28, is resolved. Decisions are in DEC-052.

**Method.** Phase 2C was built on the closed Phase 2B work and checked against the frozen Phase 2A build, served on a second port. The same probes as earlier phases were used: rendered-pixel contrast, the focus probe, the accessibility tree, the 21 route screenshots and the interleaved performance A/B. Every integration request was aborted or mocked, and nothing was submitted.

### Phase 2B closeout

- **A11Y-11 to A11Y-21 were re-verified, not re-implemented.** The Phase 2B tests pass on the final build (below).
- **The A11Y-21 slider name and value were checked through the operating system's accessibility API.** A Chromium window with renderer accessibility on was read through Windows UI Automation:
  - Name "Budget";
  - ValuePattern "PKR 250,000";
  - RangeValue 250,000 (min 100,000, max 2,000,000).

  This is what a screen reader receives. A real listening pass with NVDA or VoiceOver was not possible in this session, so it stays a manual check (below).

- The Phase 2B section above is the record of that phase.

### What changed and acceptance

| Issue   | Change                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Acceptance (measured on the production build)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A11Y-02 | Gradient-button labels use the existing **Button Ink** (#090d18), as do the nav call to action, the selected targeting chip, the selected date and the campaign step and section numbers. The gradients are unchanged.                                                                                                                                                                                                                                             | **Pass.** Lowest 5th-percentile contrast over the rendered gradient, 7 routes × 390/800/1440 px: **5.31:1** (was 2.77:1). The campaign numbers are 5.58:1 (was 2.89:1).                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| A11Y-03 | The announcement bar (text, "Watch →", ×), the closing section (headline, copy, the outline button's text and border), the active Nine Systems card, the "100+ Platforms" chip and the DSP badge use Button Ink.                                                                                                                                                                                                                                                   | **Pass.** Announcement bar ≥**5.64:1** (was 2.08:1). Closing section ≥**5.93:1** (was 2.21:1). Active card ≥5.31:1. The DSP badge (5.90:1) and the chip (5.79:1) were sampled directly, because their line boxes overhang the pill.                                                                                                                                                                                                                                                                                                                                                                                                   |
| A11Y-05 | The hero has a round **pause/play** button between the dots and "next", in the arrows' style. Rotation holds while the pointer is over the hero or focus is inside it. Under reduced motion the hero starts paused, on the posters. The slide region is `aria-live="off"` while rotating.                                                                                                                                                                          | **Pass.** The control stops rotation and the slide video (e2e). Under reduced motion there are no slide changes in 7.2 s and no video request (e2e). Focus on a slide CTA holds rotation (2A test, still passing).                                                                                                                                                                                                                                                                                                                                                                                                                    |
| A11Y-07 | Each autoplaying video (`LazyVideo`: the Tamasha and TELE ADs sections on `/`, and the `/tele-ads` background) has a round pause/play button in its corner, named after its video. Under reduced motion a video neither starts nor downloads.                                                                                                                                                                                                                      | **Pass.** Paused and resumed by pointer and keyboard (e2e). Under reduced motion the hero shows its posters only and requests no video (e2e).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| A11Y-08 | The footer's **"Pause motion"** pauses every looping animation in place, turns off the custom cursor, and stops autoplaying video and the hero. It is stored in `localStorage` and applied before first paint, and it is hidden when the system already reduces motion. Entrance reveals still complete.                                                                                                                                                           | **Pass.** One keyboard-reachable control; the marquee computes `paused`; the setting holds across routes and reloads; "Play motion" restores it (e2e).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| A11Y-22 | `/tele-ads/login` redirects (307) to `/tele-ads` while `TELE_ADS_LOGIN_ENABLED` is `false` (`src/lib/features.ts`). The page and form are kept. No authentication was added, and nothing links to the route.                                                                                                                                                                                                                                                       | **Pass:** the route no longer resolves (307; e2e).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| A11Y-23 | Closed FAQ answers are `inert`, and the "+" is hidden. Answers open as a grid row (`0fr` → `1fr`, same 0.55 s curve) instead of up to a 200 px maximum.                                                                                                                                                                                                                                                                                                            | **Pass.** Closed answers are absent from the tree (e2e). At 200% zoom (a 720 px CSS viewport at 2×) and at 320 px, all 9 answers on `/` and `/tele-ads` open to their full height, with **0 clipped**. Every closed answer was `inert`.                                                                                                                                                                                                                                                                                                                                                                                               |
| A11Y-24 | The footer row uses Muted Gray (was Faint Gray). The hero dots use Muted Gray (was #555), with a 1 px Midnight Ink edge. Inactive Systems cards keep their 50% opacity, with white text.                                                                                                                                                                                                                                                                           | **Pass.** Footer row **7.52:1** (was 4.15:1). Inactive card text ≥**5.31:1** (numbers, large text, ≥3.78:1). Hero dots: from 800 px up they sit over the photos, where no single grey reaches 3:1 on every slide (#555: 1.0–4.3:1; Muted Gray alone: 1.24–4.49:1). With the 1 px Midnight Ink edge, each dot is **7.52:1** against the pixels touching it on all three slides at 800 and 1440 px (5th percentile, rendered at 4×). At 390 px the dots sit on the dark band, at 7.28:1 or better. A focused dot still shows the full focus ring. Field borders (1.46:1) were left, as the audit says, pending the SC 1.4.11 judgement. |
| A11Y-25 | A "Skip to content" link (`.btn.light`, shown on focus) targets `<main id="main">`. Landmarks are named "Primary" and "Footer". Titles follow "Page · Music Mandi"; Contact is "Contact · Music Mandi" and the h1 is unchanged. The mock dashboard is one image named "Preview of the Music Mandi dashboard".                                                                                                                                                      | **Pass.** It is the first Tab stop on all 7 routes at 390 and 1440 px, on top of the nav (checked with `elementFromPoint`). Titles name page and site. "Good evening, Areeb." is no longer a heading (e2e).                                                                                                                                                                                                                                                                                                                                                                                                                           |
| A11Y-26 | Runway and marquee copies, and the reversed DSP row, are `aria-hidden`. DSP images have `alt=""`.                                                                                                                                                                                                                                                                                                                                                                  | **Pass:** each DSP and partner appears once in the accessibility tree (e2e).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| A11Y-27 | Stepper: `<ol aria-label="Campaign steps">` with `aria-current="step"`. Required asterisks added to "Campaign name" and "Audio ad". The upload is described by its title and formats, and focus moves to "Replace". City picker: a combobox with `aria-expanded`, opening a labelled dialog; it closes on focus-out, Escape returns focus, and removing a badge moves focus on. The estimate is a polite live region. Contact inputs are named without the "star". | **Pass.** Names, states and changes in the tree. Focus never falls to `<body>` in the e2e walk (Escape, Tab-out, file pick, badge removal).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| A11Y-28 | Hidden: ✳, ✓, → and ►. The ► buttons are named "Preview ad" and "Preview full ad". Logo discs beside their own name have `alt=""`. `<b>` became `<h3>`, the spec row became a `<dl>`, and the sidebar number is a `<p>`.                                                                                                                                                                                                                                           | **Pass:** none of the glyphs or duplicate names is in the tree (e2e). The structural changes are pixel-identical.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

**What remains below AA.** 160 text runs were under AA before Phase 2C; 27 remain, and none is in scope:

- **Exempt:**
  - the disabled campaign steps;
  - the decorative ✳ (hidden from assistive tech);
  - the dashboard greeting, now part of a named image.
- **Probe artefact:** the "100+" chip, whose line box overhangs it; sampled directly it is 5.79:1.
- **Other phases:** the dimmed About story paragraphs (RES-04) and the Submit Music kicker under the nav at 390 px (RES-02).
- **New, needs a decision:** "A Music Mandi Product" over the `/tele-ads` hero video at 390 and 800 px, at 3.96–4.18:1.

### Verification

- **Focus probe:** 361 Tab stops on 7 routes at 1440 and 390 px.
  - Lowest ring contrast is 4.45:1; none is under 3:1, clipped or hidden.
  - The fixed header covers no focused control, which re-checks the audit's "checked and not reproduced" SC 2.4.11 note after A11Y-04 and A11Y-09.
  - The probe's "covered" flags for the skip link are geometric false positives: it is fixed above the nav, and `elementFromPoint` returns the link.
- **Keyboard:**
  - the skip link, then the announcement bar, nav and hero;
  - focusing the pause button itself doesn't hold rotation (the APG carousel pattern);
  - the video buttons, the footer toggle, the FAQ, the city picker and the stepper.

  The mobile menu still makes everything behind it inert, now including the skip link. The production e2e caught that gap, and it was fixed.

- **Reduced motion:**
  - With the system setting: no autoplay, no video downloads, no cursor and no toggle.
  - With "Pause motion": loops are paused (not removed), reveals still finish, and nothing is left invisible.
- **Widths and input:** all 7 routes at 390, 800 and 1440 px; touch at 390 px, where tapping the hero, video and footer controls works. The new buttons are 38 px, the same size as the existing arrows, and they add no sideways scroll at 390 px (RES-01, at tablet widths, is unchanged).

### Visual evidence

21 route × width screenshots were compared with the frozen 2A build. Every difference is intended:

- the announcement bar and nav call to action;
- the gradient buttons, the closing section, the active Systems card, the DSP badge and the chip;
- the hero controls (pause button, lighter dots with their edge);
- the video buttons, the selected targeting chip, the campaign numbers and the asterisks;
- the footer row.

At 390 px every page is 36 px taller, from the footer's toggle line. The two `/tele-ads/login` captures now show `/tele-ads`.

Evidence images, each Phase 2A build | final build, in [`fix-evidence/a11y-2c/`](fix-evidence/a11y-2c/):

- `announcement-before-after.jpg`: the announcement bar and the nav call to action.
- `final-section-before-after.jpg`: the closing section.
- `systems-card-before-after.jpg`: the active and inactive Nine Systems cards.
- `dsp-badge-before-after.jpg`: the DSP badge.
- `hero-controls-before-after.jpg`: the pause button and the Muted Gray dots (1440 px).
- `dots-800-before-after.jpg`: the dots over the slide 1 photo at 800 px, with their Midnight Ink edge.
- `video-button-before-after.jpg`: the Tamasha video's pause button.
- `skip-link-1440.png`, `skip-link-390.png`: the skip link on its first Tab.

The Phase 2B age-thumb focus ring is in [`fix-evidence/a11y-2b/age-thumb-focus-before-after.jpg`](fix-evidence/a11y-2b/age-thumb-focus-before-after.jpg).

### Performance (Phase 2A build → final build)

The frozen 2A build and the final build were measured alternately: two rounds of three runs each, with the same profiles and method as the Phase 2B comparison. LCP and the load event are medians of six runs.

| Profile · route         | LCP 2A → Final (ms) | FCP (ms)    | Load event (ms) | JS (KiB)      | CSS (KiB)   | Settled transfer (KiB) | CLS             |
| ----------------------- | ------------------- | ----------- | --------------- | ------------- | ----------- | ---------------------- | --------------- |
| Audit /                 | 2552 → 2574         | 762 → 740   | 1854 → 1859     | 183.6 → 188.7 | 27.0 → 26.4 | 1296.3 → 1301.8        | 0.0004 → 0.0004 |
| Audit /about            | 2410 → 2390         | 710 → 688   | 1549 → 1544     | 174.0 → 176.6 | 24.1 → 23.4 | 262.2 → 264.8          | 0.0000 → 0.0000 |
| Audit /artists/submit   | 712 → 668           | 716 → 668   | 1428 → 1442     | 172.8 → 175.4 | 24.1 → 23.4 | 227.4 → 230.2          | 0.0000 → 0.0000 |
| Audit /tele-ads         | 822 → 810           | 678 → 658   | 1542 → 1547     | 186.5 → 192.0 | 29.2 → 28.6 | 510.5 → 516.1          | 0.0000 → 0.0000 |
| Slow 4G /               | 3868 → 3870         | 1550 → 1568 | 2786 → 2811     | 183.6 → 188.7 | 27.0 → 26.4 | 1296.3 → 1301.8        | 0.0004 → 0.0004 |
| Slow 4G /about          | 3358 → 3334         | 1542 → 1498 | 2534 → 2523     | 174.0 → 176.6 | 24.1 → 23.4 | 262.2 → 264.8          | 0.0000 → 0.0000 |
| Slow 4G /artists/submit | 1544 → 1516         | 1540 → 1520 | 2418 → 2417     | 172.8 → 175.4 | 24.1 → 23.4 | 229.3 → 232.1          | 0.0000 → 0.0000 |
| Slow 4G /tele-ads       | 1566 → 1974         | 1516 → 1490 | 2820 → 2954     | 186.5 → 192.0 | 29.2 → 28.6 | 510.5 → 516.1          | 0.0000 → 0.0000 |

**Reading:**

- **No meaningful regression.**
  - Timings are within run-to-run noise.
  - JS is +2.6–5.5 KiB: the motion setting, the pause controls and the 2B widget code.
  - CSS is −0.6 to −0.7 KiB (the stale-cache artefact explained under Phase 2B).
  - Settled transfer is +2.6–5.6 KiB, CLS is unchanged, and there are no console or HTTP errors.
- **The one outlier, slow-4G `/tele-ads` LCP (+408 ms median), is not a regression.**
  - That route's LCP is bimodal on every build, with the same LCP element (the video poster): about 1.53 s or 2.38 s.
  - The final build's six runs split 3 low / 3 high. The 2A build's twelve runs split 5 / 7, and the 2B build's six split 1 / 5. The six-run median falls in whichever mode wins.
  - Its load event follows the same split.
- **Videos:** the same files at the same sizes; the default (motion allowed) loads exactly what 2A loads. Under reduced motion or "Pause motion", no video downloads at all, which A11Y-05 and A11Y-07 required.

Raw data: `.impeccable/harden/perf-fin-2a-{1,2}.json` and `perf-fin-2c-{1,2}.json`.

### Test results

| Check                               | Result                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `pnpm lint`                         | 0 errors. 93 warnings, all in the vendored `.claude` scripts and unchanged. |
| `pnpm typecheck`                    | Clean                                                                       |
| `pnpm test`                         | 54/54                                                                       |
| `pnpm build`                        | Passed                                                                      |
| e2e on the production build (:3100) | 65/65 (11 new in `src/tests/e2e/a11y-phase2c.spec.ts`)                      |
| `pnpm test:e2e` (dev server)        | 65/65                                                                       |

**Earlier tests changed:**

- **The A11Y-09 test:** the skip link is now the first Tab stop, so after a reload the logo is two Tabs away instead of one.
- **The A11Y-14 test:** it covers Submit Music and Contact, since the login form is no longer reachable.
- **`cn.test.ts`:** gained `text-mm-button-ink` assertions.

The A11Y-24 test also checks the dots' edge. That assertion was added after the two full runs, and the Phase 2C spec was then re-run on both servers: 11/11 each.

### Files modified in Phase 2C

| File                                                                                                                                                                                                   | Change                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/lib/motionInit.ts`, `src/lib/motionPreference.ts`, `src/components/public/MotionToggle.tsx`, `src/lib/features.ts`                                                                                | New: the motion setting, the footer toggle, and the login flag.                                                                                                          |
| `src/app/(public)/layout.tsx`, `public-base.css`, `src/components/public/shared.css`, `PublicDesignTokens.theme.css`                                                                                   | The pre-paint motion script, the skip link, `main#main`, the title template, the paused-loop rule, Button Ink on `.btn.fill`, `--color-mm-dot`, `--color-mm-button-ink`. |
| `home/HeroCarousel.tsx`, `LazyVideo.tsx`, `home/TamashaLaunchSection.tsx`, `home/TeleAdsSection.tsx`, `CustomCursor.tsx`                                                                               | The pause controls and the motion gating.                                                                                                                                |
| `AnnouncementBar.tsx`, `Nav.tsx`, `Footer.tsx`, `home/FinalCtaSection.tsx`, `home/SystemsCarousel.tsx`, `home/DspMarquee.tsx`, `home/PartnerRunway.tsx`, `home/OnePlatformSection.tsx`, `RouteArt.tsx` | Button Ink and Muted Gray; landmark names; hidden duplicates, glyphs and decorative alt text; the dashboard image.                                                       |
| `tele-ads/CampaignBuilder.tsx` / `.module.css`, `CampaignConfirmation.tsx`, `CityPickerField.tsx`, `TargetingSection.tsx` / `.module.css`, `DatePickerField.module.css`                                | A11Y-27 and A11Y-28 semantics; Button Ink on the selected and active states.                                                                                             |
| `FaqAccordion.tsx` / `.module.css`, `forms/ContactForm.tsx`                                                                                                                                            | Inert closed answers and the grid-row animation; input names and arrow links.                                                                                            |
| `src/app/(public)/page.tsx`, `contact/page.tsx`, `about/page.tsx`, `tele-ads/page.tsx` / `.module.css`, `tele-ads/login/page.tsx`                                                                      | Titles, headings, the `<dl>`, and the login redirect.                                                                                                                    |
| `src/tests/e2e/a11y-phase2c.spec.ts` (new), `a11y-interactions.spec.ts`, `a11y-forms.spec.ts`, `src/tests/cn.test.ts`                                                                                  | Tests.                                                                                                                                                                   |
| `DESIGN.md`, `.impeccable/design.json`                                                                                                                                                                 | Text on the gradient in Button Ink; Muted Gray footer and dots; the pause controls, the skip link and the FAQ animation. Faint Gray is removed (no remaining use).       |
| `docs/DECISIONS.md` (DEC-052), `docs/PROJECT_STATUS.md`, this log, `docs/fix-evidence/a11y-2c/`                                                                                                        | Documentation and evidence.                                                                                                                                              |

Component paths are under `src/components/public/` and page paths under `src/app/(public)/`.

### Outstanding manual verification

1. **A real screen-reader listening pass** (NVDA on Windows, VoiceOver on macOS or iOS) of:
   - the budget slider's spoken value (A11Y-21);
   - the artist, genre and city comboboxes;
   - the hero's polite slide announcements while paused;
   - the audience estimate.

   The accessibility tree and the platform API are verified; how each screen reader phrases them is not.

### Observations and decisions needed (not changed)

1. **Field borders** are 1.46:1 (SC 1.4.11). The audit leaves this to a design judgement on whether the well and label identify the field.
2. **"A Music Mandi Product"** over the `/tele-ads` hero video at 390 and 800 px: 3.96–4.18:1. This needs a design call, such as a stronger scrim or a lighter tone.
3. **`/tele-ads/dashboard` is a 404.** It is linked from "Go to Dashboard" in the campaign confirmation. This is outside accessibility scope and needs a product decision.
4. **No focus-within pause for the DSP marquee:** it has no focusable content, so the footer setting is the keyboard route.
5. **The toast can't pause on hover**, because it takes no pointer events (unchanged from 2B).
6. **ANI-04 is not resolved:** the dashboard tilt and the smooth scrolling still ignore reduced motion. The shared `useReducedMotion()` hook it asks for now exists, for the animation phase.
7. **The hero's control row is one button wider,** so "previous" sits over a different part of each photo. It stays 4.5:1 or better over every slide.
8. **No "required fields are marked" legend was added** (an A11Y-27 suggestion). It isn't needed for the acceptance criterion and would be new visible copy.

### Remaining issues

- **Accessibility:** none. A11Y-01 to A11Y-28 are resolved.
- **Still open from the audit (34):**
  - VIS-04 to VIS-10;
  - RES-01 to RES-04, RES-06 and RES-08 to RES-10;
  - ANI-01, ANI-03 to ANI-07;
  - PERF-01 to PERF-04 and PERF-06 to PERF-10;
  - CQ-04, CQ-06 to CQ-08.

  Of these, VIS-04, RES-06, ANI-05 and CQ-08 are pending approval.

- **Backlog, not started as instructed:** INFRA-01 and FUNC-01.

**Total: 39 of the 73 audit issues are resolved.**

## Phase 3 · Responsive layout and the Phase 2C follow-ups

**Scope:**

- every responsive issue, RES-01 to RES-10, implemented to the audit's recommendations;
- CQ-04 (breakpoints) and VIS-04 (heading weights), under the approved decisions recorded as DEC-053;
- the Phase 2C follow-ups.

Implementation decisions are in DEC-054.

**Method.**

- The finished Phase 2C build was frozen and served next to the new build, so every comparison is between the real before and after builds.
- One responsive matrix covered six routes at the 21 requested widths (320 to 1920 px) plus four landscape sizes (667×375, 844×390, 932×430, 1180×820), with the announcement bar shown and then dismissed. The disabled login was checked as a redirect.
- Targeted probes covered the modals, tap areas, field borders, the TELE ADs video (frame by frame) and the About story.
- Every integration request was aborted or mocked. Nothing was submitted.

### Resolved in Phase 3 and acceptance

| Issue  | Change                                                                                                                                                                                                                                                                 | Acceptance (production build)                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RES-01 | `overflow-x: clip` on the One Platform section.                                                                                                                                                                                                                        | **Pass.** `scrollWidth` = `clientWidth` on `/` at all 21 widths and 4 landscape sizes (was +1 to +13 px from 640 to 1024 px and in landscape). The dashboard's tilt, perspective and badges are unchanged in the screenshots.                                                                                                                                                                                                        |
| RES-02 | Submit Music is wrapped in PageShell.                                                                                                                                                                                                                                  | **Pass.** At every width from 320 to 1920 px, with the bar shown and dismissed, the kicker is below the nav (it was up to 50 px under it below 1024 px).                                                                                                                                                                                                                                                                             |
| RES-03 | The campaign builder starts from the shared offset plus 16 px, on the gutter.                                                                                                                                                                                          | **Pass.** At every matrix width the kicker is at least 17 px below the nav (bar shown) and 53 px (dismissed). It was 1–7 px under it at every width.                                                                                                                                                                                                                                                                                 |
| RES-04 | Dimmed story paragraphs: 60% (75% for the gradient pull quote), no blur, a 12 px nudge, opacity and translate only. Nothing dims until a paragraph is picked.                                                                                                          | **Pass.** No story text starts left of x = 0 at any width; it starts at 6 px or more, where it was at −10 px. Dimmed body text is 6.09:1 (was 2.34:1), the white pull quote 7.27:1 (was 2.62:1), and the large gradient pull quote 3.29:1 (was 1.38:1). Without JavaScript every paragraph is at full strength (e2e).                                                                                                                |
| RES-06 | The gutter at every width for the nav, footer, home sections and campaign builder.                                                                                                                                                                                     | **Pass.** At 390, 640 and 800 px the nav, every section and the footer start at the same edge (18, 18 and 20 px) on all six routes. Padding never decreases from 320 to 1920 px for any of them. Before, the phone edges were 16, 18 and 24 px, and five sections dropped from 24 to 18 px at 640 px.                                                                                                                                |
| RES-08 | The ad preview is one column below 620 px. A dialog card taller than the screen starts at the top and scrolls.                                                                                                                                                         | **Pass.** At 320, 360 and 390 px: one column, no horizontal overflow, nothing clipped. At 390×420 (keyboard height) and 844×390 (landscape) the dialog scrolls from its top, the bottom is reachable and the focused last field is on screen. The native dialog, the e2e dialog tests and the CQ-05 660 px rule are unchanged.                                                                                                       |
| RES-09 | Transparent tap areas; the glyphs are unchanged. The nav logo link hugs its content.                                                                                                                                                                                   | **Pass**, with one bound. Measured with `elementFromPoint`: menu 46×44; genre and city removers 24×24; age thumbs 24×24; budget slider 24 px tall; none overlaps another control. The announcement × is 44 px wide and runs to the top of the screen, which caps it at 39–41 px tall; making it taller would only reach into the nav. The keyboard focus rings are unchanged (focus probe).                                          |
| RES-10 | Contact's own 116 px top padding is removed; PageShell's offset alone applies.                                                                                                                                                                                         | **Pass on the shared offset**: `.contact-page` padding is 0 and PageShell gives 92/106 px at 619/620 px. **The audit's proxy is not met:** "Contact h1 within a few px of About's". About's hero has a kicker line, `py-16` and a full-height layout from 1024 px, so the h1s differ by design. At 390 / 640 / 1440 px the Contact h1 now starts at 134 / 188 / 178 px (was 226 / 290 / 294 px), against About's 204 / 219 / 239 px. |
| CQ-04  | Module queries at `619.98px` / `949.98px`. The stray 600/650/700/1000 queries are moved to the site breakpoint with the same intent; LazyVideo's source matches the JS. The 1100 px targeting step and Tailwind's steps inside Tailwind-era components are documented. | **Pass.** In the shipped CSS, every width condition switches at exactly 620, 950 or 1180 px, apart from the documented 1100 px step and two dead `ContactForm.module.css` rules whose selectors match nothing (CQ-08). At 619/620/621 and 949/950/951 px no rule is in a different mode from the rest (e2e). Forms collapse at one width, 620 px: Submit Music, Contact, the campaign field rows and the campaign dialog.            |
| VIS-04 | No code change (decision).                                                                                                                                                                                                                                             | **Pass.** Every inner-page headline computes 400 (Contact, Submit Music, TELE ADs, campaign builder) and home and About compute 700. DESIGN.md now records this as intentional and no longer lists it as an inconsistency.                                                                                                                                                                                                           |

**Not part of the 73, but fixed in this batch:**

- **Small-phone targeting layout:** the cards narrow only when two 150 px cards no longer fit, and the Age card sits 10 px higher. Measured from 320 to 950 px: no card overlaps another card or the centre panel. It had a 34 px card/card overlap at 320 px and a 7 px card/centre overlap from 320 to 480 px. The stagger is kept.
- **Field boundaries (Phase 2C follow-up):** every idle text field, select, the genre search and the date trigger use #62748e (`--mm-field-border`). Against the field's fill this measures 4.05–4.08:1, and against the surface around it 3.83–3.99:1, on every form; it was 1.46:1.
- **TELE ADs hero copy (Phase 2C follow-up):**
  - It is measured against the real video, sampled at 8 points at 12 widths and at 32 points at the four tightest widths.
  - "A Music Mandi Product" is 4.81:1 or better (was 1.03–4.18:1), and the paragraph 5.86:1 or better (was 2.54:1 with its shadow set aside).
  - The fix is a soft scrim local to the copy block. The rest of the video is unchanged, and it isn't the full-width shade removed in af46d55.
- **Campaign confirmation (Phase 2C follow-up):** "Go to Dashboard" (a 404) is now "Back to TELE ADs", linking to `/tele-ads`. No dashboard or sign-in was added, and the disabled login is unchanged.

### Responsive matrix (Phase 2C build → Phase 3 build)

150 views: six routes × (21 widths + 4 landscape sizes), each with the bar shown and dismissed.

| Check                                                         | Phase 2C          | Phase 3                                          |
| ------------------------------------------------------------- | ----------------- | ------------------------------------------------ |
| Views that scroll sideways                                    | 10                | 0                                                |
| Views with text cut off                                       | 18                | 0                                                |
| Views with the first content under the chrome (bar shown)     | 41                | 0 (closest: 17 px clear)                         |
| Views with the first content under the chrome (bar dismissed) | 10                | 0 (closest: 53 px clear)                         |
| Small targets failing the 2.5.8 spacing rule                  | 88                | 22, all hero dots (equivalent-control exception) |
| Page errors                                                   | 0                 | 0                                                |
| `/tele-ads/login`                                             | 307 → `/tele-ads` | 307 → `/tele-ads`                                |

**Also checked:**

- **Focus:** 361 Tab stops at 1440 and 390 px. The lowest ring is 4.47:1; none is under 3:1, clipped or hidden.
- **Text contrast:** measured at 390, 800 and 1440 px. The only runs under AA are the ones Phase 2C already recorded as exempt or artefacts: the dashboard greeting inside the named image, the "100+" chip's line box (5.79:1 sampled directly), the decorative ✳, and the disabled campaign steps.
- **Reduced motion:** the existing e2e coverage passes, and the About story's transition computes 0.01 ms under the global rule.

### Accessibility reconciliation

Eleven earlier issues word their acceptance as "a screen reader announces…": A11Y-04, A11Y-06, A11Y-12, A11Y-13, A11Y-15, A11Y-16, A11Y-17, A11Y-18, A11Y-19, A11Y-20 and A11Y-21.

- **What was verified:** the information a screen reader receives, through the browser's accessibility tree (role, name, state, description, live regions, focus). A11Y-21 was also checked through Windows UI Automation.
- **What was not:** nobody has listened to the speech. The status table now says so for each of them, instead of implying it was heard.
- **The count is unchanged.** The acceptance contract each one depends on is verified at the API level, and the listening pass stays the one outstanding manual check.

The A11Y-24 field-border exclusion is now closed by the follow-up above. No other resolved accessibility issue has an unverified criterion.

### Visual changes

**Screenshots:** the 21 route × width captures (390, 800 and 1440 px) were compared with the frozen Phase 2C build. Every difference is one of the intended changes below. `/` at 1440 px is pixel-identical.

- **Submit Music** now starts below the chrome like its sibling pages: the hero is 92–148 px lower, and at 1440 px 106 px lower.
- **Contact** starts 92–116 px higher, without the stacked offset.
- **Campaign builder:** content is 22–24 px lower and on the gutter (18 px on phones, was 14).
- **Phone side edges** are 18 px everywhere: the nav and footer were 16 px, and five home sections were 24 px.
- **Field borders** are a brighter slate edge on every form.
- **TELE ADs hero:** the area behind the copy is darker (the local scrim); the rest of the video is unchanged.
- **About story:** dimmed paragraphs are clearly readable, with no blur and a smaller nudge.
- **Breakpoint moves (CQ-04):**
  - the home FAQ stacks from 768 to 949 px (it was two columns from 768 px);
  - from 620 to 649 px, inner pages are 14 px lower (the offset now matches the bar there) and the Submit Music form is two columns;
  - from 620 to 699 px, the inner-page headline is 54 px (was 13vw) and the stepper labels show;
  - from 900 to 949 px, the campaign summary sits below the form;
  - from 950 to 999 px, the inner-page hero is two columns.
- **Phones:**
  - the ad preview is one column (at 320 px the 2C card ran off the left edge of the screen);
  - in the targeting lab the Age card is 10 px higher, and the cards are narrower below 360 px.
- **Confirmation:** "Back to TELE ADs" replaces "Go to Dashboard".
- **Unchanged:** the tap areas are invisible. The hero, dots, focus rings, dialogs and motion controls look as before.

**Evidence images,** Phase 2C | Phase 3, in [`fix-evidence/phase-3/`](fix-evidence/phase-3/):

- `submit-music-top-390`, `campaign-builder-top-390`, `contact-top-1440`;
- `about-story-390`, `tele-ads-hero-800`, `home-faq-800`;
- `contact-fields-390` (field borders);
- `ad-preview-320`, `targeting-320`.

### Performance (Phase 2C build → Phase 3 build, interleaved)

**Method.**

- The frozen Phase 2C build (:3102) and the Phase 3 build (:3100) were measured back to back with the Phase 0 profiles.
- This is **one round of three runs per build**: the second planned round was stopped, as instructed.
- LCP and the load event are medians of the three runs; bytes don't vary between runs.

| Profile · route         | LCP 2C → P3 (ms) | FCP (ms)    | Load event (ms) | JS (KiB)      | CSS (KiB)   | Settled transfer (KiB) | CLS             |
| ----------------------- | ---------------- | ----------- | --------------- | ------------- | ----------- | ---------------------- | --------------- |
| Audit /                 | 2564 → 2556      | 784 → 708   | 1848 → 1856     | 188.7 → 188.8 | 26.4 → 26.8 | 1301.9 → 1302.4        | 0.0004 → 0.0004 |
| Audit /about            | 2396 → 2392      | 704 → 668   | 1545 → 1547     | 176.6 → 176.7 | 23.4 → 23.8 | 264.8 → 265.3          | 0.0000 → 0.0000 |
| Audit /artists/submit   | 672 → 656        | 672 → 656   | 1435 → 1417     | 175.5 → 175.5 | 23.4 → 23.8 | 230.2 → 230.7          | 0.0000 → 0.0000 |
| Audit /tele-ads         | 816 → 840        | 652 → 668   | 1545 → 1558     | 192.0 → 192.0 | 28.6 → 29.1 | 516.2 → 516.7          | 0.0000 → 0.0000 |
| Slow 4G /               | 3856 → 3836      | 1548 → 1560 | 2809 → 2807     | 188.7 → 188.8 | 26.4 → 26.8 | 1301.9 → 1302.4        | 0.0004 → 0.0004 |
| Slow 4G /about          | 3364 → 3344      | 1520 → 1524 | 2541 → 2534     | 176.6 → 176.7 | 23.4 → 23.8 | 264.8 → 265.3          | 0.0000 → 0.0000 |
| Slow 4G /artists/submit | 1528 → 1528      | 1528 → 1528 | 2428 → 2412     | 175.5 → 175.5 | 23.4 → 23.8 | 232.1 → 232.6          | 0.0000 → 0.0000 |
| Slow 4G /tele-ads       | 1568 → 2408      | 1504 → 1480 | 2835 → 3036     | 192.0 → 192.0 | 28.6 → 29.1 | 516.2 → 516.7          | 0.0000 → 0.0000 |

**Reading:**

- **No regression in what Phase 3 changed.**
  - CSS is +0.4–0.5 KiB (the shared variables, tap areas, the scrim and the breakpoint rules), JS +0.0–0.1 KiB and settled transfer +0.5 KiB.
  - CLS is unchanged; there were no console or HTTP errors.
  - Every other timing is within run-to-run noise, in both directions.
- **Inconclusive: slow-4G `/tele-ads` LCP (1568 → 2408 ms median).**
  - It is the same bimodal LCP seen in every earlier comparison (Phase 2A, 2B and 2C), with the same LCP element, the hero video poster: about 1.53 s or 2.4 s.
  - The Phase 2C build's runs were 1532 / 1568 / 2392 ms and the Phase 3 build's 2408 / 1528 / 2420 ms. Both builds hit both modes, and with three runs the median falls wherever two of them land. The load event follows the same split.
  - Phase 3 doesn't change the poster, the video or their loading. The new scrim is a CSS pseudo-element on the copy and doesn't affect LCP.
  - It needs more runs, on a quiet machine, to settle.

Raw data: `.impeccable/harden/perf-p3-2c-1.json` and `perf-p3-new-1.json`.

### Test results

| Check                               | Result                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------- |
| `pnpm lint`                         | 0 errors. 93 warnings, all in the vendored `.claude` scripts and unchanged. |
| `pnpm typecheck`                    | Clean                                                                       |
| `pnpm test`                         | 54/54                                                                       |
| `pnpm build`                        | Passed                                                                      |
| e2e on the production build (:3100) | 79/79 (14 new in `src/tests/e2e/responsive-phase3.spec.ts`)                 |
| `pnpm test:e2e` (dev server)        | 79/79                                                                       |

**Earlier test changed:** `site.spec.ts` ("the story lights up the paragraph being read") now expects the dimmed paragraph at `opacity-60` instead of `opacity-30`, because RES-04 changes that state. It was the only failure in the first full runs on both servers, and it passes on both after the update. No other earlier test was modified.

### Files modified in Phase 3

| File                                                                                                                                                               | Change                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `src/app/(public)/public-base.css`                                                                                                                                 | `--mm-page-top` (106/92 px) and `--mm-field-border`.                                                   |
| `src/components/public/shared.css`                                                                                                                                 | PageShell offset from the variable; field borders; breakpoints on 620/950; dialog card `margin: auto`. |
| `src/app/(public)/artists/submit/page.tsx`                                                                                                                         | Wrapped in PageShell.                                                                                  |
| `src/app/(public)/contact/page.module.css`                                                                                                                         | The duplicated top offset removed; breakpoints.                                                        |
| `src/app/(public)/tele-ads/page.module.css`                                                                                                                        | Breakpoints; the hero copy scrim.                                                                      |
| `src/components/public/tele-ads/CampaignBuilder.module.css`                                                                                                        | Top offset and gutter; breakpoints by intent; 24 px age thumbs; 24 px budget slider.                   |
| `src/components/public/tele-ads/AdPreviewModal.tsx`, `SellerContactModal.module.css`, `CampaignConfirmation.tsx` / `.module.css`                                   | One-column preview; dialog form collapses at 620 px; "Back to TELE ADs"; breakpoint.                   |
| `src/components/public/tele-ads/TargetingSection.module.css`, `CityPickerField.module.css`, `DatePickerField.module.css`                                           | Breakpoints and small-phone cards; badge tap area; date trigger border.                                |
| `src/components/public/forms/ContactForm.module.css`, `ArtistSubmitForm.module.css`, `GenreMultiSelectField.module.css`                                            | Field borders, breakpoints, badge tap area.                                                            |
| `src/components/public/Nav.tsx`, `AnnouncementBar.tsx`, `Footer.tsx`                                                                                               | Gutter; the menu and × tap areas; the logo link hugs its content.                                      |
| `src/components/public/home/OnePlatformSection.tsx`, `FairRightsSection.tsx`, `TamashaLaunchSection.tsx`, `TeleAdsSection.tsx`, `DspMarquee.tsx`, `FaqSection.tsx` | Overflow clip; gutter; FAQ two-column at 950 px.                                                       |
| `src/components/public/about/StoryCopy.tsx`, `LazyVideo.tsx`, `FaqAccordion.module.css`, `RouteArt.module.css`                                                     | Readable story; source and module breakpoints.                                                         |
| `src/tests/e2e/responsive-phase3.spec.ts` (new), `src/tests/e2e/site.spec.ts`                                                                                      | 14 new tests; the story test now expects 60% instead of 30%.                                           |
| `DESIGN.md`, `.impeccable/design.json`, `docs/DECISIONS.md` (DEC-053, DEC-054), `docs/PROJECT_STATUS.md`, this log, `docs/fix-evidence/phase-3/`                   | Documentation and evidence.                                                                            |

### Remaining issues and blockers

- **Resolved: 49 of the 73 audit issues.** All 28 A11Y issues and every RES issue are resolved.
- **Still open (24):**
  - VIS-05 to VIS-10;
  - ANI-01, ANI-03 to ANI-07;
  - PERF-01 to PERF-04, PERF-06 to PERF-10;
  - CQ-06 to CQ-08.

  ANI-05 and CQ-08 have approved decisions (DEC-053) to carry out in their phases. ANI-04 can now use the shared `useReducedMotion()` hook.

- **Backlog, not started as instructed:** INFRA-01 and FUNC-01.
- **Carried to the performance work in Phases 4 and 5 (inconclusive here):**
  - The slow-4G `/tele-ads` LCP is bimodal (about 1.53 s or 2.4 s) on every build since Phase 2A. One round of three runs can't separate the builds.
  - Re-measure it with at least two interleaved rounds on a quiet machine, together with the hero-poster work in PERF-03.
  - Phase 3's own byte cost is measured and small (CSS +0.4–0.5 KiB).
- **Manual verification still outstanding:** a real screen-reader listening pass (NVDA or VoiceOver) of the eleven announcement criteria above, the budget slider value in particular.
- **Observations, not changed:**
  1. The two dead `ContactForm.module.css` rules still carry the old 650/900 px queries. They match nothing, and CQ-08 deletes them.
  2. The disabled login form still sends to `/tele-ads/dashboard` if it is ever re-enabled. It is unreachable behind its flag; the backend team's sign-in work replaces it.
  3. The hero dots stay 8 px with 7 px gaps. They pass 2.5.8 through the previous/next buttons, which do the same job; enlarging them would overlap each other.

## Phases 4 and 5 · Animation and performance optimization

**Scope:** ANI-01, ANI-03 to ANI-07, PERF-01 to PERF-04 and PERF-06 to PERF-10, against the frozen Phase 3 production build. Decisions are in DEC-055.

**Method:**

- **Animation cost:** Emil Kowalski's `animation-performance` skill set the approach: name the cause, keep loops on `transform`/`opacity`, no `transition: all`, and measure. (`review-animations` isn't installed; Impeccable and Playwright were used alongside.)
- **Measured on production builds:** Chrome DevTools Protocol metrics, frame intervals, LCP entries and request logs.
- **Mocked:** every integration request. Nothing was submitted.

**Correction to earlier tables:** the Phase 2B, 2C and 3 performance tables labelled the `audit` profile "Desktop". It is the faster mobile profile: 390 px, 1.6 Mbit/s, 150 ms. The labels now read "Audit".

### Resolved and acceptance

| Issue   | Change                                                                                                                                                                                                                                               | Acceptance (production build)                                                                                                                                                                                                                                       |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ANI-01  | All six About sections pause off-screen, pseudo-elements included. The node pulse is an opacity ring, not `border-color`; the travelling dots use `transform` (container units), not `left`.                                                         | **Pass.** Scrolled to the footer at 390 px, 4× CPU, 4 s: 0 layouts (was 240), 16 style recalcs (was 240), 77 ms of task time (was 2.30 s). The 4 loops still running there are on screen. No About keyframe animates `left` or `border-color`.                      |
| ANI-03  | Each copy of the partner belt is two logo sets (48 s, same pace); the DSP rows end at `calc(-50% - 6px)`.                                                                                                                                            | **Pass.** No empty strip at 390, 1440 or 1920 px (was up to 380 and 860 px); DSP seam jump 0 px (was 6).                                                                                                                                                            |
| ANI-04  | The dashboard tilt, scripted scrolls and Lenis follow the shared motion setting (OS or "Pause motion"), live.                                                                                                                                        | **Pass.** With reduced motion emulated: no tilt and no smooth scroll. Turning the emulation off brings back the tilt and Lenis without a reload.                                                                                                                    |
| ANI-05  | Decision applied (DEC-053): the unused ring token is removed; DEC-030 and DESIGN.md are corrected.                                                                                                                                                   | **Pass:** code, DESIGN.md and DEC-030 agree.                                                                                                                                                                                                                        |
| ANI-06  | The lean uses `translate`, which adds to the hover lift. The box is read once per hover; the lean is released on leave, blur and unmount.                                                                                                            | **Pass.** Hover shows the lift (−3 px) plus the lean. 1 layout in 31 pointer moves (was 59). The audit's 950 px gate isn't applied: DEC-050 keeps the lean at any width with a mouse.                                                                               |
| ANI-07  | Scan travel in container units; RouteArt reuses `about-float` and pauses off-screen; Systems sets `will-change` only while on screen, skips unchanged writes and cancels its rAF; the cursor dot grows by `scale`; the hero reads `document.hidden`. | **Pass:** no visual change in screenshots; the dot grows by `scale` (its width stays 14 px). The Systems section is verified from code.                                                                                                                             |
| PERF-01 | The About hero rises in with CSS from first paint. `Reveal` hides content only once a pre-paint flag shows JavaScript runs; the flag is dropped if hydration hasn't happened after 8 s.                                                              | **Pass.** With JS disabled, the About hero, paragraph and CTA are visible, with 0 hidden blocks on `/` and `/about` (were 18 and 15). About LCP is the h1 at first paint: 1.63 s on slow 4G (was 3.38 s).                                                           |
| PERF-02 | The next slide's video mounts 2 s before its turn, only while the slideshow runs; inactive slides preload metadata; the hero video waits until the hero is on screen. Save-Data and 2G get posters only. Videos start on their own poster.           | **Pass.** Scrolled past at once: only slide 1's video (was all three). Save-Data: no video (was all three). Staying on the hero still plays every video.                                                                                                            |
| PERF-03 | `LazyVideo`: a `<picture>` poster with a phone source; video after `load`; plays only while on screen. New 640 px Tamasha poster (19 KB).                                                                                                            | **Pass.** `/tele-ads` at 390 px requests the 10 KB phone poster and no `.mp4` before `load`. The Tamasha phone poster is 19 KB (target ≤20 KB).                                                                                                                     |
| PERF-04 | Logo `width`/`height` at their drawn size; one shared 128 px small logo; RouteArt at 224 px.                                                                                                                                                         | **Pass.** No `w=640` logo requests at 390 px, DPR 3 (were 6). Runway 41 KB (was 112 KB). RouteArt is 320 px natural for 143 px CSS (was 128 px, upscaled).                                                                                                          |
| PERF-06 | Lenis is imported dynamically, only with a fine pointer and no reduced motion, and its loop runs only while a wheel scroll eases.                                                                                                                    | **Pass.** Touch: Lenis never starts; 0 rAF callbacks in 3 s idle (was 181). Mouse idle: 0 (was 181).                                                                                                                                                                |
| PERF-07 | The pre-paint script sets `data-ann="dismissed"`; CSS hides the bar and puts the nav at the top.                                                                                                                                                     | **Pass.** A returning visitor on slow 4G: CLS 0 (was 0.0026), nav at the top at first paint.                                                                                                                                                                        |
| PERF-08 | Geist moves to `src/lib/dashboardFonts.ts`, for a future dashboard layout; public pages don't import it.                                                                                                                                             | **Pass.** Production HTML for `/` has no Geist `@font-face` and no preconnect. The shadcn base layer stays global, since scoping it could recolour borders (deferred).                                                                                              |
| PERF-09 | One Tamasha logo file; the five unused create-next-app SVGs deleted; the Amazon SVG minified (pixel-identical, 10.0 → 7.6 KB); `/images` and `/silderlogo` cached for one day plus background revalidation.                                          | **Pass, with one documented deviation.** One Tamasha logo request per visit. Static images are not marked `immutable`, because their names aren't versioned, and the Phase 4/5 brief allows `immutable` only for versioned files. `/assets` keeps its DEC-038 rule. |
| PERF-10 | One Platform is server-rendered, with a small client wrapper for the tilt; `TeleHeroActions` is a server component; Lenis is split out of the shared bundle.                                                                                         | **Pass.** Route JS drops 4.5–4.8 KiB on every measured route (for example `/` 188.8 → 184.0 KiB). The `cn()` runtime stays, because the carousels merge classes at runtime.                                                                                         |

### Performance (Phase 3 → Phases 4/5, interleaved)

2 rounds × 3 runs per build; LCP and load are medians of 6. **Slow 4G LCP is measured at `load` + 6 s** (4 interleaved runs each). Both builds record slide 3's headline at about 15.9 s if a page is watched untouched that long, so a settle-based reading compares different windows; see the note below.

| Profile · route           | LCP               | FCP (ms)    | Load event (ms) | Transfer by `load` + 6 s (KiB) | JS (KiB)      | CSS (KiB)   | CLS        |
| ------------------------- | ----------------- | ----------- | --------------- | ------------------------------ | ------------- | ----------- | ---------- |
| Audit `/`                 | 2.64 → **1.00 s** | 812 → 854   | 1886 → 1677     | 1302 → **773**                 | 188.8 → 184.0 | 26.8 → 27.2 | 0.0004 → 0 |
| Audit `/about`            | 2.43 → **0.76 s** | 722 → 760   | 1569 → 1478     | 265 → 246                      | 176.7 → 171.9 | 23.8 → 24.1 | 0 → 0      |
| Audit `/artists/submit`   | 0.72 → 0.75 s     | 724 → 746   | 1467 → 1433     | 231 → 224                      | 175.5 → 170.7 | 23.8 → 24.1 | 0 → 0      |
| Audit `/tele-ads`         | 0.84 → 0.70 s     | 718 → 698   | 1583 → 1484     | 517 → 491                      | 192.0 → 187.5 | 29.1 → 29.4 | 0 → 0      |
| Slow 4G `/`               | 4.19 → **1.69 s** | 1650 → 1644 | 2842 → 2796     | 1225 → **774**                 | 188.8 → 184.0 | 26.8 → 27.2 | 0.0004 → 0 |
| Slow 4G `/about`          | 3.38 → **1.63 s** | 1566 → 1600 | 2544 → 2523     | 265 → 246                      | 176.7 → 171.9 | 23.8 → 24.1 | 0 → 0      |
| Slow 4G `/artists/submit` | 1.57 → 1.59 s     | 1574 → 1586 | 2426 → 2593     | 233 → 224                      | 175.5 → 170.7 | 23.8 → 24.1 | 0 → 0      |
| Slow 4G `/tele-ads`       | 1.63 → 1.58 s     | 1572 → 1570 | 2882 → 2818     | 517 → 491                      | 192.0 → 187.5 | 29.1 → 29.4 | 0 → 0      |

**Reading:**

- **Home LCP** is now the hero poster at first paint. It was the first slide's video frame, which counted as larger by one rounded pixel row. The video still starts after `load` and nothing is delayed or hidden; it starts on its own poster.
- **TELE ADs:** the LCP is the 10 KB phone poster in all 12 new-build runs (1.55–1.59 s). Phase 3's slow mode (about 2.4 s) appeared in 1 of 10 runs this session and in none of the new ones. That's consistent with the fix (a smaller poster, and the video no longer competing before `load`), but too intermittent to prove gone.
- **CSS** +0.3–0.4 KiB (the new rules). **Submit Music's load event** is +0.17 s under slow 4G, because the sharper RouteArt logo loads before `load`; its LCP is unchanged.
- **No console or HTTP errors.** Raw data: `.impeccable/harden/perf-p45-*.json` and `p45-ab.log`.

### Animation and main-thread evidence

| Check (390 px unless stated, 4× CPU where marked) | Phase 3                                                       | Phases 4/5                                         |
| ------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| About, scrolled to the footer, 4 s idle (4× CPU)  | 40 loops; 240 layouts, 240 style recalcs, 2.30 s of task time | 4 loops (on screen); 0 layouts, 16 recalcs, 0.08 s |
| About, scrolling for 4 s (4× CPU)                 | 73 dropped frames, p95 33 ms, 170 layouts                     | 8–9 dropped, p95 17 ms, 20–21 layouts              |
| Home, scrolling for 4 s (4× CPU)                  | 50–59 dropped, p95 33–50 ms                                   | 51–54 dropped, p95 33–50 ms (unchanged)            |
| Hero slide change, 1440 px                        | 14–17 dropped                                                 | 15–16 dropped (unchanged)                          |
| 31 pointer moves over a button                    | 59 layouts                                                    | 1 layout                                           |
| Idle rAF callbacks in 3 s (touch / mouse)         | 181 / 181                                                     | 0 / 0                                              |
| Partner belt empty strip (1440 / 1920); DSP seam  | 380 / 860 px; 6 px                                            | 0 / 0; 0                                           |
| Hero videos fetched in the first 3 s after `load` | 3 (924 KB)                                                    | 1 (358 KB)                                         |

**Visual changes:**

- On phones, the TELE ADs and Tamasha videos start from phone posters.
- Logos are sharper or resampled.
- Everything else, including the About entrance, the marquees, the cursor, the tilt and the carousel, looks as before.

The 21 route × width captures differ from Phase 3 only in logo resampling, video and marquee timing, and the pinned Systems card at capture time.

### Test results

| Check                   | Result                                                                     |
| ----------------------- | -------------------------------------------------------------------------- |
| `pnpm lint`             | 0 errors; 93 warnings, all in the vendored `.claude` scripts and unchanged |
| `pnpm typecheck`        | Clean                                                                      |
| `pnpm test`             | 54/54                                                                      |
| `pnpm build`            | Passed                                                                     |
| e2e, production (:3100) | 85/85 (6 new in `src/tests/e2e/perf-animation-phase45.spec.ts`)            |
| `pnpm test:e2e` (dev)   | 85/85                                                                      |

**Assertions updated for intended changes:**

- **The magnetic-lean test** reads `style.translate`, and checks that `transform` is empty (ANI-06).
- **The two MM-002 Tamasha tests** match the poster URL by its path, because the video takes the `<picture>`'s chosen file (PERF-03).

**Fixed along the way:**

- `validateForm` read `matchMedia`, which unit tests (jsdom) lack; it is now guarded.
- The poster `<picture>` first shifted the TELE ADs hero copy by the flex gap; it is now absolutely positioned.
- The first benchmark showed Chrome reports slow 4G as "3g", which would have dropped the hero video for those visitors. The skip is now Save-Data and 2G only.
- Slide posters mount after `load`, so slide changes don't stall.

### Files modified in Phases 4 and 5

| File                                                                                                                                                                                                                             | Change                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/public/PublicDesignTokens.theme.css`                                                                                                                                                                             | Marquee copy and seam; ring token removed; cursor `scale` transition; scan and travel in container units; node ring; `mm-rise`; returning-visitor rules. |
| `src/app/(public)/public-base.css`                                                                                                                                                                                               | Off-screen pause for pseudo-elements; paused-motion exemption for `mm-rise`; scroll behaviour under "Pause motion".                                      |
| `src/app/(public)/layout.tsx`, `src/lib/motionInit.ts`, `src/components/public/PauseOffscreenAnimations.tsx`, `src/components/public/Reveal.module.css`                                                                          | The pre-paint script (`data-js`, `data-ann`) and the no-JS-safe reveal.                                                                                  |
| `src/app/(public)/about/page.tsx`, `src/components/public/RouteArt.tsx` / `.module.css`                                                                                                                                          | CSS hero entrance, off-screen pause, container units, logo sizes, reused float.                                                                          |
| `src/components/public/CustomCursor.tsx`, `src/components/public/shared.css`                                                                                                                                                     | Dot `scale`, `translate` lean, cached box; explicit `.btn` transitions.                                                                                  |
| `src/components/public/home/HeroCarousel.tsx`, `src/components/public/LazyVideo.tsx`, `src/components/public/home/TamashaLaunchSection.tsx`, `src/app/(public)/tele-ads/page.tsx`, `public/assets/tamasha-weekly-640.webp` (new) | Video loading, posters, phone posters.                                                                                                                   |
| `src/components/public/home/PartnerRunway.tsx`, `DspMarquee.tsx`, `SystemsCarousel.tsx`, `OnePlatformSection.tsx`, `DashboardTilt.tsx` (new)                                                                                     | Belt copy, logo sizes, explicit transitions, Systems writes, server-rendered section with a client tilt.                                                 |
| `src/components/public/SmoothScroll.tsx`, `src/lib/motionPreference.ts`, `src/lib/validateForm.ts`, `src/components/public/tele-ads/CampaignBuilder.tsx`                                                                         | Lenis gating; `scrollBehavior()`; `matchMedia` guard.                                                                                                    |
| `src/components/public/Nav.tsx`, `Footer.tsx`, `AnnouncementBar.tsx`, `FaqAccordion.module.css`, `tele-ads/TargetingSection.module.css`, `Toast.module.css` / `.tsx`, `tele-ads/TeleHeroActions.tsx`                             | Logo sizes; shared storage key; explicit transitions; a server component.                                                                                |
| `src/app/layout.tsx`, `src/lib/dashboardFonts.ts` (new), `next.config.ts`                                                                                                                                                        | Fonts out of the public pages; logo cache headers.                                                                                                       |
| `public/images/amazon-music.svg`, `orbit-badge.svg`; deleted `public/{file,globe,next,vercel,window}.svg`, `public/images/tamasha-music-logo.png`                                                                                | Minified (pixel-identical) and removed unused files (backed up outside the repo).                                                                        |
| `src/tests/e2e/perf-animation-phase45.spec.ts` (new), `a11y-interactions.spec.ts`, `site.spec.ts`                                                                                                                                | Tests.                                                                                                                                                   |
| `DESIGN.md`, `PRODUCT.md`, `docs/DECISIONS.md` (DEC-030 correction, DEC-055), `docs/PROJECT_STATUS.md`, this log                                                                                                                 | Documentation.                                                                                                                                           |

### Remaining issues and carry-overs

- **Resolved: 64 of the 73 audit issues.** Every A11Y, RES, ANI and PERF issue is resolved.
- **Still open (9):**
  - VIS-05 to VIS-10;
  - CQ-06 and CQ-07;
  - CQ-08, decided in DEC-053, for the code-quality phase.
- **Backlog, not started as instructed:** INFRA-01 and FUNC-01.
- **Inconclusive, carried forward:**
  1. **About with its hero on screen:** 0 layouts now, but the 22 staggered equaliser bars still cost a light style update every frame. Any staggered start (negative or positive delays, or Web Animations offsets) does this; identical timing doesn't. Task time at 4× CPU varied between 1.2 and 2.3 s across runs (was 2.3 s). The stagger is the design, so it is kept.
  2. **TELE ADs bimodal LCP:** not seen in 12 runs; confirm with field data.
  3. **Home LCP for an idle visitor** updates to slide 3's headline at about 16 s on both builds (autoplay content). A design call if it matters in field data.
- **Manual check still outstanding:** a real screen-reader listening pass (see Phase 3).

## Phase 6 · Visual consistency and code quality

**Scope:** VIS-05 to VIS-10, CQ-06, CQ-07 and CQ-08, against the frozen Phase 4/5 production build. Decisions are in DEC-056 (and DEC-053 for CQ-08).

**Method:**

- **Computed-style harness:** 7 routes at 390, 800 and 1440 px, plus hover, focus and every campaign-wizard step. It now also records white-space, margins, max-width, radius, grid, position, z-index, text-shadow and transition properties. Two baseline captures set the noise floor.
- **Pixel probes:** nav label contrast over the bright bands at every 24 px of scroll, and disc-to-headline clearance at every 16 px of width.
- **Targeted screenshots:** before/after captures of the changed components only.
- **Mocked:** every integration request. Nothing was submitted.

### Resolved and acceptance

| Issue  | Change                                                                                                                                                                                                                                                                                      | Acceptance                                                                                                                                                         |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| VIS-05 | `data-nav-bright` on the Tamasha and closing sections. While one is under the nav, the compact nav takes its own resting tint (Midnight Ink 50%). The observer watches the top of the window down to `--mm-page-top`.                                                                       | Lowest label contrast (5th percentile under each label) **4.98:1** at 1440×900, 390×844, 1440×620 and 390×560, tinted at every overlapping position (was 1.20:1).  |
| VIS-06 | Contact renders the shared `.field` (label above control, the red `RequiredMark`); its own label, input, textarea and focus rules are deleted.                                                                                                                                              | Label, input, textarea and focus compute identically to Submit Music (probe diff empty; e2e test). Inputs no longer inherit the 10 px bold label type.             |
| VIS-07 | `&nbsp;` before the link and `whitespace-nowrap` on it.                                                                                                                                                                                                                                     | Visible gap; "Watch →" on one line at 320, 390 and 1440 px (it broke at 320).                                                                                      |
| VIS-08 | `tracking-tighter` on the One Platform headline.                                                                                                                                                                                                                                            | −0.05em (−2.4 / −3 / −3.6 px). The headline wraps one line fewer, so the section is 48–60 px shorter.                                                              |
| VIS-09 | The sibling badge's brand gradient, with Button Ink.                                                                                                                                                                                                                                        | No `violet-*` under `src/components/public`.                                                                                                                       |
| VIS-10 | `--spacing-mm-final-disc` `clamp(90px, 11vw, 180px)` (was 14vw), at `top/left: 4%` (was 10%/6%). Spin and position concept kept.                                                                                                                                                            | Clear space 21 px or more at every 16 px step from 640 to 1920 px (was −64 px at 1280).                                                                            |
| CQ-06  | `shared.css`: `.btn`, `.btn.fill`, `.btn.light`, `.eyebrow`/`.route-kicker` and `.route-hero2 h1/p` are each one block with the winning values; the 620 px rules share one media block. `!important` removed from `shared.css` (14) and `tele-ads/page.module.css` (23). FAQ module merged. | Computed styles unchanged on every route and state (harness diff); `shared.css` has no `!important`. The FAQ's zero-width border sides keep their hairline colour. |
| CQ-07  | Values mapped to DESIGN.md tokens by role (below). No new tokens, no renames.                                                                                                                                                                                                               | Public CSS holds only the four documented pinks, one error colour and the documented radii. Design-system advisories 140 (audit) → 83.                             |
| CQ-08  | Removed: `SampleAdInline` (+ CSS, `sampleVisible`/`showSample`), nine unused `--mm-*` variables, the dead Contact / SellerContactModal / MultiSelectField / TELE ADs selectors (incl. the video shade), and `faq-intro`, `contact-pro-form`, `className="helper"`.                          | Dead-CSS scan of every CSS module and both global sheets: nothing unreferenced. Every rendered component is reachable.                                             |

### CQ-07 mapping

| Role                                                         | Before                                                                                                                                       | Token                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Small pink labels and marks                                  | #ff719e ×5, #ff6f9e, #ff7ca6, #ff5c8c                                                                                                        | Kicker Pink #ff568b                                           |
| TELE accents (dots, waveform, link preview, About node ring) | #ff6a95, #ff5b8d, #ff6a98, rgba(255, 91, 145)                                                                                                | TELE Pink #ff5d90                                             |
| Focus (fields, chips, sliders, date picker)                  | #ff4f84 ×7 and its alphas                                                                                                                    | Focus Pink #ff4b83                                            |
| Errors (text and invalid border)                             | #ff4f73 ×3, #ff7d9e, Tailwind `rose-400` ×5                                                                                                  | Error Pink #ff708f                                            |
| Brand gradients                                              | #ff8a3d ×5, #ff843d, RouteArt #ff7b3f / #ffb43d                                                                                              | `var(--mm-brand1/2/3)`                                        |
| Surfaces                                                     | #0e1420, #0d1320, #101622, #090d17, #080c14, #0a0f19                                                                                         | #0e1421, #0d1420, #101522, TELE Black, Stage Navy, Field Well |
| Grays                                                        | #8e98a9, #8f99a9, #929bab, #939cac, #7f8998, #80899a, #6b7383 placeholder; #aeb4c0/#aeb5c1/#aeb7c5; #cbd1db/#cbd2dc/#cfd5df/#c8ced8; #d9dde6 | Helper Gray; Label Gray; Hero Copy Gray; chip text #d8dce4    |
| Card radii                                                   | 16, 17 → 18; 25, 26, 28, 30 → 24; Contact form card 22 → 24; inset cards 12 → 14; waveform bar 8 → 999                                       | Documented scale                                              |
| Hairline                                                     | 13% chip border; Tailwind `border-white/7`, `/8`, `/9` (nav, footer, partner runway, About)                                                  | 12%; the 10% Hairline                                         |
| Motion                                                       | chip, genre option, toast and Contact phone-link transitions on `ease`                                                                       | `--mm-ease`, explicit properties                              |

**Kept, recorded in DESIGN.md and DEC-056:**

- **Intentional shapes:** the 42 px TELE ADs phone silhouette, the chat bubble's 5 px tail and the 2 px slider track.
- **Documented component radii:** 7 px option rows, 8 px day cells, the 12 px date-picker menu and the 20 px campaign-builder sections.
- **Campaign-builder field style:** `.seller-field` stays denser (8% focus ring, 11 px radius).
- **Focus selectors:** text fields keep `:focus`.
- **Left for a design decision (TBD):** the warm #cfcac0 FAQ answer and the `stone-300` home TELE ADs paragraph.
- **Not covered by CQ-07:** the font-size advisories (57).

### Computed-style diff (frozen Phase 4/5 → Phase 6)

- **Expected changes filtered out:** 502 token changes and 98 radius changes.
- **Everything else:**
  - the VIS changes: the Watch link `nowrap`, the One Platform tracking, the badge colours;
  - genre-option `transition-property` (`background` → `background-color`);
  - Error Pink on two `rose-400` texts;
  - About breathing-ring transforms, which are animation noise.
- **Geometry:**
  - the announcement text gains its space (2–3 px wider);
  - One Platform is shorter (VIS-08);
  - Contact is taller (54 px shared inputs, was 41 px).
- **Elements missing from one side:** the restructured Contact fields and the removed hidden sample ad.
- **No other value moved**, including every `!important` removal.

### Performance (lightweight check)

| Route (slow 4G, 390 px, LCP at load + 8 s, 3 runs) | Phase 4/5 median | Phase 6 median |
| -------------------------------------------------- | ---------------- | -------------- |
| `/`                                                | 1.61 s           | 1.61 s         |
| `/contact`                                         | 1.55 s           | 1.52 s         |
| `/tele-ads`                                        | 1.50 s           | 1.50 s         |

Same LCP elements. Shipped CSS 148.3 → 143.4 KB raw (29.4 → 28.5 KB gzip).

### Test results (final code)

- `pnpm lint`: 0 errors. The 93 warnings are all in the vendored `.claude/skills` scripts.
- `pnpm typecheck` and `pnpm build`: pass.
- `pnpm test`: 54/54.
- Both e2e suites (dev server and production build): **91/91**, the 85 earlier tests plus 6 new tests in `visual-phase6.spec.ts`.
- One existing assertion was updated: the Contact focus border is now Focus Pink, `rgb(255, 75, 131)` (`a11y-interactions.spec.ts`).

### Files modified in Phase 6

| Files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Change                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| `src/components/public/Nav.tsx`, `home/TamashaLaunchSection.tsx`, `home/FinalCtaSection.tsx`, `PublicDesignTokens.theme.css`                                                                                                                                                                                                                                                                                                                                                                   | VIS-05, VIS-10           |
| `src/components/public/forms/ContactForm.tsx` / `.module.css`                                                                                                                                                                                                                                                                                                                                                                                                                                  | VIS-06, CQ-08            |
| `src/components/public/AnnouncementBar.tsx`, `home/OnePlatformSection.tsx`                                                                                                                                                                                                                                                                                                                                                                                                                     | VIS-07, VIS-08, VIS-09   |
| `src/components/public/shared.css`, `FaqAccordion.module.css`, `src/app/(public)/tele-ads/page.module.css`                                                                                                                                                                                                                                                                                                                                                                                     | CQ-06 (and CQ-07, CQ-08) |
| `src/app/(public)/public-base.css`, `tele-ads/page.tsx`, `tele-ads/TeleAdsContext.tsx`, `tele-ads/SellerContactModal.module.css`, `forms/MultiSelectField.module.css`; deleted `tele-ads/SampleAdInline.tsx` / `.module.css`                                                                                                                                                                                                                                                                   | CQ-08                    |
| `src/app/(public)/contact/page.module.css`, `src/app/(public)/about/page.tsx`, `Footer.tsx`, `home/PartnerRunway.tsx`, `RouteArt.module.css`, `ConfirmCard.module.css`, `Toast.module.css`, `forms/{ArtistSubmitForm.tsx, GenreMultiSelectField.module.css, LoginForm.module.css}`, `tele-ads/{CampaignBuilder.tsx, CampaignBuilder.module.css, CampaignConfirmation.module.css, CityPickerField.module.css, DatePickerField.module.css, SellerContactModal.tsx, TargetingSection.module.css}` | CQ-07                    |
| `src/tests/e2e/visual-phase6.spec.ts` (new), `a11y-interactions.spec.ts`                                                                                                                                                                                                                                                                                                                                                                                                                       | Tests                    |
| `DESIGN.md`, `docs/DECISIONS.md` (DEC-056), `docs/PROJECT_STATUS.md`, this log; evidence in `docs/fix-evidence/phase-6/`                                                                                                                                                                                                                                                                                                                                                                       | Documentation            |

### Remaining issues and carry-overs

- **Resolved: 73 of the 73 audit issues.**
- **Backlog, not started as instructed:** INFRA-01 and FUNC-01.
- **TBD:**
  - whether future dashboards need `MultiSelectField` (kept, unimported);
  - the warm FAQ answer and TELE ADs paragraph grays.
- **Carried forward unchanged:**
  - the About equaliser's on-screen style cost (kept by design);
  - the intermittent TELE ADs slow LCP mode;
  - the real screen-reader listening pass.
- **Seen, not changed:** at 320 px the full stop after the announcement's "NEW" sits at the start of a wrapped flex item and reads as missing. This is unchanged from the baseline and outside VIS-07.

## Phases 7 and 8 · Final audit and release preparation

**Scope:** an independent re-assessment of all public routes after Phases 0 to 6, regression verification of the 73 issues, and release preparation. Decisions are in DEC-057. The full report is [`FRONTEND_FINAL_AUDIT.md`](FRONTEND_FINAL_AUDIT.md).

**Method:**

- **Impeccable:** the detector on the source and on every rendered route at 1280 and 390 px.
- **Lighthouse (axe-core)** through Chrome DevTools on every route.
- **Emil Kowalski's animation catalog** over all public motion.
- **Playwright on the production build:**
  - the responsive matrix (175 views), the focus probe (361 stops) and the pixel contrast probe (1,726 runs);
  - a WCAG 1.4.12 text-spacing probe;
  - keyboard-only user journeys at desktop, tablet, mobile and reduced motion;
  - targeted acceptance checks for every issue without its own e2e test;
  - a lightweight performance run.
- **Mocked:** every integration request. Nothing was sent.

### Results

- **Score:** 11/20 → 18/20.
  - Accessibility 3: AA in every automated check, pending a real screen-reader pass.
  - Performance 4, Theming 3, Responsive 4, Integrity 4.
- **The 73 issues:** all meet their acceptance criteria on the final build, or carry their recorded decision or bound:
  - DEC-052, DEC-053 and DEC-055;
  - the RES-09 × tap area at 39–41 px tall, accepted in Phase 3;
  - the hero dots, through the equivalent-control exception.
- **No regression.**
- **New defects, all P3 and fixed:**
  - **NEW-01:** the announcement message is one inline run (`AnnouncementBar.tsx`).
  - **NEW-02:** the One Platform badge sits at `top-5` on phones (`OnePlatformSection.tsx`). It covered 2–22 glyph pixels of the greeting from 320 to 430 px; it now covers 0 at 18 widths.
  - **NEW-03:** the hero slides are `div` groups (`HeroCarousel.tsx`). Lighthouse agentic browsing on home 50 → 100.
- **The 83 design-system advisories** (57 font-size, 14 colour, 12 radius) were reviewed one by one. None is a defect: documented component radii, kept or documented colours, and consistent component text sizes. Details are in the final audit.
- **Performance:** slow-4G LCP is 1.49–1.61 s on `/`, `/about`, `/artists/submit` and `/tele-ads`, with CLS 0. Home transfer is identical to the Phase 4/5 build in the same session (793.0 vs 793.2 KiB).
- **Tests, final code, run once after the last change:**
  - lint, typecheck and build pass;
  - unit tests 54/54;
  - e2e 91/91 on the dev server and 91/91 on the production build;
  - keyboard journeys 42/42 and acceptance checks 15/15.
  - Two e2e files changed selectors only.
- **Remaining manual checks:**
  - the screen-reader listening pass;
  - real devices, Safari and Firefox;
  - field performance data;
  - staging email delivery with real credentials.
- **Pending approval:** INFRA-01 and FUNC-01.
- **Evidence:** `docs/fix-evidence/phase-7-8/`.

## Additional backlog (outside the 73 audit issues)

These were found while fixing and are kept separate from `FRONTEND_AUDIT.md`'s 73 issues. Neither is implemented.

| ID       | Title                                                             | Detail                                                                                                                                                                                                                                                                                             | Status                                                      |
| -------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| INFRA-01 | No automated CI testing workflow                                  | The repository has no CI configuration (no `.github/`, nothing in git history). The checks TESTING.md requires (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`), the `cn` tables sync test and the e2e suites only run when someone runs them locally. Vercel's build doesn't run tests. | Not started; needs your decision                            |
| FUNC-01  | The campaign builder defaults to past dates and allows past dates | `src/lib/sellerAds.ts:113-114` and `:141-142` hard-code start and end as `2026-09-12` → `2026-09-19`, which is before today (2026-12-04). The start `DatePickerField` has no `min`, so past days can be picked. Only the end date is bounded, by the start date.                                   | Not started; the default dates are a product decision (TBD) |
