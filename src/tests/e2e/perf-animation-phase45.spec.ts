import { expect, test } from "@playwright/test";

// Regression coverage for Phases 4 and 5 (docs/FRONTEND_AUDIT.md ANI-01,
// ANI-03, ANI-06, PERF-01, PERF-02, PERF-07, PERF-08). Every integration
// request is intercepted.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\//, (route) => route.abort());
});

test.describe("without JavaScript (PERF-01)", () => {
  test.use({ javaScriptEnabled: false });
  test("the About hero and every reveal are visible", async ({ page }) => {
    await page.goto("/about");
    await expect(
      page.getByRole("heading", { level: 1, name: /Building the Music/ }),
    ).toBeVisible();
    await page.waitForTimeout(1200);
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll("main *")].filter(
          (el) =>
            getComputedStyle(el).opacity === "0" &&
            el.textContent?.trim() &&
            el.getBoundingClientRect().height > 0,
        ).length,
    );
    expect(hidden).toBe(0);
  });
});

test("About loops pause off-screen, pseudo-elements included (ANI-01)", async ({
  page,
}) => {
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
  await page.goto("/about");
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  // Wait for the off-screen observer to mark the hero, not a fixed time.
  await page.waitForFunction(() =>
    document.querySelector("section[data-pause-offscreen][data-offscreen]"),
  );
  const running = () =>
    page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => a.playState === "running")
        .map((a) => (a as CSSAnimation).animationName),
    );
  // Nothing from the hero (bars, record, breathing rings) or the node rings.
  await expect.poll(running).not.toContain("about-bar");
  const now = await running();
  expect(now).not.toContain("orbit-spin");
  expect(now).not.toContain("about-node-ring");
});

test("the partner belt never runs out at 1920px, and the DSP seam doesn't jump (ANI-03)", async ({
  page,
}) => {
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
  await page.setViewportSize({ width: 1920, height: 1000 });
  await page.goto("/");
  const result = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const belt = document.querySelector(".animate-marquee") as HTMLElement;
    const anim = belt.getAnimations()[0];
    anim.pause();
    const duration = anim.effect!.getTiming().duration as number;
    let minRight = Infinity;
    for (const f of [0, 0.5, 0.999]) {
      anim.currentTime = duration * f;
      minRight = Math.min(minRight, belt.getBoundingClientRect().right);
    }
    const row = document.querySelector(
      '[class*="animate-dsp-scroll"]',
    ) as HTMLElement;
    const a = row.getAnimations()[0];
    a.pause();
    const d = a.effect!.getTiming().duration as number;
    const half = row.children.length / 2;
    a.currentTime = 0;
    const start = row.children[0].getBoundingClientRect().left;
    a.currentTime = d - 0.001;
    const end = row.children[half].getBoundingClientRect().left;
    return { emptyPx: vw - minRight, seam: Math.abs(end - start) };
  });
  expect(result.emptyPx).toBeLessThanOrEqual(0);
  expect(result.seam).toBeLessThan(1);
});

test("Save-Data visitors get the hero posters only (PERF-02)", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "connection", {
      value: { saveData: true, effectiveType: "4g" },
      configurable: true,
    }),
  );
  const videos: string[] = [];
  page.on("request", (r) => {
    if (/\.mp4(\?|$)/.test(r.url())) videos.push(r.url());
  });
  await page.goto("/");
  await page.waitForTimeout(4000);
  expect(videos).toEqual([]);
  await expect(page.locator("#heroSlides img").first()).toBeVisible();
});

test("a returning visitor starts with the bar dismissed (PERF-07)", async ({
  page,
}) => {
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
  await page.addInitScript(() => {
    localStorage.setItem("mmAnnDismissed", "1");
    document.addEventListener("DOMContentLoaded", () => {
      const nav = document.querySelector("#nav")!;
      const bar = document.querySelector("#announcement")!;
      (window as unknown as { __first: unknown }).__first = {
        navTop: nav.getBoundingClientRect().top,
        bar: getComputedStyle(bar).visibility,
      };
    });
  });
  await page.goto("/about");
  expect(
    await page.evaluate(
      () => (window as unknown as { __first: unknown }).__first,
    ),
  ).toEqual({ navTop: 0, bar: "hidden" });
});

test("public pages ship no web fonts (PERF-08)", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).not.toMatch(/geist/i);
  expect(html).not.toMatch(/rel="preconnect"/);
});
