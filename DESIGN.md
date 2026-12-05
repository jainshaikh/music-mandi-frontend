---
name: Music Mandi
description: "Release. Track. Get Paid."
colors:
  midnight-ink: "#070a12"
  stage-navy: "#080c17"
  tele-ink: "#0b101b"
  tele-black: "#090d16"
  form-surface: "#0e1421"
  field-well: "#090e18"
  faq-surface: "#0c111c"
  modal-surface: "#0b121e"
  dashboard-slate: "#0f172b"
  mandi-pink: "#ff1972"
  ember-orange: "#ff7a3d"
  marigold: "#ffb13b"
  kicker-pink: "#ff568b"
  tele-pink: "#ff5d90"
  focus-pink: "#ff4b83"
  error-pink: "#ff708f"
  tamasha-yellow: "#ffd230"
  paper: "#f7f4ef"
  stage-white: "#f7f7fb"
  white: "#ffffff"
  button-ink: "#090d18"
  lead-gray: "#cad5e2"
  hero-copy-gray: "#cdd3de"
  label-gray: "#aeb6c4"
  muted-gray: "#90a1b9"
  helper-gray: "#8e98a8"
  hairline: "rgba(255, 255, 255, 0.1)"
  field-border: "#62748e"
  menu-hairline: "#333333"
typography:
  display:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(64px, 8.6vw, 142px)"
    fontWeight: 700
    lineHeight: 0.82
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "72px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.05em"
  headline-route:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(54px, 7vw, 110px)"
    fontWeight: 400
    lineHeight: 0.94
    letterSpacing: "-0.055em"
  closer:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(44px, 9vw, 118px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
  lead:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.25
  route-lead:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(15px, 1.35vw, 20px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  accent-serif:
    fontFamily: "Georgia, 'Times New Roman', serif"
  eyebrow:
    fontFamily: "'Courier New', monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.12em"
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "11px"
    fontWeight: 400
    letterSpacing: "0.08em"
  button:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    letterSpacing: "0.055em"
  nav-link:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "9px"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  button: "9px"
  field: "10px"
  field-seller: "11px"
  card-sm: "14px"
  card: "18px"
  card-lg: "22px"
  form-card: "24px"
  pill: "999px"
spacing:
  gutter: "clamp(18px, 2.5vw, 42px)"
  page-max: "1440px"
  section-sm: "64px"
  section: "96px"
  section-lg: "112px"
  announcement: "34px"
  page-top: "106px"
  page-top-mobile: "92px"
components:
  button-fill:
    backgroundColor: "{colors.mandi-pink}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "13px 18px"
  button-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "13px 18px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "13px 18px"
  input-field:
    backgroundColor: "{colors.field-well}"
    textColor: "{colors.white}"
    rounded: "{rounded.field}"
    padding: "14px 15px"
  input-seller:
    backgroundColor: "{colors.tele-black}"
    textColor: "{colors.white}"
    rounded: "{rounded.field-seller}"
    padding: "12px"
  card-form:
    backgroundColor: "{colors.form-surface}"
    rounded: "{rounded.form-card}"
    padding: "clamp(22px, 4vw, 50px)"
  card-system:
    backgroundColor: "{colors.dashboard-slate}"
    rounded: "{rounded.card}"
    padding: "32px"
  card-modal:
    backgroundColor: "{colors.modal-surface}"
    textColor: "{colors.white}"
    rounded: "{rounded.card-lg}"
    padding: "34px"
  faq-item:
    backgroundColor: "{colors.faq-surface}"
    rounded: "{rounded.card-sm}"
    padding: "0 20px"
  chip-genre:
    backgroundColor: "{colors.field-well}"
    textColor: "#d8dce4"
    rounded: "{rounded.pill}"
    padding: "5px 11px"
  toast:
    backgroundColor: "{colors.white}"
    textColor: "#0a1118"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  announcement-bar:
    backgroundColor: "{colors.mandi-pink}"
    textColor: "{colors.button-ink}"
    height: "{spacing.announcement}"
  nav-bar:
    backgroundColor: "rgba(7, 10, 18, 0.5)"
    textColor: "{colors.white}"
    padding: "14px clamp(18px, 2.5vw, 42px)"
---

# Design System: Music Mandi

This document describes the public marketing site **as it is built today**: home, About, Contact, Submit Music, TELE ADs, and the campaign builder. It records the current design for preserving and polishing it. It is not a proposal. Values come from the source code and from styles measured in the running site (Dec 2026).

Where to find the styles:
- **Tokens:** `src/app/(public)/public-base.css` (the `--mm-*` variables) and `src/components/public/PublicDesignTokens.theme.css` (Tailwind theme tokens and custom classes).
- **Shared building blocks:** `src/components/public/shared.css` (`.btn`, `.eyebrow`, `.field`, `.form-card`, …).
- **Older styling:** the CSS Modules that remain under `forms/`, `tele-ads/`, and a few standalone components.

Anything that varies without a clear reason is listed under **Known Inconsistencies** at the end. Those values describe what exists; they are not standards to copy.

## Overview

**Creative North Star: "The Midnight Stage"**

Music Mandi is a dark venue lit by one hot stage light. The room is a near-black, blue-tinted navy. The light is a single pink → orange → marigold gradient, used on the call to action, the key headline word, and the announcement strip. Everything else stays in the dark so that gradient carries the attention. Headlines are set huge and tightly tracked in plain Arial bold, so they read like a gig poster. Each headline gets one word of Georgia italic, which gives the heavy type a human voice. Small monospace labels in Courier New sit above each headline and set the tone.

The site is loud at the top and calm in the details. Most sections open with an oversized headline over generous dark space, with short supporting copy in muted slate. The site is full of motion, and the motion is about music: records and orbits spinning, equaliser bars, logo strips scrolling sideways, a custom cursor dot, and buttons that lean toward the pointer. Every animation shares one easing curve and pauses when its section scrolls out of view or the visitor asks for reduced motion (in the system settings, or with the footer's "Pause motion"). Depth comes from coloured glows and soft hairline borders, not from stacked grey shadows.

The Tamasha launch section is the one deliberate exception: a full-bleed yellow band with black type. It is the only place the stage lights come up.

**Key Characteristics:**
- Dark-only public site: navy and ink backgrounds; light surfaces only for the light button, the toast, and the Tamasha band.
- One brand gradient (Mandi Pink → Ember Orange → Marigold) carries every call to action and the key headline word.
- Arial display type at 0.82–1.0 line height with tracking pulled tight (−0.05em to −0.075em).
- One word of Georgia italic per headline; Courier New uppercase labels at 10px.
- Hairline borders (white at 10–14%) and pink glows instead of grey drop shadows.
- Continuous music-themed motion on one shared ease-out curve, with reduced-motion and off-screen pausing built in.

## Colors

A blue-black stage, one warm three-stop gradient, and a family of soft slate grays for reading text.

### Primary
- **Mandi Pink** (#ff1972): the first stop of every brand gradient and the core of the brand. It drives the gradient-fill button, the gradient headline word, the active hero dot, checkbox accents, and the glows behind calls to action. It is never used as a large flat fill on its own.
- **Ember Orange** (#ff7a3d): the second gradient stop. It appears only paired with Mandi Pink, at 90° in buttons and left-to-right in headline text.
- **Marigold** (#ffb13b): the third stop. It appears only in the full three-stop gradient: the announcement bar (left to right) and the closing call-to-action section (diagonal).

### Secondary
- **Kicker Pink** (#ff568b): the colour of the inner-page label above the headline, and of small pink labels in the forms.
- **TELE Pink** (#ff5d90): the TELE ADs accent, used for the italic "ADs" in the TELE ADs heading and the pink dots on the About page.
- **Focus Pink** (#ff4b83): the border colour of a focused field, paired with a 3px pink ring.
- **Error Pink** (#ff708f): error text under an invalid field.

### Tertiary
- **Tamasha Yellow** (#ffd230, Tailwind `amber-300`): the background of the Tamasha launch section, with near-black (#0a0a0a) text. It is the only light section background.

### Neutral
- **Midnight Ink** (#070a12): the darkest surface. Used for the footer, the Fair Rights and FAQ sections, the mobile menu, the nav bar's translucent tint, and the outer band of the keyboard focus ring.
- **Stage Navy** (#080c17): the default page background, set on `body` and on every inner page. It sits over a fixed background layer with two faint glows (pink at 11% top-left, orange at 10% top-right) and a vertical gradient from Midnight Ink to #090e19.
- **TELE Ink** (#0b101b) / **TELE Black** (#090d16): the TELE ADs surfaces. TELE Ink is the home TELE ADs section; TELE Black is the video well and the campaign-builder field background.
- **Form Surface** (#0e1421): the form card behind Submit Music.
- **Field Well** (#090e18): the inside of marketing-form inputs and genre chips.
- **FAQ Surface** (#0c111c): the background of each FAQ item.
- **Modal Surface** (#0b121e): the modal card.
- **Dashboard Slate** (#0f172b, Tailwind `slate-900`): the "Nine Systems" cards and the sample dashboard panel on the home page.
- **Paper** (#f7f4ef): warm off-white text on Midnight Ink (footer, mobile menu, FAQ section).
- **Stage White** (#f7f7fb): default body text. Headings and buttons use pure **White** (#ffffff).
- **Button Ink** (#090d18): the text colour of the light button, and of all text on the brand gradient (gradient buttons, the announcement bar, the closing section, the active Nine Systems card, selected chips and steps).
- **Lead Gray** (#cad5e2, `slate-300`): large supporting paragraphs under section headlines.
- **Hero Copy Gray** (#cdd3de): the supporting paragraph under an inner-page hero headline.
- **Label Gray** (#aeb6c4): form field labels.
- **Muted Gray** (#90a1b9, `slate-400`): secondary text, social links, FAQ intro copy, DSP logo names, the footer's bottom line, inactive hero slide dots.
- **Helper Gray** (#8e98a8): helper text, empty states, fake placeholders.
- **Hairline** (white at 10%): section dividers and card borders. Form cards, the FAQ and chips use 12%, and genre chips and dropdowns 14%; see Known Inconsistencies.
- **Field Border** (#62748e, Tailwind `slate-500`): the outline of every idle text field, select, search field and the date trigger, on every form. It measures 3.8:1 or better against the field's fill and the surface around it, so a field can be found by its edge (WCAG 1.4.11). CSS: `--mm-field-border`.
- **Menu Hairline** (#333333): the dividers between mobile-menu links.

### Named Rules
**The One Light Rule.** The pink → orange (→ marigold) gradient is the only light on stage. It appears only on calls to action, at most one gradient word per headline, the announcement bar, the active carousel dot, and the closing call-to-action band. Body text, cards and borders never take it.

**The Dark Room Rule.** Public pages are dark. A light background is allowed in exactly three places: the light button, the toast, and the Tamasha Yellow band.

## Typography

**Display Font:** Arial (with Helvetica, sans-serif)
**Body Font:** Arial (with Helvetica, sans-serif)
**Accent Font:** Georgia italic (with "Times New Roman", serif)
**Label/Mono Font:** Courier New (with monospace)

**Character:** These are deliberately system fonts. No web font is downloaded, which keeps pages fast on slow connections. The personality comes from scale and tracking rather than the typeface: Arial at poster size with tight letter-spacing, interrupted by one word of Georgia italic and introduced by a small typewriter-style Courier label.

### Hierarchy
- **Display** (700, `clamp(64px, 8.6vw, 142px)`, 0.82 line height): the home hero headline only. Tracking −0.075em, with a soft shadow behind the text (0 4px 34px at 38% black). On phones (below 620px) it switches to 15vw. One or two words are set in gradient text.
- **Headline** (700, 48→72px or 60→96px depending on the section, line height 1): home and About section headlines. Tracking −0.05em, `text-balance`. TELE ADs is the biggest at 72→128px.
- **Headline, inner pages** (400, `clamp(54px, 7vw, 110px)`, 0.94): the headline under the hero label on Submit Music, Contact, TELE ADs and the campaign builder. Tracking −0.055em; below 620px it switches to 13vw at 0.98. Inner-page headlines are deliberately lighter (400) than the home and About headlines (700).
- **Closer** (700, `clamp(44px, 9vw, 118px)`, uppercase): the "Put Your Music on the World Stage" headline in the closing section.
- **Title** (400, 24→48px, uppercase, −0.05em): "Nine Systems" card titles. Modal titles are 36px at −0.04em.
- **Lead** (400, 18→24px, up to 30px on large screens): the paragraph under a section headline, in Lead Gray, usually capped at about 42rem wide.
- **Lead, inner pages** (400, `clamp(15px, 1.35vw, 20px)`, line height 1.55): the paragraph under an inner-page hero headline, in Hero Copy Gray, max 680px wide.
- **Body** (400, 16px, line height 1.5): default text.
- **Eyebrow** (Courier New 400, 10px, tracking 0.12em, uppercase, line height 1.4): the small label above a section headline ("FAQ", "A service by Music Mandi", "Free to submit. Global from day one."). It inherits the section's text colour. The inner-page version is bold 700 in Kicker Pink.
- **Label** (400, 11px, tracking 0.08em, uppercase): form field labels, in Label Gray.
- **Button** (800, 10px, tracking 0.055em, uppercase): all `.btn` text.
- **Nav link** (400, 9px, uppercase; 8px between 950 and 1180px): desktop nav links.
- **Small caps** (12px, tracking 0.1em, uppercase): the footer nav links (white) and the footer tagline (Muted Gray). The footer social links are the same 12px uppercase with lighter tracking (0.025em).

### Named Rules
**The One Italic Word Rule.** Each headline puts one word or phrase in Georgia italic ("Everything Your Release Needs, *In One Place*"; "You Keep What *You Own*"; "on the *World Stage*"). The italic inherits the headline's weight, except in the closing section, where it is set to regular.

**The Poster Tracking Rule.** Display and headline type always have negative tracking (−0.04em to −0.075em) and line height 1 or tighter. Arial at normal tracking reads as body text, not as a headline.

**The Typewriter Label Rule.** Section labels are always Courier New, 10px, uppercase, tracked to 0.12em. Labels never use Arial.

## Layout

**Page frame.** The side margin (gutter) is `clamp(18px, 2.5vw, 42px)`. It is the left/right padding of every full-bleed section and the nav. Inner-page content sits in a wrapper of `min(1440px, 100% − 2 × gutter)`, centred. Inner pages start from one shared offset, 106px down (92px below 620px wide; `--mm-page-top`): PageShell uses it, and the campaign builder adds 16px to it because it has no hero above its heading. Home sections are full-bleed and set their own padding.

**Section rhythm.** Sections stack edge to edge with no gaps; changes of background mark the boundaries:
- **Vertical padding:**
  - most sections: 64px on mobile, 96px from 768px up;
  - the "One Platform" section: 80 → 112px;
  - the closing call to action: 70px plus the gutter.
- **Side padding:** the gutter at every width (18px on phones) for the nav, the footer, every home section and the campaign builder; inner pages get the same edge from the page wrapper. Cards keep their own inner padding, and full-bleed backgrounds still run to the screen edge.

The home page sections, in order:
1. Hero (Stage Navy, video, background grid)
2. Partner logo strip (Stage Navy, hairlines top and bottom)
3. One Platform (Stage Navy)
4. Nine Systems (Stage Navy, pinned horizontal scroll, 360vh tall)
5. DSP logo strip (Stage Navy)
6. Fair Rights (Midnight Ink)
7. Tamasha launch (Tamasha Yellow)
8. TELE ADs (TELE Ink, a card inside the section)
9. FAQ (Midnight Ink)
10. Closing call to action (three-stop gradient)
11. Footer (Midnight Ink)

**Grids.** Most two-column sections put the headline on the left and the supporting copy or media on the right, collapsing to one column on phones:
- **Even split (1fr / 1fr):** One Platform, Fair Rights.
- **Uneven splits:**
  - TELE ADs card: 1.1fr / 0.9fr;
  - FAQ: 0.65fr / 1.35fr;
  - DSP strip: 4 / 8 of 12 columns;
  - inner-page hero: `minmax(0, 1.05fr) minmax(320px, 0.75fr)` with an 8vw gap, one column below 950px;
  - footer: 1fr / auto.
- **Nav:** three columns: `minmax(180px, 1fr) auto minmax(190px, 1fr)`.

**Breakpoints.** The site's own three breakpoints are the system for every shared layout change:
- **`mm-sm` (620px): phone layout.**
  - The hero media stacks above the text, and the announcement bar grows to 38px.
  - Inner pages start 92px down, and form grids go to one column (Submit Music, Contact, the campaign builder's field rows and its contact dialog).
  - The ad preview goes to one column, and the inner-page headline switches to 13vw.
- **`mm-md` (950px): tablet layout.**
  - The nav collapses to a hamburger menu and the custom cursor turns off.
  - Two-column heroes stack (inner pages, Contact, TELE ADs), the campaign builder's summary drops below the form, and the FAQs on `/` and `/tele-ads` go to one column.
- **`mm-lg` (1180px):** the nav tightens.

CSS Modules write them as `max-width: 619.98px` / `949.98px` so they switch at the same width as Tailwind's `max-mm-*` variants and the JavaScript media queries; there is no width where two parts of a page are in different modes.

Two kinds of component-specific steps are kept on purpose:
- **1100px:** the TELE ADs targeting lab (and the precision headline's width), because its four floating cards need that much room beside the copy.
- **Tailwind's sm 640 / md 768 / lg 1024 / xl 1280:** the internal column and size steps of the Tailwind-era home and About sections (for example Fair Rights splitting into two columns at 768px).

**Density.** Marketing sections are airy: a headline, a short paragraph, one or two buttons, plenty of empty space. Forms are denser:
- 8px between a label and its input;
- fields arranged in a two-column grid that drops to one column on phones;
- the form card's padding scales from 22px to 50px.

## Elevation & Depth

Depth is mostly coloured light and lines, not stacked grey shadows. Surfaces separate by small steps in darkness (Midnight Ink → Stage Navy → Form Surface → Dashboard Slate) plus a white hairline at 10–14% opacity. Pink glows lift calls to action. Large, soft black shadows appear only under floating media frames and cards (the dashboard sample, the TELE ADs card, the Tamasha video, the About photos). Frosted-glass blur is used twice: on the nav and behind modals.

### Shadow Vocabulary
- **Gradient button glow** (`box-shadow: 0 12px 32px rgba(255, 25, 114, 0.18)`): under every gradient-fill button.
- **Nav button glow** (`box-shadow: 0 8px 28px rgba(255, 25, 114, 0.16)`): under the nav's "Submit Music" button.
- **Focus ring** (`box-shadow: 0 0 0 3px rgba(255, 25, 114, 0.12)`): on focused marketing-form inputs, together with a Focus Pink border. Campaign-builder fields use the same ring at 8%.
- **Keyboard focus ring** (`outline: 2px solid #fff; outline-offset: 2px; box-shadow: 0 0 0 6px var(--mm-ink)`): on every link, button, `summary`, chip and other focusable control when it is focused from the keyboard (`:focus-visible`, so never on a mouse click). The white line and the Midnight Ink band around it keep at least 3:1 against any surface: navy, the gradient bands, Tamasha Yellow, and photos or video. On gradient buttons it replaces the glow while focused. The announcement × uses a tighter version (offset 0, 4px band) so the ring stays on screen. The campaign builder's age range draws the same tones on the focused thumb instead (Midnight Ink 2px, white 2px, Midnight Ink 2px), because its two thumbs share one track. Fields keep their own Focus ring above. Headings that take focus after a form is sent or a wizard step changes draw no ring. Defined at the end of `shared.css` (the thumb ring in `CampaignBuilder.module.css`).
- **Floating frame** (Tailwind `shadow-2xl`, `0 25px 50px -12px rgb(0 0 0 / 0.25)`): the TELE ADs card, the Tamasha video frame, the dashboard sample, About photo cards.
- **Dropdown** (`box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35)`): every picker and autocomplete menu.
- **Pink aura** (Tailwind `shadow-mm-brand-1/30–/70`): the floating gradient badges and dots on the About page.
- **Headline shadow** (`text-shadow: 0 4px 34px rgba(0, 0, 0, 0.38)`): the home hero headline over video.
- **Frosted glass:** the nav (18px blur over Midnight Ink at 50%) and the modal overlay (9px blur over `rgba(2, 5, 9, 0.75)`).

### Layering
Stacking order, top to bottom:
1. Custom cursor (9999) and its ring (9998). While a modal is open they are moved into the browser's top layer, above the modal.
2. Modal: a native `<dialog>` opened in the browser's top layer, above every z-index (its old `z-index: 2000` no longer decides anything).
3. Toast (2500)
4. Announcement bar (900)
5. Nav (850)
6. Mobile menu (840)
7. Dropdowns (20)

### Named Rules
**The Glow, Not Shadow Rule.** Calls to action lift with a pink glow (rgba 255, 25, 114 at 16–18%), never with a grey drop shadow. Grey/black shadows belong only to floating media frames and dropdowns.

## Shapes

Gently rounded rectangles, with full circles and pills reserved for anything round in the real world (logos, records, dots, chips). The site's Tailwind corner sizes are scaled from shadcn's 10px base, so they differ from Tailwind's own defaults:
- `rounded-lg` = 10px
- `rounded-xl` = 14px
- `rounded-2xl` = 18px
- `rounded-3xl` = 22px

Where each size is used:
- **Buttons:** slightly rounded corners (9px).
- **Inputs:** 10px (marketing forms) and 11px (campaign builder). Dropdown menus are 10px; the date picker is 12px.
- **Cards:** 14px (FAQ items), 18px (Nine Systems cards, TELE ADs page cards), 22px (modal, the home TELE ADs card, About photo frames), 24px (form card). The Tamasha video frame and the TELE ADs video well use 18px on phones and 22px on desktop.
- **Pills and circles:**
  - pills (999px): genre chips, the toast;
  - the active hero dot: 20px rounded ends;
  - full circles: the logo, the hero arrows, the spinning discs, the cursor.
- **Kept on purpose, off the card scale:** the 42px TELE ADs phone silhouette, the campaign preview chat bubble's 5px tail, the 2px slider track, and the 20px campaign-builder sections.
- **Borders:** always 1px. On dark surfaces they are white at 10–14% (the Hairline is 10%); outlined buttons use the text colour. The upload area is the only dashed border (Mandi Pink at about 55%).
- **Geometry motifs:**
  - the vinyl record, drawn as a repeating radial gradient;
  - the centre badge (the orbit ring that once surrounded it is intentionally not rendered: DEC-053);
  - concentric "breathing" circles;
  - a 54px background grid of 1px lines at 3.5% white, faded at the top and bottom.

## Components

### Buttons
Bold, compact, uppercase, and leaning toward the pointer. They are small on purpose; the headline does the shouting.
- **Shape:** slightly rounded (9px), 1px border, padding 13px 18px, 10px gap between icon and text.
- **Gradient fill (main call to action):**
  - Mandi Pink → Ember Orange gradient at 90°, Button Ink text, transparent border;
  - Gradient button glow;
  - used for "Submit Your Music", "Create a Campaign" and form submits.
- **Light:** white background, Button Ink text, white border. Used for secondary calls to action on dark sections ("Explore TELE ADs") and the mobile-menu "Submit Music".
- **Outline (base `.btn`):** transparent background with a 1px border in the text colour. In the closing section it sits on the gradient in Button Ink, text and border ("Talk to Our Team").
- **Nav call to action:** a light button overridden to the pink → orange gradient (Button Ink text) with no border and the Nav button glow. Padding tightens to 10px 12px between 950 and 1180px.
- **White on gradient:** the "Get Started" button in the closing section: white background, near-black text, no glow.
- **Hover:** lifts 3px over 0.35s on the shared curve. With a mouse, and unless reduced motion is on, buttons also lean toward the pointer, 8% of the offset sideways and 12% vertically.
- **Focus:** the Keyboard focus ring (see Shadow Vocabulary), only when focused from the keyboard.
- **Round icon buttons:** the hero previous/next arrows are 38px circles with a translucent dark fill (`rgba(10, 12, 20, 0.6)`) and a 20% white border. The slide dots are 8px Muted Gray circles with a 1px Midnight Ink edge (invisible on dark areas, it keeps them readable over the photos); the active one stretches to a 28px gradient pill. The dots stay 8px: they meet the 24px target-size rule through the previous/next buttons, which do the same job, and larger dots would overlap. A third round button of the same style, between the dots and "next", pauses and plays the slideshow (pause/play icon).
- **Video button:** each autoplaying video has the same round icon button in its bottom-right corner (12px in), pausing and playing it.
- **Skip link:** a light button fixed 8px from the top-left corner, hidden above the viewport until it takes keyboard focus; it is the first Tab stop on every page.

### Chips
- **Genre option:** a pill with padding 5px 11px, Field Well background, 14% white border, #d8dce4 text at 12px.
  - Hover/focus: the border turns pink at 35% and the background takes a 6% pink tint, with a 0.15s transition.
- **Selected badge** (genre and city pickers): a pill with a 12% pink fill, a 35% pink border, white 12px text, and a 16px round remove button.
- **Campaign-builder chip:** a pill with padding 10px 13px on TELE Black, #d8dce4 text and a 12% white border. Selected: a pink-to-orange tint at 135° with a Focus Pink border and white text.
- **Targeting chip** (TELE ADs page): padding 9px 13px on #101622. Selected (`.on`): the full brand gradient with a pink glow and Button Ink text.

### Cards / Containers
- **Form card:** Form Surface background, 1px border at 12%, 24px radius, padding `clamp(22px, 4vw, 50px)`, max 1040px wide.
- **Nine Systems card:** Dashboard Slate background, 12% border, 18px radius, padding 32px (24px on phones).
  - Inactive cards sit at 50% opacity and 95% scale; the active card is at full opacity and size and takes the brand gradient.
  - Large Georgia italic number, uppercase title and description: white at rest (number at 80%), Button Ink on the active card (number at 80%), crossfading over 0.5s.
- **TELE ADs card:** near-black (#0a0a0a) panel inside TELE Ink, 22% Mandi Pink border, `shadow-2xl`, 560px minimum height, 1.1fr / 0.9fr text/video split.
- **Campaign-builder sections:** #101522 panels, 10% border, 20px radius, 22px padding. A highlighted section adds a 45% pink border.
- **Inner-page cards** (contact routes, TELE ADs "precision" steps): #0d1420 / #0e1421, 10% border, 18px radius, 24–26px padding. The Contact form card is a form card: Form Surface, 24px radius.
- **About photo frames:** 3% white fill, Hairline border, 18–22px radius, `shadow-2xl`.
  - Photos slowly zoom on hover.
  - Desktop pairs are tilted ±1° and offset vertically.

### Inputs / Fields
- **Marketing field (`.field`)**, used by Submit Music and Contact:
  - Field Well background, white text, Field Border outline, 10px radius, padding 14px 15px, no outline;
  - label above in the Label style, 8px gap;
  - textarea at least 125px tall, resizable vertically.
- **Focus:** the border turns Focus Pink and a 3px pink ring at 12% appears.
- **Error:** the border turns Error Pink and an 11px Error Pink message appears below; form-level errors use Error Pink too. Required fields carry a red asterisk (`RequiredMark`).
- **Helper text:** 11px Helper Gray.
- **Campaign-builder field (`.seller-field`):** a deliberately different, denser style: TELE Black background, 11% border, 11px radius, 12px padding, dark-mode date controls. The label is 12px extra-bold (800), not uppercase. Focus is a Focus Pink border with an 8% ring.
- **Dropdowns** (artist search, genre, multi-select, city): open 6px below the field, #0d1420 background, 14% border, 10px radius, 6–8px padding, Dropdown shadow. In the artist search and genre lists, the option picked with the arrow keys uses the hover style.
  - Option rows: 7px radius, hover at 6% white.
  - Checkbox accent: Mandi Pink.
- **Date picker:** a 280px menu with a 12px radius. Day cells have 12px numbers and an 8px radius; today has a 50% pink outline; the selected day is the pink → orange gradient at 135°, in bold Button Ink.
- **Sliders:** 4px track at 15% white, Focus Pink fill, a 16px thumb with a 2px white border.

### Navigation
- **Announcement bar:**
  - fixed at the very top, 34px tall (38px on phones);
  - three-stop gradient from left to right, bold Button Ink text, logo mark on the left;
  - "NEW. Tamasha Music is live…" plus a bold "Watch →" link (after a non-breaking space; it never wraps) and a × to dismiss (a 44px-wide tap area that runs to the screen edge);
  - dismissing it slides it up out of view (0.45s on the shared curve), the nav moves up to the top, and the choice is remembered.
- **Nav bar:**
  - fixed directly below the announcement bar, three columns, uppercase with 0.08em tracking;
  - Midnight Ink at 50% with an 18px frosted blur and a Hairline bottom border;
  - padding 14px vertically, shrinking to 10px with a fully transparent background after 80px of scrolling;
  - over the two bright bands (the Tamasha Yellow section and the closing gradient, each marked `data-nav-bright`), the compact nav keeps its resting 50% Midnight Ink tint, so the white links stay at 4.5:1 or better (VIS-05);
  - left: a 48px round logo and "Music Mandi" at 18px bold;
  - centre: 9px links (TELE ADs, About, Contact Us);
  - right: the gradient "Submit Music" call to action.
- **Mobile (below 950px):**
  - a ☰ button opens a full-screen Midnight Ink menu that slides down (0.72s); the glyph stays small, but its tap area is 45×44px;
  - links are set at 12vw, extra-bold, uppercase, tracking −0.06em, separated by #333 hairlines;
  - a light "Submit Music" button sits at the bottom;
  - page scrolling is locked while the menu is open.

### Footer
- **Base:** Midnight Ink background, Paper text, padding 72px top / 24px bottom (52px / 20px and 16px sides on phones).
- **Top row (1fr / auto):**
  - left: a 54px round logo, "Music Mandi" at 24px bold, and the tagline "Release. Track. Get Paid." in 12px uppercase Muted Gray;
  - below that: Instagram and LinkedIn as 12px uppercase Muted Gray links with 18px line icons, turning white on hover (0.3s);
  - right: a nav of 12px uppercase white links (Tamasha Music, TELE Ads, About, Contact Us), two columns on phones.
- **Bottom bar:** a Hairline above, 12px uppercase Muted Gray, "© Music Mandi 2026 · Pakistan" on the left; on the right, a "Pause motion" / "Play motion" text button and "Developed by Black Lion" (stacked on phones, 28px apart from 640px up). The button is not shown when the device already asks for reduced motion.

### FAQ Accordion
- **Each item:** FAQ Surface background, 12% border, 14px radius, padding 0 20px, 10px gap between items.
- **Questions:** uppercase, line height 1.4. Home: 15px with 20px vertical padding. TELE ADs page: 13px with 22px vertical padding (12px and 19px on phones).
- **Opening:**
  - the answer expands to its full height (a grid row from 0fr to 1fr) over 0.55s on the shared curve;
  - the "+" rotates 45° into a "×" over 0.4s;
  - the first item starts open.

### Modal & Toast
- **Modal:**
  - overlay `rgba(2, 5, 9, 0.75)` with a 9px blur;
  - centred Modal Surface card, `min(520px, 100%)` wide, 22px radius, 34px padding, 12% border;
  - 36px title; × button in the top-right corner.
  - The campaign contact modal widens to 660px with a 24px radius.
  - It is a native modal dialog: the page behind can't be used or scrolled, and Escape, the × or a click on the overlay closes it.
  - On a short screen (a phone in landscape, or with the keyboard open) the card starts at the top and the dialog scrolls; it never centres off the top of the screen.
  - The ad preview's three steps sit in one column below 620px and three columns from 620px.
- **Toast:** a white pill at bottom centre with #0a1118 text, 11px extra-bold. It slides up 20px and fades in over 0.3s, and stays up for 5s.

### Campaign Stepper
Five numbered steps in a row:
- **Number:** a 24px circle; pending steps show it at 10% white, active and done steps fill it with the brand gradient and a Button Ink number. The steps are an ordered list; the active one is marked as the current step.
- **Label:** 12px bold, hidden below 700px.
- **Pending steps:** 40% opacity, not clickable.

### Signature: Section Heading
The site's most repeated pattern, from top to bottom:
1. A Courier New label (Eyebrow).
2. An oversized, tightly tracked Arial headline with one Georgia italic phrase, sometimes one gradient word.
3. A Lead paragraph in Lead Gray.
4. One or two buttons, 10px apart.

It enters on scroll: it rises 70px with a 1° tilt and fades in over 0.95s on the shared curve. The About page uses a softer 34px / 0.75s version.

### Signature: Motion & Music Details
- **Shared easing:** `cubic-bezier(0.2, 0.78, 0.16, 1)`, a long ease-out, used for page reveals, the nav, the mobile menu, hero slides, the FAQ and buttons.
- **Hero carousel:**
  - slides change every 6.5s, and hold while the pointer is over the hero or keyboard focus is inside it;
  - the pause button stops the rotation and the slide video; with reduced motion (or "Pause motion") the hero starts paused on the poster images and loads no video;
  - the incoming slide fades in over 0.65s and slides in from 4% to the side over 0.8s;
  - text sits over a left-hand dark fade (78% → transparent by 60% of the width).
- **Logo strips:**
  - partner logos scroll at a steady pace, one logo set every 24s; each loop copy is two sets wide, so the belt never runs out on screens up to about 2,160px;
  - the two DSP rows scroll in opposite directions (32s / 38s), loop without a visible seam, and pause on hover;
  - DSP logos are greyed and dimmed, turning full-colour on hover;
  - both strips fade out at the edges.
- **Spinning things:**
  - `animate-orbit-spin` (22s per turn) drives the About record; the Fair Rights section shows its badge without a ring (DEC-053);
  - the closing-section record: 15s; `clamp(90px, 11vw, 180px)`, 4% in from the top-left corner, so it stays clear of the headline at every width (VIS-10);
  - the closing-section star: 10s;
  - the About record: 22s.
- **About page details:** equaliser bars (1.1s), breathing circles (5–7s), a scan line, slow photo drift, a floating badge.
- **About story:** the paragraph crossing the band above the middle of the screen is lit. The others sit at 60% opacity, nudged 12px left, and change over 0.5s (opacity and position only). Every paragraph is lit until the page has picked one, so the story reads in full without JavaScript.
- **TELE ADs hero:** the copy sits on a soft Midnight Ink scrim local to the text block (80% at its left edge, fading out past the text), over the full-bleed video.
- **Custom cursor** (mouse only, shown from 950px wide up, skipped entirely with reduced motion or "Pause motion"):
  - a 14px white dot with a 46px ring, both drawn in an inverted blend mode;
  - the dot grows to 44px over links, buttons and the dashboard sample (by `scale`, so nothing is re-laid-out);
  - the native cursor (on the page, buttons, FAQ questions and the announcement ×) is hidden only while the custom one is running and shown; everywhere else buttons show a pointer;
  - the magnetic button lean works with a mouse at any width, and adds to the hover lift (the lean moves the button with `translate`, the lift with `transform`).
- **Restraint built in:**
  - Animations pause when their section is off-screen, on every page including About, decorative pseudo-elements included.
  - With reduced motion turned on, every animation and transition finishes almost instantly (0.01ms), smooth scrolling turns off, and the dashboard stops leaning toward the pointer. The OS setting and the footer's "Pause motion" both count, and a change takes effect without a reload.
  - Loops animate only `transform` and `opacity`.
  - Wheel smoothing (Lenis) loads only on devices with a fine pointer and runs only while a wheel scroll is easing.
  - The hero video waits until the page has loaded and the hero is on screen. The next slide's video is fetched shortly before its turn, and none at all with Save-Data or a 2G connection.
  - Section videos wait for `load`, start from a phone-sized poster on phones, and play only while on screen.
  - The About hero copy rises in with CSS from first paint, and scroll reveals never hide content when JavaScript is unavailable.
- **Pause motion:** the footer's "Pause motion" button freezes every looping animation in place (marquees, spinning records, equalisers), turns off the custom cursor, and stops autoplaying video and the hero rotation. Entrance reveals still complete, so nothing is left hidden. The choice is remembered across pages and visits.

## Do's and Don'ts

### Do:
- **Do** keep public pages on Stage Navy (#080c17) / Midnight Ink (#070a12). Separate sections with a change of background or a white hairline at 10–14%, not with gaps.
- **Do** use the shared `.btn` styles (`.btn fill`, `.btn light`, plain `.btn`) for every call to action: 9px radius, 13px 18px padding, 10px extra-bold uppercase text.
- **Do** keep the brand gradient to Mandi Pink → Ember Orange for buttons and headline words, and add Marigold only for full-width bands (the announcement bar, the closing section).
- **Do** set text and icons on the brand gradient in Button Ink (#090d18). White on the gradient falls below 4.5:1 toward the orange end.
- **Do** open sections with the Section Heading pattern: Courier New label → tightly tracked Arial headline with one Georgia italic phrase → Lead paragraph in Lead Gray.
- **Do** use the shared easing curve `cubic-bezier(0.2, 0.78, 0.16, 1)` for any new reveal, slide or menu motion, and mark sections with infinite animations with `data-pause-offscreen`.
- **Do** use the site's own breakpoints (`mm-sm` 620px, `mm-md` 950px, `mm-lg` 1180px) for any layout change other parts of the page should agree with (in CSS Modules as `max-width: 619.98px` / `949.98px`). Keep Tailwind's sm/md/lg/xl for steps inside one Tailwind-era component.
- **Do** use the theme tokens (`mm-ink`, `mm-navy`, `mm-brand-1/2/3`, `mm-tele-*`, `mm-gutter`) and the custom classes in `PublicDesignTokens.theme.css` rather than raw bracket values or new hex codes.
- **Do** preserve the pink glow under gradient buttons and the Focus Pink border plus 3px ring on focused fields.

### Don't:
- **Don't** add a web font or a new typeface. The system is Arial plus Georgia italic plus Courier New, and adding a font costs first-load bandwidth on slow connections.
- **Don't** put the brand gradient on body text, card backgrounds or borders, or use more than one gradient word per headline.
- **Don't** introduce light page sections beyond the Tamasha Yellow band.
- **Don't** use grey drop shadows to lift buttons; buttons glow pink.
- **Don't** add another near-duplicate pink, gray or dark surface. Map new uses to an existing colour in this file.
- **Don't** use shadcn's default neutral theme (the `:root` variables in `globals.css`) on public pages. It belongs to the dashboard and app areas.
- **Don't** hide the native cursor on touch devices or before the custom cursor is running, and don't add motion that ignores `prefers-reduced-motion`.

## Known Inconsistencies

These are things the current code does **unevenly**. They are recorded so nobody copies them by accident. **None of them is a standard,** and nothing here has been changed in code. File references point to the evidence. Entries that have since been fixed are removed; the fixes are logged in `docs/FRONTEND_FIX_PROGRESS.md`.

### Typography
- **Labels.** Besides the two deliberate field labels (11px uppercase 0.08em gray on `.field`; 12px extra-bold on `.seller-field`), the pickers use 10px uppercase labels in gray (`GenreMultiSelectField.module.css`) and in pink (`CityPickerField.module.css`). Small label sizes also vary: 8, 9 and 10px, with tracking of 0.1em, 0.12em or none.
- **Font sizes** off the type scale are common in the TELE ADs and form modules (57 detector advisories). Phase 6 consolidated colours and radii only.

### Color
- **Gradient blending:** every brand gradient now uses the brand variables, but Tailwind's gradient classes blend in OKLab while the module CSS blends in sRGB, so their mid-tones differ slightly.
- **Undocumented surfaces,** one value per role: #0d1420 (inner-page cards and dropdowns), #101522 (campaign-builder sections and targeting chips), #061017 (the campaign confirmation page), #171e2c (the campaign preview chat bubble).
- **Grays without a token:** muted #98a2b1 / #9da6b5 and light #b8c1cf / #b9c1ce / #c2c9d3 / #c5ccd7 / #c6cdd8 / #dfe3ea. Tailwind `slate-300`/`slate-400` still sit alongside the custom Hero Copy Gray for similar paragraph roles.
- **Warm grays (kept by decision, DEC-057):** the home TELE ADs paragraph uses a warm `stone-300` and the FAQ answer a warm #cfcac0, where every other paragraph uses a cool slate. Recorded so nobody "fixes" them by accident.
- **Hairlines:** the 10% Hairline, plus 12% (form card, FAQ, chips), 14% (genre chips, dropdowns) and 18% (the TELE ADs phone).
- **`--mm-lime`** is orange (#ff8a33) and drives only the text-selection colour; kept as named.
- **Required asterisk:** `RequiredMark` uses Tailwind `red-500`, not one of the pinks.

### Fields, chips & menus
- **Chips:** four chip styles with three different selected treatments (`GenreMultiSelectField`, `CampaignBuilder .seller-chip`, `TargetingSection` chips, the selected badges). Their transitions now share the easing curve, at different durations (0.15s and 0.25s; the campaign chip has none).
- **Dropdowns:**
  - radius 10px vs 12px (date picker);
  - padding 6 / 8 / 14px;
  - max height 240 / 260 / 280px;
  - option padding 8px 10px / 9px 10px / 7px 6px.

### Motion
- **The shared easing curve** is now used by the modules too. Plain `ease` remains in a few Tailwind-era utilities in `PublicDesignTokens.theme.css` (the nav's background and padding, the mobile menu's fades).

### Accessibility gaps (against the WCAG 2.2 AA requirement in PRODUCT.md)
- The two gaps recorded here (no keyboard focus style; the native cursor hidden when the custom one isn't running) were fixed in Phase 2A. Open accessibility issues are tracked in `docs/FRONTEND_AUDIT.md` and `docs/FRONTEND_FIX_PROGRESS.md`.

### Leftovers outside the public design
- **Unused shadcn theme:** `globals.css` defines shadcn's neutral theme on `:root`; only non-public areas would use it, and none are built yet. The shadcn `Button` (`src/components/ui/button.tsx`) is used only in a test.
- **`MultiSelectField`** (and its CSS module) is imported nowhere. It is kept for possible dashboard use (DEC-057); delete it if the dashboards don't adopt it.
- **`docs/UI_DESIGN_SYSTEM.md` is out of date.** It still says brand colours, typography and tokens are "TBD" and to use shadcn defaults, which contradicts the implemented public site described here.
