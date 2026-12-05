// @ts-check

/**
 * The project's extension of the `cn` class-merge config: the public site's own
 * theme tokens (`src/components/public/PublicDesignTokens.theme.css`), each
 * registered under the scale it really belongs to, so it only conflicts with
 * its own kind.
 *
 * The stock config reads unknown `text-mm-*` values as a text colour, so
 * `cn("text-mm-11 font-bold text-white")` dropped the size (CQ-01 / VIS-01 in
 * docs/FRONTEND_AUDIT.md). It also misfiled `shadow-mm-cta` (shadow colour),
 * `bg-mm-grid` / `bg-mm-hero-shade` / `bg-mm-record` (background colour) and
 * `text-shadow-mm-hero` (text-shadow colour).
 *
 * Deliberately not registered:
 * - `leading-mm-*`: as a `leading` class it would be removed by any later
 *   `text-*` size (e.g. the About hero), while Tailwind v4 still lets the
 *   explicit leading win in CSS. Unregistered, it passes through untouched.
 * - spacing, `z-mm-*`, `grid-cols-mm-*`, `transition-mm-*`, `size-mm-*`: unknown
 *   to the merger, so they pass through untouched and never conflict wrongly.
 * - colour tokens (`bg-mm-ink`, `text-mm-paper`, …): already merged as colours.
 *
 * This file is compiled ahead of time into `cn-tables.ts`, so the browser ships
 * only the merge engine and its tables, not the config compiler (DEC-047).
 * After editing it, run `pnpm cn:tables`. `src/tests/cn.test.ts` fails while
 * the tables are out of date.
 *
 * @type {import("cn/config").ConfigExtension}
 */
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

export default cnConfig;
