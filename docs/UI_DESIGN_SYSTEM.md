# UI Design System

This app has two separate visual scopes. Use the one that matches the route you are working on.

| Scope | Routes | Source of truth |
| --- | --- | --- |
| **Public website** | everything in the `(public)` route group: `/`, `/about`, `/contact`, `/artists/submit`, `/tele-ads`, … | [`DESIGN.md`](../DESIGN.md) at the repo root |
| **Dashboards and app areas** | `/auth/*`, `/artist/*`, `/advertiser/*`, `/admin/*` | This document (below) |

## Public website: see DESIGN.md

The public marketing site already has an implemented visual system. [`DESIGN.md`](../DESIGN.md) documents it as built, covering:

- colours and gradients;
- typography;
- layout, spacing and breakpoints;
- elevation and shapes;
- components;
- motion;
- do's and don'ts;
- a **Known Inconsistencies** list. Those values describe what exists today; they are not standards to copy.

Product context (users, constraints, accessibility requirement) is in [`PRODUCT.md`](../PRODUCT.md). The current quality audit and fix backlog for the public site is [`docs/FRONTEND_AUDIT.md`](FRONTEND_AUDIT.md).

Where the public site's styling lives in code:
- `src/app/(public)/public-base.css`: the `--mm-*` variables, scoped to `body:has(.mm-public)`.
- `src/components/public/PublicDesignTokens.theme.css`: the Tailwind `mm-*` theme tokens and custom classes.
- `src/components/public/shared.css`: shared building blocks (`.btn`, `.eyebrow`, `.field`, `.form-card`, …).

Public tokens are scoped to the `.mm-public` wrapper. They must not leak into dashboard routes, and the dashboard defaults below must not be applied to public pages.

## Dashboards and app areas

Final dashboard branding is not known yet. This section sets the structure; unknown values are marked `TBD` rather than invented. Whether the dashboards will adopt the public site's visual language from DESIGN.md is also TBD.

### Design tokens

TBD: to be defined as CSS variables / Tailwind theme tokens once dashboard brand direction is confirmed. Until then, dashboards use shadcn's default theme variables in `src/app/globals.css` (`:root` / `.dark`).

### Typography

TBD: font family, scale, and weights.

### Colors

TBD: no dashboard brand colours are invented. Use Tailwind's neutral defaults and shadcn's default theme until real tokens are supplied.

### Spacing

Use Tailwind's default spacing scale unless/until a custom scale is approved.

### Border radius

Use shadcn/ui defaults until a brand-specific radius is approved.

### Shadows

Use shadcn/ui defaults until a brand-specific elevation system is approved.

### Icon system

Lucide React is the single approved icon library. Do not add a second icon library.

### shadcn usage

shadcn/ui is the approved component foundation for all new modern dashboard pages. See [`docs/FRONTEND_STANDARDS.md`](FRONTEND_STANDARDS.md#shadcn-conventions).

### Component reuse rules

Prefer an existing `src/components/ui/` or `src/components/shared/` component over creating a new one. Extend, don't duplicate.

### Loading UI

Skeletons for content loading; spinners for action progress.

### Empty state

Reusable `EmptyState` component (planned in `src/components/shared/`, not yet implemented).

### Error state

Reusable `ErrorState` component (planned in `src/components/shared/`, not yet implemented).

## Applies to both scopes

### Responsive behavior

Mobile-first; every page must work at desktop, laptop, tablet, and mobile widths. The public site's breakpoints are documented in DESIGN.md → Layout. Dashboards use Tailwind's default breakpoints.

### Accessibility

WCAG 2.2 AA is required (see PRODUCT.md → Accessibility & Inclusion and [`docs/FRONTEND_STANDARDS.md`](FRONTEND_STANDARDS.md#accessibility-expectations)).
