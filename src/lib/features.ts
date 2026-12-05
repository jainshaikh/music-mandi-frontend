// Public features that are built but not yet open to visitors.

/**
 * The TELE ADs advertiser login is a UI-only demo: hard-coded demo
 * credentials, no submit button, and no authentication behind it (A11Y-22).
 * Until the backend team provides real sign-in, `/tele-ads/login` redirects
 * to `/tele-ads` instead of rendering the form. The page and `LoginForm` are
 * kept for that work; switch this on only once sign-in is real.
 */
export const TELE_ADS_LOGIN_ENABLED = false;
