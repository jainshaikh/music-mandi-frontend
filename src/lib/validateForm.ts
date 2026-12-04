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

    field?.classList.toggle("invalid", !valid);

    if (!valid && ok) {
      ok = false;
      setTimeout(() => el.focus(), 0);
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  return ok;
}
