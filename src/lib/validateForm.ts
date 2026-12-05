import { scrollBehavior } from "@/lib/motionPreference";

// Client-side-only form validation, ported from music_mandi-website's
// `validateForm()` helper. There is no backend wired up; this only toggles
// `.invalid` on the nearest `.field` wrapper, focuses the first invalid
// control, and scrolls it into view — matching the source's behaviour exactly.
// Optional URL fields are checked too, but only once something is typed in.
export function validateForm(form: HTMLFormElement): boolean {
  let ok = true;
  const fields = form.querySelectorAll<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >('[required], input[type="url"]');

  fields.forEach((el) => {
    const field = el.closest(".field");
    const value = el.value?.trim() ?? "";
    let valid = el.required ? value !== "" : true;

    if (el instanceof HTMLInputElement && el.type === "url" && value) {
      valid = /^https:\/\//i.test(el.value);
    }
    if (el instanceof HTMLSelectElement && el.multiple) {
      valid = el.selectedOptions.length > 0;
    }

    setFieldInvalid(el, !valid);

    if (!valid && ok) {
      ok = false;
      setTimeout(() => el.focus(), 0);
      field?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
    }
  });

  return ok;
}

// Marks a control invalid (or valid again) both ways: `.invalid` on its
// `.field` wrapper reveals the error for sighted users, and `aria-invalid`
// plus the field's own `.error` message in `aria-describedby` make a screen
// reader say "invalid entry" and read the error when the control is focused
// (A11Y-13). The message is only referenced while it applies, because a
// hidden element named in aria-describedby is still read out.
export function setFieldInvalid(el: HTMLElement, invalid: boolean) {
  const field = el.closest(".field");
  field?.classList.toggle("invalid", invalid);
  if (invalid) el.setAttribute("aria-invalid", "true");
  else el.removeAttribute("aria-invalid");

  const errorId = field?.querySelector<HTMLElement>(":scope > .error")?.id;
  if (!errorId) return;
  const others = (el.getAttribute("aria-describedby") ?? "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  const ids = invalid ? [errorId, ...others] : others;
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
}
