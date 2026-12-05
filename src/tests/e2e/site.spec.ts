import { type Page, expect, test } from "@playwright/test";

// Site-wide behaviour from the QA bug report.
test("BUG-05: wheel scrolling keeps working after client-side navigation", async ({
  page,
}) => {
  await page.goto("/contact");
  await page.locator('a[href="/"]').first().click();
  await page.waitForURL("/");
  await page.locator("#tamasha-launch").waitFor({ state: "attached" });
  // Lenis re-measures the page on a 250ms debounce after it resizes. Before
  // the fix it never re-measured at all, however long you waited.
  await page.waitForTimeout(600);

  // A jump that bypasses smooth scrolling (scrollbar drag, Back/Forward
  // restore) used to leave Lenis clamped to the short page's height, so the
  // next wheel-down pulled the page back up.
  await page.evaluate(() =>
    window.scrollTo({ top: 4000, behavior: "instant" }),
  );
  await page.mouse.move(400, 300);
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(250);
  }
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(4000);
});

test("BUG-09: targeting cards don't overlap and filters only narrow the estimate", async ({
  page,
}) => {
  await page.goto("/tele-ads");
  const lab = page.locator('[class*="audience-lab"]');
  await lab.scrollIntoViewIfNeeded();

  const overlaps = await lab.evaluate((el) => {
    const rects = [...el.querySelectorAll('[class*="audience-card"]')].map(
      (card) => card.getBoundingClientRect(),
    );
    let count = 0;
    rects.forEach((a, i) =>
      rects.slice(i + 1).forEach((b) => {
        if (
          a.left < b.right &&
          b.left < a.right &&
          a.top < b.bottom &&
          b.top < a.bottom
        )
          count++;
      }),
    );
    return count;
  });
  expect(overlaps).toBe(0);

  const estimate = page.locator("#audiencePulse");
  const value = async () => parseFloat((await estimate.textContent()) ?? "");
  const chips = page.locator('[class*="target-chipset"] button');
  // QA MM-005: only Pakistan is selected by default, at the 130M maximum.
  await expect(chips.filter({ hasText: "Pakistan" })).toBeDisabled();
  await expect(chips.filter({ hasText: "Pakistan" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(
    page.locator('[class*="target-chipset"] button[aria-pressed="true"]'),
  ).toHaveCount(1);
  expect(await value()).toBe(130);
  // The whole market is 130M whatever the gender, so this toggles without
  // narrowing.
  const allGenders = chips.filter({ hasText: "All genders" });
  await allGenders.click();
  await expect(allGenders).toHaveAttribute("aria-pressed", "true");
  expect(await value()).toBe(130);
  let previous = await value();
  for (const label of ["18 to 34", "Smartphone", "High data"]) {
    await chips.filter({ hasText: label }).click();
    const next = await value();
    expect(next).toBeLessThan(previous);
    previous = next;
  }
});

test.describe("MM-002: weekly Tamasha section plays the approved video", () => {
  const weeklyVideo = (page: Page) => page.locator("#tamasha-launch video");

  test("plays muted and looping once scrolled near", async ({ page }) => {
    await page.goto("/");
    await page.locator("#tamasha-launch").scrollIntoViewIfNeeded();
    const video = weeklyVideo(page);
    // The poster is a responsive <picture> (PERF-03); the video takes the
    // file the picture chose, here the desktop one.
    await expect(video).toHaveAttribute(
      "poster",
      /\/assets\/tamasha-weekly-desktop\.webp$/,
    );
    await expect
      .poll(() =>
        video.evaluate((v: HTMLVideoElement) => ({
          playing: !v.paused && v.readyState >= 2,
          muted: v.muted,
          loop: v.loop,
        })),
      )
      .toMatchObject({ playing: true, muted: true, loop: true });
    expect(
      await video.evaluate((v: HTMLVideoElement) => v.currentSrc),
    ).toContain("tamasha-weekly-desktop.mp4");
  });

  test("reduced motion shows the poster and never downloads the video", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const requests: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("tamasha-weekly") && r.url().endsWith(".mp4"))
        requests.push(r.url());
    });
    await page.goto("/");
    await page.locator("#tamasha-launch").scrollIntoViewIfNeeded();
    const video = weeklyVideo(page);
    // The poster is a responsive <picture> (PERF-03); the video takes the
    // file the picture chose, here the desktop one.
    await expect(video).toHaveAttribute(
      "poster",
      /\/assets\/tamasha-weekly-desktop\.webp$/,
    );
    await page.waitForTimeout(1500);
    expect(requests).toEqual([]);
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
});

test.describe("About page", () => {
  test("the story lights up the paragraph being read", async ({ page }) => {
    await page.goto("/about");
    const first = page.getByText(
      "For centuries, this land has sung in colour.",
    );
    const born = page.getByText("Music Mandi was born to build that system.");
    await expect(first).toHaveClass(/opacity-100/);
    await born.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(born).toHaveClass(/opacity-100/);
    // Dimmed, but still readable (RES-04: 60%, no blur; was 30% with blur).
    await expect(first).toHaveClass(/opacity-60/);
  });

  test("fits a 320px screen without sideways scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/about");
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      ),
    ).toBe(0);
  });
});
