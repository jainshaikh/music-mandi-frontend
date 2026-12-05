import { expect, test, type Page } from "@playwright/test";

// Regression coverage for Phase 3: the responsive fixes (docs/FRONTEND_AUDIT.md
// RES-01 to RES-10, CQ-04) and the Phase 2C follow-ups. Every integration
// request and video is intercepted; the one campaign submission is mocked.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\/|\.mp4(\?|$)/, (route) =>
    route.abort(),
  );
});

const sideScroll = (page: Page) =>
  page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );

const box = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
    });

// Width and height of the area around `selector`'s centre where a tap still
// lands on it (pseudo-element hit areas included).
const hitArea = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const on = (x: number, y: number) => {
        const hit = document.elementFromPoint(x, y);
        return !!hit && (hit === el || el.contains(hit));
      };
      const reach = (dx: number, dy: number) => {
        let d = 0;
        while (d < 40 && on(cx + dx * (d + 1), cy + dy * (d + 1))) d++;
        return d;
      };
      return {
        width: reach(-1, 0) + reach(1, 0) + 1,
        height: reach(0, -1) + reach(0, 1) + 1,
      };
    });

function wav() {
  const n = 800;
  const b = Buffer.alloc(44 + n, 128);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + n, 4);
  b.write("WAVE", 8);
  b.write("fmt ", 12);
  b.writeUInt32LE(16, 16);
  b.writeUInt16LE(1, 20);
  b.writeUInt16LE(1, 22);
  b.writeUInt32LE(8000, 24);
  b.writeUInt32LE(8000, 28);
  b.writeUInt16LE(1, 32);
  b.writeUInt16LE(8, 34);
  b.write("data", 36);
  b.writeUInt32LE(n, 40);
  return b;
}

const continueButton = (page: Page) =>
  page.locator("section button.btn.fill", { hasText: "Continue" });

async function toCreativeStep(page: Page) {
  await page.goto("/tele-ads/create");
  await page.fill("#sellerName", "Responsive campaign");
  for (let i = 0; i < 3; i++) await continueButton(page).click();
  await page.setInputFiles("#sellerAudioFile", {
    name: "ad.wav",
    mimeType: "audio/wav",
    buffer: wav(),
  });
}

test("RES-01: the home page never scrolls sideways", async ({ page }) => {
  for (const width of [640, 800, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page
      .locator("#dashboard")
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(400);
    expect(await sideScroll(page)).toBe(0);
  }
});

test.describe("RES-02 / RES-03 / RES-10: inner pages start below the chrome", () => {
  for (const dismissed of [false, true]) {
    test(`kickers clear the nav (announcement ${dismissed ? "dismissed" : "shown"})`, async ({
      page,
    }) => {
      if (dismissed)
        await page.addInitScript(() =>
          localStorage.setItem("mmAnnDismissed", "1"),
        );
      for (const width of [320, 640, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const route of ["/artists/submit", "/tele-ads/create"]) {
          await page.goto(route);
          await page.waitForTimeout(600);
          const nav = await box(page, "#nav");
          const kicker = await box(page, "main .route-kicker");
          expect(
            kicker.top,
            `${route} at ${width}px: kicker under the nav`,
          ).toBeGreaterThan(nav.bottom);
        }
      }
    });
  }

  test("Contact uses the shared offset only", async ({ page }) => {
    for (const [width, offset] of [
      [390, "92px"],
      [619, "92px"],
      [620, "106px"],
      [1440, "106px"],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/contact");
      const pads = await page.evaluate(() => ({
        shell: getComputedStyle(document.querySelector(".page-shell")!)
          .paddingTop,
        page: getComputedStyle(
          document.querySelector('[class*="contact-page"]')!,
        ).paddingTop,
      }));
      expect(pads).toEqual({ shell: offset, page: "0px" });
    }
  });
});

test.describe("RES-04: the About story", () => {
  test("no line starts off-screen and dimmed paragraphs stay readable", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");
    const story = page.locator("p.transition-\\[opacity\\,translate\\]");
    await story.nth(1).evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(800);
    const paragraphs = await story.evaluateAll((els) =>
      els.map((el) => ({
        left: el.getBoundingClientRect().left,
        opacity: +getComputedStyle(el).opacity,
        filter: getComputedStyle(el).filter,
      })),
    );
    for (const p of paragraphs) {
      expect(p.left).toBeGreaterThanOrEqual(0);
      expect(p.opacity).toBeGreaterThanOrEqual(0.6);
      expect(p.filter).toBe("none");
    }
    // The effect itself is kept: one paragraph is lit, the rest dimmed.
    expect(paragraphs.filter((p) => p.opacity === 1)).toHaveLength(1);
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });
    test("every paragraph is at full strength", async ({ page }) => {
      await page.goto("/about");
      const opacities = await page
        .locator("p.transition-\\[opacity\\,translate\\]")
        .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));
      expect(opacities.length).toBeGreaterThan(3);
      expect(new Set(opacities)).toEqual(new Set(["1"]));
    });
  });
});

test.describe("RES-08: campaign modals on phones", () => {
  test("the ad preview is one column on phones and three from 620px", async ({
    page,
  }) => {
    for (const [width, columns] of [
      [320, 1],
      [620, 3],
    ] as const) {
      await page.setViewportSize({ width, height: 640 });
      await toCreativeStep(page);
      await page.locator("#sellerFullPreview").click();
      const dialog = page.locator("dialog[open]");
      await expect(dialog).toBeVisible();
      const layout = await dialog.evaluate((d) => ({
        columns: getComputedStyle(
          d.querySelector("[id$='-steps']")!,
        ).gridTemplateColumns.split(" ").length,
        overflow: d.scrollWidth - d.clientWidth,
      }));
      expect(layout).toEqual({ columns, overflow: 0 });
      await page.keyboard.press("Escape");
    }
  });

  test("a tall dialog scrolls from its top on a short screen", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 420 });
    await toCreativeStep(page);
    await continueButton(page).click();
    await page.check("#sellerPolicy");
    await page.click("#sellerSubmit");
    const dialog = page.locator("dialog[open]");
    await expect(dialog).toBeVisible();
    const card = await dialog.evaluate((d) => {
      d.scrollTop = 0;
      const top = d
        .querySelector(".flow-modal-card")!
        .getBoundingClientRect().top;
      return { top, scrolls: d.scrollHeight > d.clientHeight };
    });
    expect(card.scrolls).toBe(true);
    expect(card.top).toBeGreaterThanOrEqual(0);
  });
});

test.describe("RES-09: touch targets", () => {
  test("menu, dismiss, remove and slider targets", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menu = await hitArea(page, "#hamb");
    expect(menu.width).toBeGreaterThanOrEqual(44);
    expect(menu.height).toBeGreaterThanOrEqual(44);
    // The × reaches the top of the screen, so its height stops there.
    const dismiss = await hitArea(page, "#closeAnn");
    expect(dismiss.width).toBeGreaterThanOrEqual(44);
    expect(dismiss.height).toBeGreaterThanOrEqual(38);

    await page.goto("/artists/submit");
    await page.locator('[class*="searchInput"]').focus();
    await page.locator("[data-add-genre]").first().click();
    const remove = await hitArea(page, "[data-remove-genre]");
    expect(remove.width).toBeGreaterThanOrEqual(24);
    expect(remove.height).toBeGreaterThanOrEqual(24);

    await page.goto("/tele-ads/create");
    await page.fill("#sellerName", "Responsive campaign");
    await continueButton(page).click();
    expect(
      (await box(page, 'section input[type="range"]')).bottom -
        (await box(page, 'section input[type="range"]')).top,
    ).toBeGreaterThanOrEqual(24);
  });
});

test("Small-phone targeting cards don't overlap", async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/tele-ads");
    await page
      .locator('[class*="audience-lab"]')
      .evaluate((el) => el.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1600);
    const overlaps = await page.evaluate(() => {
      const rects = [
        ...document.querySelectorAll(
          '[class*="audience-card"], [class*="audience-center"]',
        ),
      ].map((el) => el.getBoundingClientRect());
      let n = 0;
      for (let i = 0; i < rects.length; i++)
        for (let j = i + 1; j < rects.length; j++) {
          const a = rects[i];
          const b = rects[j];
          if (
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5
          )
            n++;
        }
      return n;
    });
    expect(overlaps, `overlaps at ${width}px`).toBe(0);
  }
});

test("CQ-04: components switch together at 620 and 950px", async ({ page }) => {
  const mode = () =>
    page.evaluate(() => ({
      shellTop: getComputedStyle(document.querySelector(".page-shell")!)
        .paddingTop,
      contactColumns: getComputedStyle(
        document.querySelector('[class*="contact-fields"]')!,
      ).gridTemplateColumns.split(" ").length,
      menuButton: getComputedStyle(document.querySelector("#hamb")!).display,
      heroColumns: getComputedStyle(
        document.querySelector('[class*="contact-hero"]')!,
      ).gridTemplateColumns.split(" ").length,
    }));
  const at = async (width: number) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/contact");
    return mode();
  };
  expect(await at(619)).toEqual({
    shellTop: "92px",
    contactColumns: 1,
    menuButton: "block",
    heroColumns: 1,
  });
  expect(await at(620)).toEqual({
    shellTop: "106px",
    contactColumns: 2,
    menuButton: "block",
    heroColumns: 1,
  });
  expect(await at(949)).toMatchObject({ menuButton: "block", heroColumns: 1 });
  expect(await at(950)).toMatchObject({ menuButton: "none", heroColumns: 2 });
});

test.describe("Phase 2C follow-ups", () => {
  test("field edges use the field-border colour", async ({ page }) => {
    await page.goto("/contact");
    expect(
      await page
        .locator('[class*="contact-fields"] input')
        .first()
        .evaluate((el) => getComputedStyle(el).borderTopColor),
    ).toBe("rgb(98, 116, 142)");
    await page.goto("/artists/submit");
    expect(
      await page
        .locator(".field > input")
        .first()
        .evaluate((el) => getComputedStyle(el).borderTopColor),
    ).toBe("rgb(98, 116, 142)");
  });

  test("the confirmation leads back to TELE ADs", async ({ page }) => {
    await page.route(/\/api\/integrations\/campaign-submit/, (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      }),
    );
    await toCreativeStep(page);
    await continueButton(page).click();
    await page.check("#sellerPolicy");
    await page.click("#sellerSubmit");
    const dialog = page.locator("dialog[open]");
    await dialog.getByLabel("Name").fill("Someone");
    await dialog.getByLabel("Work email").fill("someone@example.com");
    await dialog.getByLabel("Work email").press("Enter");
    const back = page.getByRole("link", { name: "Back to TELE ADs" });
    await expect(back).toHaveAttribute("href", "/tele-ads");
    await expect(page.getByText("Go to Dashboard")).toHaveCount(0);
  });

  test("the TELE ADs hero copy has its own scrim", async ({ page }) => {
    await page.goto("/tele-ads");
    const scrim = await page
      .locator('[class*="tele-clean-copy"]')
      .first()
      .evaluate((el) => getComputedStyle(el, "::before").backgroundImage);
    expect(scrim).toContain("linear-gradient");
  });
});
