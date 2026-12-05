import { expect, test, type Page } from "@playwright/test";

// Regression coverage for the Phase 2A accessibility and interaction fixes
// (docs/FRONTEND_AUDIT.md A11Y-01, A11Y-09, A11Y-10, A11Y-06, A11Y-04,
// RES-07). Nothing here submits a form; every API call is blocked.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\//, (route) => route.abort());
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
});

const focusStyle = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        focusVisible: el.matches(":focus-visible"),
        outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
        shadow: cs.boxShadow,
      };
    });

test.describe("A11Y-01: keyboard focus indicator", () => {
  test("keyboard focus draws the two-tone ring; a mouse click does not", async ({
    page,
  }) => {
    await page.goto("/");
    // Keyboard modality, then focus a nav link.
    await page.keyboard.press("Shift");
    await page.locator('#nav a[href="/about"]').focus();
    const keyboard = await focusStyle(page, '#nav a[href="/about"]');
    expect(keyboard.focusVisible).toBe(true);
    expect(keyboard.outline).toBe("solid 2px rgb(255, 255, 255)");
    expect(keyboard.shadow).toContain("rgb(7, 10, 18) 0px 0px 0px 6px");

    // A mouse click on a control focuses it without the ring.
    const dot = page.locator('button[aria-label="Show slide 2"]');
    await dot.click();
    const mouse = await focusStyle(page, 'button[aria-label="Show slide 2"]');
    expect(mouse.focusVisible).toBe(false);
    expect(mouse.outline).not.toContain("solid 2px rgb(255, 255, 255)");
  });

  test("gradient buttons swap their glow for the ink band while focused", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Shift");
    await page.locator("#nav a.btn").focus();
    // `.btn` eases every property over 0.35s, so wait for the settled ring.
    await expect
      .poll(async () => (await focusStyle(page, "#nav a.btn")).outline)
      .toBe("solid 2px rgb(255, 255, 255)");
    await expect
      .poll(async () => (await focusStyle(page, "#nav a.btn")).shadow)
      .toContain("rgb(7, 10, 18) 0px 0px 0px 6px");
  });

  test("form fields keep their own pink border focus treatment", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.keyboard.press("Shift");
    await page.locator('#contactForm input[name="name"]').focus();
    const field = await page
      .locator('#contactForm input[name="name"]')
      .evaluate((el) => {
        const cs = getComputedStyle(el);
        return { border: cs.borderTopColor, outline: cs.outlineStyle };
      });
    // The shared marketing field's Focus Pink (#ff4b83), since VIS-06.
    expect(field.border).toBe("rgb(255, 75, 131)");
    expect(field.outline).toBe("none");
  });
});

test.describe("A11Y-09: dismissed announcement bar", () => {
  test("leaves the tab order and the accessibility tree, and hands focus to the logo", async ({
    page,
  }) => {
    await page.goto("/");
    // "Skip to content" is the first stop (A11Y-25); the bar's link is next.
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip-link")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator("#announcement a")).toBeFocused();
    // Under load, Enter can land before React has hydrated the button (its
    // click would then do nothing): wait for React's props on the element.
    await page.waitForFunction(() =>
      Object.keys(document.querySelector("#closeAnn") ?? {}).some((k) =>
        k.startsWith("__reactProps"),
      ),
    );
    await page.locator("#closeAnn").focus();
    await page.keyboard.press("Enter");

    await expect(page.locator('#nav a[href="/"]')).toBeFocused();
    const bar = page.locator("#announcement");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    expect(await bar.evaluate((el) => (el as HTMLElement).inert)).toBe(true);

    // On later visits the bar stays dismissed: after the skip link, the logo
    // is the next stop.
    await page.reload();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.locator('#nav a[href="/"]')).toBeFocused();
  });
});

test.describe("A11Y-10: native cursor", () => {
  const cursors = (page: Page) =>
    page.evaluate(() => ({
      active: document.documentElement.classList.contains("mm-cursor-active"),
      btn: getComputedStyle(document.querySelector(".mm-public a.btn")!).cursor,
      faq: getComputedStyle(document.querySelector('[class*="faq-q"]')!).cursor,
      close: getComputedStyle(document.querySelector("#closeAnn")!).cursor,
    }));

  test("stays visible with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    expect(await cursors(page)).toEqual({
      active: false,
      btn: "pointer",
      faq: "pointer",
      close: "pointer",
    });
  });

  test("hides only while the custom cursor is visible, across the 950px edge", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expect.poll(async () => (await cursors(page)).active).toBe(true);
    expect((await cursors(page)).btn).toBe("none");

    // Below 950px the dot is hidden, so the native cursor comes back.
    await page.setViewportSize({ width: 949, height: 900 });
    await expect.poll(async () => (await cursors(page)).active).toBe(false);
    expect(await cursors(page)).toMatchObject({
      btn: "pointer",
      faq: "pointer",
      close: "pointer",
    });

    await page.setViewportSize({ width: 950, height: 900 });
    await expect.poll(async () => (await cursors(page)).active).toBe(true);
  });

  test("magnetic buttons still lean toward a mouse below 950px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto("/");
    // The cursor script places its (hidden) dot as soon as it starts: wait for
    // that, so the mouse doesn't move before the listeners exist.
    await expect
      .poll(() =>
        page
          .locator("#cursor")
          .evaluate((el) => (el as HTMLElement).style.transform),
      )
      .not.toBe("");
    const cta = page.locator('#heroSlides [data-slide="0"] .btn');
    const box = (await cta.boundingBox())!;
    // Off-centre, so the lean is non-zero. The lean is written to the
    // `translate` property, so it composes with the hover lift (ANI-06).
    await page.mouse.move(box.x + box.width - 4, box.y + box.height - 4);
    await expect
      .poll(() => cta.evaluate((el) => (el as HTMLElement).style.translate))
      .toMatch(/^\d/);
    expect(
      await cta.evaluate((el) => (el as HTMLElement).style.transform),
    ).toBe("");
    expect((await cursors(page)).active).toBe(false);
  });
});

test.describe("A11Y-06: hero carousel", () => {
  test("one page h1, and only the visible slide is reachable on every slide", async ({
    page,
  }) => {
    await page.goto("/");
    const h1s = await page.evaluate(() =>
      [...document.querySelectorAll("h1")].map((h) => ({
        text: h.textContent?.trim(),
        inert: !!h.closest("[inert]"),
      })),
    );
    expect(h1s).toEqual([
      { text: "Music Mandi. Release. Track. Get Paid.", inert: false },
    ]);

    for (let slide = 0; slide < 3; slide++) {
      await page.click(`button[aria-label="Show slide ${slide + 1}"]`);
      const state = await page.evaluate(() => ({
        live: [...document.querySelectorAll("#heroSlides [data-slide]")].map(
          (a) => !(a as HTMLElement).inert,
        ),
        reachableLinks: [...document.querySelectorAll("#heroSlides a")]
          .filter((a) => !a.closest("[inert]"))
          .map((a) => a.textContent?.trim()),
        current: [
          ...document.querySelectorAll('button[aria-label^="Show slide"]'),
        ].map((d) => d.getAttribute("aria-current")),
      }));
      expect(state.live).toEqual([0, 1, 2].map((i) => i === slide));
      expect(state.current).toEqual(
        [0, 1, 2].map((i) => (i === slide ? "true" : null)),
      );
      expect(state.reachableLinks).toEqual(
        [["Submit Your Music"], [], ["Create a Campaign"]][slide],
      );
    }
  });

  test("autoplay never fades out a focused slide CTA", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Shift");
    await page.locator('#heroSlides [data-slide="0"] a').focus();
    // Longer than one 6.5s autoplay interval.
    await page.waitForTimeout(7200);
    await expect(
      page.locator('button[aria-label="Show slide 1"]'),
    ).toHaveAttribute("aria-current", "true");
    await expect(page.locator('#heroSlides [data-slide="0"] a')).toBeFocused();
  });
});

test.describe("A11Y-04 / RES-07: mobile menu", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
  });

  test("exposes its state, keeps focus inside, and closes on Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator("#hamb");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveAttribute("aria-controls", "mobileMenu");
    await expect(toggle).toHaveAttribute("aria-label", "Open menu");

    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAttribute("aria-label", "Close menu");
    await expect(page.locator('#mobileMenu a[href="/tele-ads"]')).toBeFocused();

    // Tab and Shift+Tab never leave the toggle and the menu links. `body`
    // stands in for the browser's own UI at the end of the tab order, and
    // `nextjs-portal` is the Next.js dev overlay (dev server only).
    for (const key of ["Tab", "Tab", "Tab", "Tab", "Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      const inside = await page.evaluate(
        () =>
          document.activeElement === document.body ||
          document.activeElement?.tagName === "NEXTJS-PORTAL" ||
          !!document.activeElement?.closest("#mobileMenu, #hamb"),
      );
      expect(inside).toBe(true);
    }
    expect(
      await page.evaluate(() => document.querySelector("main")!.inert),
    ).toBe(true);

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    expect(
      await page.evaluate(() => ({
        menuInert: (document.querySelector("#mobileMenu") as HTMLElement).inert,
        mainInert: document.querySelector("main")!.inert,
        locked: document.body.classList.contains("menu-open"),
      })),
    ).toEqual({ menuInert: true, mainInert: false, locked: false });
  });

  test("crossing to desktop width closes the menu and releases the scroll lock", async ({
    page,
  }) => {
    await page.goto("/");
    await page.click("#hamb");
    await expect(page.locator("#hamb")).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect
      .poll(() =>
        page.evaluate(() => ({
          locked: document.body.classList.contains("menu-open"),
          overflow: getComputedStyle(document.body).overflowY,
          mainInert: document.querySelector("main")!.inert,
        })),
      )
      .toEqual({ locked: false, overflow: "auto", mainInert: false });
  });

  test("navigating through a menu link leaves no interactive overlay behind", async ({
    page,
  }) => {
    await page.goto("/");
    await page.click("#hamb");
    await page.locator('#mobileMenu a[href="/about"]').click();
    await page.waitForURL("**/about");
    await expect(page.locator("#hamb")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(
      await page.evaluate(() => ({
        menuInert: (document.querySelector("#mobileMenu") as HTMLElement).inert,
        locked: document.body.classList.contains("menu-open"),
      })),
    ).toEqual({ menuInert: true, locked: false });
  });
});

test.describe("A11Y-04: mobile menu with reduced motion", () => {
  test("still moves focus into the menu and back", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator("#hamb").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator('#mobileMenu a[href="/tele-ads"]')).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(page.locator("#hamb")).toBeFocused();
  });
});
