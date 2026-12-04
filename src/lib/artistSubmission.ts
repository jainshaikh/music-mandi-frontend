// Shared by ArtistSubmitForm and /api/integrations/artist-submit (interim
// SendGrid route, docs/DECISIONS.md DEC-017), so the form's limits and the
// route's validation can't drift apart.

export const BIO_MAX_LENGTH = 100;
export const BIO_TOO_LONG_MESSAGE = `Maximum ${BIO_MAX_LENGTH} characters allowed.`;

export const INVALID_LINK_MESSAGE = "Add a valid https:// link.";

// All optional. `musicLink` is the field labelled "Other links".
export const LINK_FIELDS = [
  "instagram",
  "youtube",
  "spotify",
  "musicLink",
] as const;

export function isHttpsUrl(value: string) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}
