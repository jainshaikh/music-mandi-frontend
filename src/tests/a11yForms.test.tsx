import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ConfirmCard from "@/components/public/ConfirmCard";
import Toast from "@/components/public/Toast";
import { showToast } from "@/lib/toast";
import { setFieldInvalid, validateForm } from "@/lib/validateForm";

// Phase 2B (A11Y-13, A11Y-15, A11Y-16): the pieces that make form errors,
// confirmations and toasts reach screen-reader users.

function fieldMarkup() {
  document.body.innerHTML = `
    <form>
      <div class="field">
        <label for="email">Email</label>
        <input id="email" required aria-describedby="email-helper" />
        <span class="helper" id="email-helper">We reply here.</span>
        <span class="error" id="email-error">Check this field.</span>
      </div>
      <div class="field">
        <label for="site">Site</label>
        <input id="site" type="url" />
        <span class="error" id="site-error">Use https://</span>
      </div>
    </form>`;
  return {
    form: document.querySelector("form")!,
    email: document.querySelector<HTMLInputElement>("#email")!,
    site: document.querySelector<HTMLInputElement>("#site")!,
  };
}

describe("setFieldInvalid (A11Y-13)", () => {
  it("adds aria-invalid and the error to the description, then removes them", () => {
    const { email } = fieldMarkup();
    setFieldInvalid(email, true);
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(email.getAttribute("aria-describedby")).toBe(
      "email-error email-helper",
    );
    expect(email.closest(".field")!.classList.contains("invalid")).toBe(true);

    // Marking it invalid again doesn't repeat the error id.
    setFieldInvalid(email, true);
    expect(email.getAttribute("aria-describedby")).toBe(
      "email-error email-helper",
    );

    setFieldInvalid(email, false);
    expect(email.hasAttribute("aria-invalid")).toBe(false);
    expect(email.getAttribute("aria-describedby")).toBe("email-helper");
    expect(email.closest(".field")!.classList.contains("invalid")).toBe(false);
  });

  it("drops aria-describedby entirely when only the error was referenced", () => {
    const { site } = fieldMarkup();
    setFieldInvalid(site, true);
    expect(site.getAttribute("aria-describedby")).toBe("site-error");
    setFieldInvalid(site, false);
    expect(site.hasAttribute("aria-describedby")).toBe(false);
  });

  it("is applied by validateForm, which keeps its existing rules", () => {
    // jsdom has no layout, so no scrollIntoView.
    Element.prototype.scrollIntoView = vi.fn();
    const { form, email, site } = fieldMarkup();
    site.value = "http://insecure.example";
    expect(validateForm(form)).toBe(false);
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(site.getAttribute("aria-invalid")).toBe("true");

    email.value = "a@b.co";
    site.value = "https://ok.example";
    expect(validateForm(form)).toBe(true);
    expect(email.hasAttribute("aria-invalid")).toBe(false);
    expect(site.hasAttribute("aria-invalid")).toBe(false);
  });
});

describe("Toast (A11Y-16)", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  const liveRegion = () => screen.getByRole("status");
  const pill = () => document.getElementById("flowToast")!;

  it("announces through one polite live region and stays up for 5 s", () => {
    vi.useFakeTimers();
    render(<Toast />);
    expect(liveRegion()).toHaveAttribute("aria-live", "polite");
    expect(pill()).toHaveAttribute("aria-hidden", "true");

    act(() => showToast("Saved."));
    act(() => vi.advanceTimersByTime(60));
    expect(liveRegion()).toHaveTextContent("Saved.");
    expect(pill()).toHaveTextContent("Saved.");

    act(() => vi.advanceTimersByTime(4800));
    expect(pill().className).toMatch(/on/);
    act(() => vi.advanceTimersByTime(500));
    expect(pill().className).not.toMatch(/on/);
    expect(liveRegion()).toHaveTextContent("");
  });

  it("re-announces the same message, and stays silent when told to", () => {
    vi.useFakeTimers();
    render(<Toast />);
    act(() => showToast("Try again."));
    act(() => vi.advanceTimersByTime(60));
    act(() => showToast("Try again."));
    // Emptied first, so assistive tech hears the repeat as a change.
    expect(liveRegion()).toHaveTextContent("");
    act(() => vi.advanceTimersByTime(60));
    expect(liveRegion()).toHaveTextContent("Try again.");

    act(() => showToast("Shown, not read.", { announce: false }));
    act(() => vi.advanceTimersByTime(60));
    expect(pill()).toHaveTextContent("Shown, not read.");
    expect(liveRegion()).toHaveTextContent("");
  });
});

describe("ConfirmCard (A11Y-15)", () => {
  it("moves focus to its heading when it replaces a sent form", () => {
    render(<ConfirmCard title="Got it.">Thanks.</ConfirmCard>);
    expect(screen.getByRole("heading", { name: "Got it." })).toHaveFocus();
  });
});
