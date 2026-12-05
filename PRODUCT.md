# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: Pakistani artists.** This includes independent and unsigned artists ("Do I have to be signed? No. Submissions are open."). They come to submit music, release it to global DSPs, keep ownership of it, and see and collect what it earns. Many are early-career. The About story describes the problem they live with: records made in bedrooms and never released, songs that travelled widely with nobody collecting on them, and agreements artists could not properly track.

**Secondary: advertisers and brands buying TELE ADs.** Named sectors: telecom and fintech, FMCG, e-commerce and apps, banking and insurance, public awareness, events and entertainment. They want measurable reach and response across Pakistan.

**Also served:**
- Partners and press, through the General enquiry route on `/contact`.
- Internal Music Mandi admins, through a planned admin dashboard with no public signup.

**When artist and advertiser needs conflict, artists come first** (confirmed).

## Product Purpose

Music Mandi is "a label, a rights business, and a platform". It is building the operating layer around Pakistani music: professional distribution, rights management, transparent royalty reporting, release infrastructure, artist development, and national amplification.

- **Mission:** give Pakistani artists global reach, honest ownership, fair value, and stronger release infrastructure.
- **Vision:** a Pakistan that exports music with the systems, standards, and scale a global market expects.

Product lines:

- **Artist platform.** Submitting music is free. The home page presents nine systems: Release Manager, Global Distribution, Rights Registry, Royalty Splits, Live Analytics, Payouts, Catalog Management, Playlist Pitching, and Tamasha Slots. This is how the site describes the product; the artist dashboard itself is not built.
- **Tamasha Music (Music Mandi × Jazz).** A weekly home for original Pakistani music. Artists in the Music Mandi pipeline can be considered for the weekly release route.
- **TELE ADs ("a service by Music Mandi").** A short audio message plays inside a phone call's connection window. A trackable SMS and WhatsApp message with a link follows it. Targeting uses operator subscriber data: geography, demographics, device, network type, and usage signals. Advertisers can build a campaign themselves on `/tele-ads/create`.

The site converts visitors through three points today:
- artist music submission;
- TELE ADs campaign submission;
- general enquiry.

No success metrics or targets are defined yet (TBD).

## Positioning

All four claims below are confirmed as true. Together they are what a generic distributor or a traditional local label could not truthfully claim.

- **Pakistan-rooted partners.**
  - Sony Music and The Orchard for global distribution.
  - Jazz for national promotion.
  - Tamasha Music for a weekly release route.
- **The artist keeps ownership.** "You own." "Your rights stay yours." Clear contracts, readable splits, auditable statements.
- **Transparent royalties in rupees.** "See every rupee." Reporting and payouts an artist can actually read and trace.
- **A path to an audience, not upload-and-hope.** Tamasha slots, playlist pitching, and Jazz amplification get the music heard.

## Operating Context

- **Phones on slow, metered connections.** Most visitors are on phones over slow or metered Pakistani connections (confirmed, binding).
  - **Performance target.** New work must not make a page heavier or slower than the latest measured production baseline below, and CLS stays at 0. This is the long-standing "new work holds that bar" rule, now measured against a dated production baseline. Numeric budgets (for example a maximum LCP or first-visit size) are **TBD**: none has been set.
  - **Measured production baseline, 2026-12-05 (after Phases 4 and 5).**
    - **How it was measured:** a production build (`pnpm build`, `pnpm start`) in Chromium 153 driven by Playwright, with an empty cache, on a 390 × 844 phone viewport (touch, DPR 1).
    - **Network:** Chrome DevTools' "Slow 4G" profile (1.44 Mbit/s down, 675 kbit/s up, 562.5 ms latency), with no CPU throttling. LCP is read at `load` + 6 s (median of 4 interleaved runs), because the home hero's autoplay shows larger slide-3 content at about 16 s on any build. Transfer is counted until `load` + 6 s, and the other figures are medians of 6 runs.
    - **What it measures:** the server was local, so this measures the page itself, not Vercel's delivery. DEC-038 measured about 100 KB/s from `sin1` at the user's location.
    - **Results:**
      - `/`: LCP 1.7 s (the hero poster), CLS 0, 774 KiB by `load` + 6 s (one hero video, not three), 184 KiB JavaScript.
      - `/about`: LCP 1.6 s (the hero headline, now painted without JavaScript), CLS 0, 246 KiB, 172 KiB JavaScript.
      - `/artists/submit`: LCP 1.6 s, CLS 0, 224 KiB, 171 KiB JavaScript.
      - `/tele-ads`: LCP 1.6 s (the phone poster; no slow runs seen in 12), CLS 0, 491 KiB, 188 KiB JavaScript.
    - **Previous baseline (2026-12-04, measured until the network went quiet):** `/` 3.8 s and 1,295 KiB; `/about` 3.3 s; `/artists/submit` 1.5 s; `/tele-ads` 1.5–2.4 s.
    - **More detail:** the full method, a second network profile, and the before/after numbers for each fix batch are in `docs/FRONTEND_FIX_PROGRESS.md`.
  - **Historical benchmark (DEC-038, recorded before the DEC-044 video re-encode):** about 1.5 MB first load, 1.8 s LCP (with the hero poster as the LCP element) and CLS 0, under Chrome "slow 4G" throttling on a production build. Its viewport and tooling weren't recorded, so it isn't directly comparable with the figures above.
- **Artist submissions.** Artists arrive with links (Spotify, Instagram, YouTube, SoundCloud, Google Drive) and sometimes audio files. Spotify artist search fills in their Spotify link automatically. The Music Mandi team reviews submissions by email.
- **Advertiser campaigns.** Advertisers work through a five-step campaign builder: setup, budget, audience, creative, review. Budgets are in PKR. Targeting covers Pakistani cities, age range, and audience filters. Creative is an MP3 or WAV audio file, in Urdu, English, or regional languages, plus the SMS and WhatsApp text. Reporting covers delivery, completed listens, and clicks.
- **Enquiries.** `/contact` routes enquiries to Artists & Releases, TELE Ads, or General (partnerships and press). Tamasha Music has its own phone line.

## Capabilities and Constraints

- **Frontend only.** The backend, database, and auth persistence belong to a separate backend team. Never invent APIs, payloads, or backend behaviour.
- **Temporary in-repo exceptions:**
  - SendGrid email routes for the three forms (DEC-017);
  - a Spotify artist-search route (DEC-018).
- **Upload limit.** Uploads are capped at 4 MB by the hosting request limit. Large audio uploads (250 MB) are blocked until the backend provides direct-to-storage upload.
- **Live public pages:**
  - `/`, `/about`, `/contact`, `/artists/submit`;
  - `/tele-ads`, `/tele-ads/create`;
  - `/tele-ads/login` (UI-only demo; its success redirect leads to a page that does not exist yet).
- **Still to migrate from `music_mandi-website`:** labels, tamasha (plus pitch), four legal pages, and login.
- **Dashboards (artist, advertiser, admin): features are TBD.** Only route skeletons exist. Do not infer their screens or functions from the marketing copy (confirmed).
- **Auth UI.** Planned: login and signup for artists and advertisers, and an admin login with no public signup. The current-user contract is TBD until the backend defines it. The nav has no login entry point for now.
- **Language.** The interface is in English. Urdu and right-to-left support is not a current requirement. (TELE ADs creative audio can be in Urdu or regional languages; that is separate from the interface language.)
- **Terminology.**
  - "Music Mandi" is two words.
  - "Tamasha Music".
  - "Submit Music" is the artist call to action.
  - DSPs means streaming services.
  - Money is in rupees and PKR.
  - The ad product is written both "TELE ADs" (14 uses) and "TELE Ads" (10 uses). The canonical spelling is undecided.

## Brand Commitments

- **Name, logo, tagline.** Music Mandi; logo at `public/images/music-mandi-logo.png`; tagline "Release. Track. Get Paid."
- **Voice.** Short, declarative, and plain-spoken, addressed directly to the artist: "You own." "Free to submit. Global from day one." "Release worldwide. Keep your rights. See every rupee." It is rooted in Pakistan's musical heritage: the About story names qawwali, Karachi pop, Balochi rubab, Sindhi Sufi verse, Pashto rabab, and Punjabi dhol.
- **Partner names.** Sony Music, The Orchard, Tamasha Music, and Jazz, with "Music Mandi × Jazz" as the Tamasha lockup.
- **Social links.** Official accounts only: Instagram (`@musicmandii`) and LinkedIn. YouTube and TikTok stay hidden until official URLs exist.
- **Approved work to keep.**
  - The footer credit "Developed by Black Lion".
  - The About page follows an approved editorial design (DEC-045).
  - The orbit badge artwork was supplied by the client.

## Evidence on Hand

**On hand:**
- Partner logos: `public/silderlogo/` (Sony Music, The Orchard, Tamasha Music, Jazz).
- DSP logos: `public/images/dsp-*.svg` and `public/images/amazon-music.svg`. They cover Spotify, Apple Music, YouTube Music, Amazon Music, Deezer, Tidal, SoundCloud, Audiomack, Beatport, and Pandora.
- Video, with WebP posters, in `public/assets/`: release-track, tamasha-music, tamasha-weekly, tele-ads, tele-ads-calling.
- About photography: `public/images/about/` (artist-guitar, artist-headphones, artists-group, qawwali-night). It is unconfirmed whether these show real Music Mandi artists, so do not caption them as roster artists.
- Orbit badge: `public/images/orbit-badge.svg`.

**Absent. Future work must not fabricate any of these:**
- testimonials;
- artist case studies or a named roster;
- real stream, royalty, or payout figures (the home page's dashboard mock numbers are illustrative);
- advertiser or customer logos;
- pricing;
- TELE ADs reach or performance benchmarks (the campaign builder's audience estimate is a demo calculation);
- payout timing guarantees.

## Product Principles

1. **Artists first.** Where artist and advertiser needs pull in different directions, the artist side wins.
2. **Make rights and money legible.** Ownership, splits, and rupee amounts are stated plainly and can be traced; never left vague.
3. **Built for a phone on a slow network.** Every surface has to arrive fast and work on a mid-range phone over a metered connection.
4. **Claim only what's real.** Partners, numbers, and outcomes appear only once confirmed; illustrative data is marked as illustrative.
5. **Pakistani at the root, global in reach.** The local partners and heritage are the advantage, and global distribution is the promise.

## Accessibility & Inclusion

- **WCAG 2.2 AA is required** (confirmed).
- Keyboard navigation, visible focus states, labelled form fields, and readable contrast are expected throughout (`docs/FRONTEND_STANDARDS.md`).
- Motion respects `prefers-reduced-motion`. This is implemented for the cursor, smooth scrolling, lazy-loaded section videos and CSS animations (DEC-040), and for the hero carousel's autoplay and videos (A11Y-05, A11Y-07). The footer's "Pause motion" does the same for anyone whose device doesn't ask (A11Y-08). Verified in the final audit (`docs/FRONTEND_FINAL_AUDIT.md`).
- Pages stay usable on low-end phones and slow connections.
