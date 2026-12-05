import { type Page, expect, test } from "@playwright/test";

// Regression coverage for Phase 6 (docs/FRONTEND_AUDIT.md VIS-05 to VIS-10,
// CQ-08). Every integration request and every video is intercepted.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\/|\.mp4(\?|$)/, (route) =>
    route.abort(),
  );
});

// The alpha of the nav's Midnight Ink tint. Tailwind's `/50` mixes in oklab,
// so the computed colour is `oklab(… / 0.5)` rather than rgba().
const navTint = (page: Page) =>
  page.evaluate(() => {
    const bg = getComputedStyle(
      document.querySelector("#nav")!,
    ).backgroundColor;
    const alpha = bg.match(/[/,]\s*([\d.]+)\)$/);
    return alpha ? Number(alpha[1]) : 1;
  });

test("the compact nav takes its resting tint over the bright bands only (VIS-05)", async ({
  page,
}) => {
  await page.goto("/");
  const scrollTo = (selector: string) =>
    page.evaluate((s) => {
      const top =
        document.querySelector(s)!.getBoundingClientRect().top + scrollY;
      window.scrollTo({ top: top + 40, behavior: "instant" });
    }, selector);
  await scrollTo("#product");
  await expect.poll(() => navTint(page)).toBe(0);
  await scrollTo("#tamasha-launch");
  await expect.poll(() => navTint(page)).toBe(0.5);
  await scrollTo("#final");
  await expect.poll(() => navTint(page)).toBe(0.5);
});

test("Contact and Submit Music fields compute identically (VIS-06)", async ({
  page,
}) => {
  const read = async (field: string) => {
    const pick = (selector: string, props: string[]) =>
      page.evaluate(
        ([s, ps]) => {
          const cs = getComputedStyle(document.querySelector(s as string)!);
          return (ps as string[]).map((p) => cs.getPropertyValue(p));
        },
        [selector, props],
      );
    const label = await pick(`label[for="${field}"]`, [
      "font-size",
      "font-weight",
      "letter-spacing",
      "text-transform",
      "color",
    ]);
    const box = [
      "font-size",
      "background-color",
      "border-top-color",
      "border-top-left-radius",
      "padding-top",
      "padding-left",
    ];
    const input = await pick(`#${field}`, box);
    await page.locator(`#${field}`).focus();
    const focus = await pick(`#${field}`, ["border-top-color", "box-shadow"]);
    return { label, input, focus };
  };
  await page.goto("/artists/submit");
  const submit = await read("email");
  await page.goto("/contact");
  expect(await read("contact-email")).toEqual(submit);
});

test("the announcement keeps a space before Watch, on one line (VIS-07)", async ({
  page,
}) => {
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const link = page.locator('#announcement a[href="/#tamasha-launch"]');
    const { lines, gap } = await link.evaluate((a) => {
      const range = document.createRange();
      range.selectNodeContents(a);
      // The full stop that ends "…every week." (the non-breaking space
      // after it is trimmed).
      const before = document.createRange();
      const text = a.previousElementSibling!.lastChild!;
      const end = text.textContent!.trimEnd().length;
      before.setStart(text, end - 1);
      before.setEnd(text, end);
      return {
        lines: new Set(
          [...range.getClientRects()].map((r) => Math.round(r.top)),
        ).size,
        gap:
          a.getBoundingClientRect().left - before.getBoundingClientRect().right,
      };
    });
    expect(lines, `${width}px`).toBe(1);
    expect(gap, `${width}px`).toBeGreaterThan(2);
  }
});

test("the One Platform headline uses the poster tracking and the badge the brand gradient (VIS-08, VIS-09)", async ({
  page,
}) => {
  await page.goto("/");
  const h2 = page.locator("#product h2");
  const { spacing, size } = await h2.evaluate((el) => ({
    spacing: parseFloat(getComputedStyle(el).letterSpacing),
    size: parseFloat(getComputedStyle(el).fontSize),
  }));
  expect(spacing / size).toBeCloseTo(-0.05, 3);
  const badge = page.getByText("Royalties / Auditable");
  expect(
    await badge.evaluate((el) => getComputedStyle(el).backgroundImage),
  ).toContain("rgb(255, 25, 114)");
  expect(await page.locator('[class*="violet-"]').count()).toBe(0);
});

test("the closing disc stays clear of the headline (VIS-10)", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator("#final").scrollIntoViewIfNeeded();
    // The disc spins: its rotated bounding box grows by up to √2, but its
    // centre stays put, and its untransformed width is its diameter.
    const clearance = await page.evaluate(() => {
      const section = document.querySelector("#final")!;
      const el = section.querySelector<HTMLElement>(
        "[class*=animate-mm-disc-spin]",
      )!;
      const box = el.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const radius = el.offsetWidth / 2;
      const range = document.createRange();
      range.selectNodeContents(section.querySelector("h2")!);
      let min = Infinity;
      for (const r of range.getClientRects()) {
        const dx = Math.max(r.left - cx, 0, cx - r.right);
        const dy = Math.max(r.top - cy, 0, cy - r.bottom);
        min = Math.min(min, Math.hypot(dx, dy) - radius);
      }
      return min;
    });
    expect(clearance, `${width}px`).toBeGreaterThan(0);
  }
});

test("the unreachable TELE ADs sample ad is gone (CQ-08)", async ({ page }) => {
  await page.goto("/tele-ads");
  await expect(page.locator("#sampleInline, #samplePlay")).toHaveCount(0);
});
