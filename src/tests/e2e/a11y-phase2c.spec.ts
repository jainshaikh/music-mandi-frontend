import { expect, test, type Page } from "@playwright/test";

// Regression coverage for Phase 2C: contrast on the brand gradient, motion
// controls, the closed TELE ADs login and the remaining structure fixes
// (docs/FRONTEND_AUDIT.md A11Y-02, 03, 05, 07, 08, 22–28). Every integration
// request is intercepted.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\//, (route) => route.abort());
});

const BUTTON_INK = "rgb(9, 13, 24)";
const color = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => getComputedStyle(el).color);

test.describe("A11Y-02 / A11Y-03 / A11Y-24: contrast", () => {
  test("text on the brand gradient is Button Ink; grays meet AA", async ({
    page,
  }) => {
    await page.route(/\.mp4(\?|$)/, (route) => route.abort());
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    expect(await color(page, "#heroSlides .btn.fill")).toBe(BUTTON_INK);
    expect(await color(page, '#nav a[href="/artists/submit"]')).toBe(
      BUTTON_INK,
    );
    expect(await color(page, "#announcement")).toBe(BUTTON_INK);
    expect(await color(page, "#announcement a")).toBe(BUTTON_INK);
    expect(await color(page, "#closeAnn")).toBe(BUTTON_INK);
    expect(await color(page, "#final h2")).toBe(BUTTON_INK);
    expect(await color(page, '#final a[href="/contact"]')).toBe(BUTTON_INK);
    // Footer bottom row: Muted Gray (slate-400), not Faint Gray.
    expect(await color(page, "footer > div:last-child")).toBe(
      await page.evaluate(() => {
        const probe = document.createElement("span");
        probe.className = "text-slate-400";
        document.body.append(probe);
        const c = getComputedStyle(probe).color;
        probe.remove();
        return c;
      }),
    );
    // Inactive hero dots: Muted Gray, with a 1px Midnight Ink edge so they
    // hold 3:1 over the photos too.
    const dot = await page
      .locator('button[aria-label="Show slide 2"]')
      .evaluate((el) => {
        const s = getComputedStyle(el);
        return { bg: s.backgroundColor, shadow: s.boxShadow };
      });
    expect(dot.bg).toBe("rgb(144, 161, 185)");
    expect(dot.shadow).toContain("rgb(7, 10, 18) 0px 0px 0px 1px");
  });
});

test.describe("A11Y-05: hero carousel pause", () => {
  const current = (page: Page) =>
    page
      .locator('button[aria-label^="Show slide"][aria-current="true"]')
      .getAttribute("aria-label");

  test("the pause control stops rotation and the hero video", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Pause slideshow" });
    await toggle.click();
    await expect(
      page.getByRole("button", { name: "Play slideshow" }),
    ).toBeVisible();
    // Move the pointer away so hover isn't what holds it.
    await page.mouse.move(5, 890);
    await page.waitForTimeout(7200);
    expect(await current(page)).toBe("Show slide 1");
    expect(
      await page.evaluate(() =>
        [...document.querySelectorAll("#heroSlides video")].every(
          (v) => (v as HTMLVideoElement).paused,
        ),
      ),
    ).toBe(true);
  });

  test("reduced motion starts paused, on the poster, with no video", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const videos: string[] = [];
    page.on("request", (r) => {
      if (/\/assets\/release-track.*\.mp4/.test(r.url())) videos.push(r.url());
    });
    await page.goto("/");
    await expect(
      page.getByRole("button", { name: "Play slideshow" }),
    ).toBeVisible();
    await page.mouse.move(5, 890);
    await page.waitForTimeout(7200);
    expect(await current(page)).toBe("Show slide 1");
    expect(await page.locator("#heroSlides video").count()).toBe(0);
    expect(videos).toEqual([]);
  });
});

test.describe("A11Y-07: video pause controls", () => {
  test("each autoplaying video has a pause/play button", async ({ page }) => {
    await page.goto("/");
    await page.locator("#tamasha-launch").scrollIntoViewIfNeeded();
    const video = page.locator("#tamasha-launch video");
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused))
      .toBe(true);
    await page
      .getByRole("button", { name: "Pause Tamasha Music video" })
      .click();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.paused))
      .toBe(true);
    await expect(
      page.getByRole("button", { name: "Play Tamasha Music video" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Pause TELE ADs video" }),
    ).toBeAttached();
    await page.goto("/tele-ads");
    await expect(
      page.getByRole("button", { name: /background video$/ }),
    ).toBeAttached();
  });
});

test.describe("A11Y-08: site-wide motion pause", () => {
  test("one footer control pauses every loop, and the choice persists", async ({
    page,
  }) => {
    await page.route(/\.mp4(\?|$)/, (route) => route.abort());
    await page.goto("/");
    const marquee = page.locator(".animate-marquee").first();
    // Measured on screen: sections out of view are already paused by the
    // off-screen pause.
    const state = async () => {
      // A moving marquee is never "stable", so scroll its section instead.
      await marquee.evaluate((el) =>
        el.closest("section")!.scrollIntoView({ block: "center" }),
      );
      await page.waitForTimeout(300);
      return marquee.evaluate((el) => getComputedStyle(el).animationPlayState);
    };
    expect(await state()).toBe("running");

    await page.getByRole("button", { name: "Pause motion" }).click();
    await expect(page.locator(".mm-public")).toHaveAttribute(
      "data-motion",
      "paused",
    );
    expect(await state()).toBe("paused");

    // Persists across routes and reloads, applied before hydration.
    await page.goto("/about");
    await expect(page.locator(".mm-public")).toHaveAttribute(
      "data-motion",
      "paused",
    );
    await page.goto("/");
    expect(await state()).toBe("paused");
    await expect(
      page.getByRole("button", { name: "Play slideshow" }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Play motion" }).click();
    expect(await state()).toBe("running");
  });

  test("hidden when the device already reduces motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("footer")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /^(Pause|Play) motion$/ }),
    ).toHaveCount(0);
  });
});

test.describe("A11Y-22: the unfinished TELE ADs login", () => {
  test("redirects to the TELE ADs page instead of showing the form", async ({
    page,
  }) => {
    await page.goto("/tele-ads/login");
    await expect(page).toHaveURL(/\/tele-ads$/);
    await expect(page.locator("#loginForm")).toHaveCount(0);
  });
});

test.describe("A11Y-23: FAQ", () => {
  test("closed answers are hidden from assistive tech; open ones are not", async ({
    page,
  }) => {
    await page.goto("/");
    const faq = page.locator(".faq-redesign");
    // The first answer starts open on the home page; use the second.
    const first = faq.getByRole("button").nth(1);
    const panelId = await first.getAttribute("aria-controls");
    const panel = page.locator(`[id="${panelId}"]`);
    await expect(first).toHaveAttribute("aria-expanded", "false");
    expect(await panel.evaluate((el) => (el as HTMLElement).inert)).toBe(true);
    await first.click();
    await expect(first).toHaveAttribute("aria-expanded", "true");
    expect(await panel.evaluate((el) => (el as HTMLElement).inert)).toBe(false);
    // The "+" isn't part of the question's name.
    expect(
      await first.evaluate((b) =>
        b.querySelector("span")!.getAttribute("aria-hidden"),
      ),
    ).toBe("true");
  });
});

test.describe("A11Y-25: page structure", () => {
  test("skip link, labelled landmarks, page titles and the mock dashboard", async ({
    page,
  }) => {
    await page.goto("/about");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    await expect(page).toHaveTitle(/ · Music Mandi$/);
    await expect(
      page.getByRole("navigation", { name: "Primary" }),
    ).toBeAttached();
    await expect(
      page.getByRole("navigation", { name: "Footer" }),
    ).toBeAttached();

    await page.goto("/contact");
    await expect(page).toHaveTitle("Contact · Music Mandi");
    await page.goto("/");
    await expect(page).toHaveTitle("Music Mandi. Release. Track. Get Paid.");
    await expect(
      page.getByRole("img", { name: "Preview of the Music Mandi dashboard" }),
    ).toBeAttached();
    await expect(
      page.getByRole("heading", { name: "Good evening, Areeb." }),
    ).toHaveCount(0);
  });
});

test.describe("A11Y-26 / A11Y-28: names announced once, glyphs hidden", () => {
  test("marquee names, logos, arrows and the ► buttons", async ({ page }) => {
    await page.route(/\.mp4(\?|$)/, (route) => route.abort());
    await page.goto("/");
    const tree = await page.locator("main").ariaSnapshot();
    expect(tree.match(/Spotify/g)?.length).toBe(1);
    expect(tree.match(/Tamasha Music logo/g)?.length).toBe(1);
    expect(tree).not.toContain("✳");
    await expect(page.locator('#nav a[href="/"]')).toHaveAccessibleName(
      "Music Mandi",
    );
    await expect(page.locator("#announcement a")).toHaveAccessibleName(
      "Watch Tamasha Music",
    );
  });
});

test.describe("A11Y-27: campaign builder secondary semantics", () => {
  test("stepper, audio upload focus, city picker and audience estimate", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    const steps = page.getByRole("list", { name: "Campaign steps" });
    await expect(steps.getByRole("listitem")).toHaveCount(5);
    await expect(steps.locator('[aria-current="step"]')).toHaveText(/Setup/);

    await page.fill("#sellerName", "Regression campaign");
    const next = page.locator("section button.btn.fill", {
      hasText: "Continue",
    });
    await next.click();
    await next.click();
    // City picker: opens, Escape returns focus, Tab away closes.
    await page
      .getByRole("radiogroup", { name: "Location" })
      .getByRole("radio", { name: "Choose locations" })
      .click();
    const cities = page.getByRole("combobox", { name: "Cities" });
    await cities.focus();
    await expect(cities).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(cities).toBeFocused();
    await expect(cities).toHaveAttribute("aria-expanded", "false");

    await next.click();
    await page.locator("#sellerAudioFile").setInputFiles({
      name: "ad.wav",
      mimeType: "audio/wav",
      buffer: Buffer.from("RIFF0000WAVEfmt "),
    });
    await expect(page.getByRole("button", { name: "Replace" })).toBeFocused();

    await page.goto("/tele-ads");
    await expect(
      page.locator('[aria-live="polite"]', { hasText: "Estimated audience:" }),
    ).toBeAttached();
  });
});
