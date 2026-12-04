import { expect, test, type Page } from "@playwright/test";

const LINK_FIELDS = ["instagram", "youtube", "spotify", "musicLink"];

// Every field the Submit Music form requires.
async function fillRequired(page: Page) {
  await page.fill('[name="fullName"]', "Ayesha Khan");
  await page.fill('[name="artistName"]', "Test Artist");
  await page.fill('[name="email"]', "ayesha@example.com");
  await page.fill('[name="phone"]', "+92 300 1234567");
  await page.fill('[name="city"]', "Lahore");
  await page.getByRole("button", { name: "Rock", exact: true }).click();
  await page.fill('[name="bio"]', "Rock from Lahore.");
}

// Regression coverage for the QA bug report fixes. Every API call is mocked,
// so no real emails are sent.
test.describe("Submit Music form", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/integrations/spotify-search**", (route) =>
      route.fulfill({ json: { artists: [] } }),
    );
  });

  test("BUG-11: a failed submission keeps everything the artist typed", async ({
    page,
  }) => {
    await page.route("**/api/integrations/artist-submit", (route) =>
      route.fulfill({
        status: 502,
        json: { error: "Could not submit right now. Please try again." },
      }),
    );
    await page.goto("/artists/submit");

    await fillRequired(page);
    await page.fill('[name="musicLink"]', "https://open.spotify.com/track/x");
    await page.click('#artistForm button[type="submit"]');

    await expect(page.locator('#artistForm [role="alert"]')).toHaveText(
      "Could not submit right now. Please try again.",
    );
    await expect(page.locator('[name="fullName"]')).toHaveValue("Ayesha Khan");
    await expect(page.locator('[name="bio"]')).toHaveValue("Rock from Lahore.");
  });

  test("BUG-02: the Spotify link is only filled by a deliberate pick", async ({
    page,
  }) => {
    await page.route("**/api/integrations/spotify-search**", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await route.fulfill({
        json: {
          artists: [
            {
              id: "1",
              name: "Young Stunners",
              genres: [],
              image: null,
              externalUrl: "https://open.spotify.com/artist/AAA",
            },
          ],
        },
      });
    });
    await page.goto("/artists/submit");
    const results = page.locator('[class*="artist-search-results"]');
    const spotify = page.locator('[name="spotify"]');

    // Moving on before the search answers must not pop the list open over
    // the Phone/Genre fields.
    await page.fill('[name="artistName"]', "Young Stunners");
    await page.click('[name="email"]');
    await page.waitForTimeout(1200);
    await expect(results).toHaveCount(0);
    await page.click('[name="phone"]');
    await expect(spotify).toHaveValue("");

    // A real pick fills it; editing the name afterwards clears it again.
    await page.fill('[name="artistName"]', "Young Stun");
    await results.locator("button", { hasText: "Young Stunners" }).click();
    await expect(spotify).toHaveValue("https://open.spotify.com/artist/AAA");
    await page.locator('[name="artistName"]').press("End");
    await page.keyboard.type("X");
    await expect(spotify).toHaveValue("");
  });

  test("BUG-11: files over the upload limit are stopped before sending", async ({
    page,
  }) => {
    let requests = 0;
    await page.route("**/api/integrations/artist-submit", (route) => {
      requests++;
      return route.fulfill({ json: { ok: true } });
    });
    await page.goto("/artists/submit");

    await page.setInputFiles("#files", {
      name: "big.wav",
      mimeType: "audio/wav",
      buffer: Buffer.alloc(5 * 1024 * 1024),
    });

    await expect(page.locator("#files ~ .error")).toBeVisible();
    expect(requests).toBe(0);
  });
  test("Bug sheet #1: Other links sits next to Spotify, under Instagram/YouTube", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto("/artists/submit");
    await expect(page.locator('label[for="musicLink"]')).toHaveText(
      "Other links",
    );
    await expect(
      page.getByText("Link to your music", { exact: true }),
    ).toHaveCount(0);

    const boxes = async () => {
      const [files, ig, yt, sp, other] = await Promise.all(
        ["files", ...LINK_FIELDS].map(
          async (name) =>
            (await page.locator(`[name="${name}"]`).boundingBox())!,
        ),
      );
      return { files, ig, yt, sp, other };
    };

    // Desktop: Instagram | YouTube, then Spotify | Other links, all the same
    // size; uploads sit above them, straight under Genre.
    let b = await boxes();
    expect(b.yt.y).toBeCloseTo(b.ig.y, 0);
    expect(b.yt.x).toBeGreaterThan(b.ig.x);
    expect(b.other.y).toBeCloseTo(b.sp.y, 0);
    expect(b.other.x).toBeGreaterThan(b.sp.x);
    expect(b.sp.y).toBeGreaterThan(b.ig.y);
    expect(b.sp.x).toBeCloseTo(b.ig.x, 0);
    expect(b.other.x).toBeCloseTo(b.yt.x, 0);
    for (const box of [b.yt, b.sp, b.other]) {
      expect(box.width).toBeCloseTo(b.ig.width, 0);
      expect(box.height).toBeCloseTo(b.ig.height, 0);
    }
    expect(b.files.y).toBeLessThan(b.ig.y);

    // Mobile: one column, same order, full width.
    await page.setViewportSize({ width: 390, height: 844 });
    b = await boxes();
    const ys = [b.files, b.ig, b.yt, b.sp, b.other].map((box) => box.y);
    expect(ys).toEqual([...ys].sort((x, y) => x - y));
    expect(b.other.width).toBeCloseTo(b.ig.width, 0);
    expect(b.other.x).toBeCloseTo(b.ig.x, 0);
  });

  test("Bug sheet #3: submits with every link field left empty", async ({
    page,
  }) => {
    let requests = 0;
    await page.route("**/api/integrations/artist-submit", (route) => {
      requests++;
      return route.fulfill({ json: { ok: true } });
    });
    await page.goto("/artists/submit");

    for (const name of LINK_FIELDS) {
      await expect(page.locator(`[name="${name}"]`)).not.toHaveAttribute(
        "required",
      );
    }

    // A link is validated once one is typed in…
    await fillRequired(page);
    await page.fill('[name="instagram"]', "http://instagram.com/ayesha");
    await page.click('#artistForm button[type="submit"]');
    await expect(
      page.locator('.field:has([name="instagram"]) .error'),
    ).toBeVisible();
    expect(requests).toBe(0);

    // …and empty links are fine.
    await page.fill('[name="instagram"]', "");
    await page.click('#artistForm button[type="submit"]');
    await expect(page.getByText("Got it. We're listening.")).toBeVisible();
    expect(requests).toBe(1);
  });

  test("Bug sheet #4: every required field, and only those, has a red asterisk", async ({
    page,
  }) => {
    await page.goto("/artists/submit");
    const marks = page.locator('#artistForm label > span[aria-hidden="true"]');
    const labels = await marks.evaluateAll((spans) =>
      spans.map((span) => span.parentElement!.textContent!.replace("*", "")),
    );
    expect(labels).toEqual([
      "Full name",
      "Artist or band name",
      "Email",
      "Phone",
      "City",
      "Genre",
      "Tell us about yourself",
    ]);
    await expect(marks.first()).toHaveText("*");
    // Red, not the grey every label uses.
    await expect(marks.first()).toHaveClass(/text-red-500/);
    const [markColor, labelColor] = await marks
      .first()
      .evaluate((span) => [
        getComputedStyle(span).color,
        getComputedStyle(span.parentElement!).color,
      ]);
    expect(markColor).not.toBe(labelColor);
  });

  test("Bug sheet #5: the bio stops at 100 characters with a live counter", async ({
    page,
  }) => {
    await page.goto("/artists/submit");
    const bio = page.locator("#bio");
    const counter = page.locator("#bio-count");
    const limitMessage = page.getByText("Maximum 100 characters allowed.");

    await expect(counter).toHaveText("0/100");
    await bio.fill("Rock from Lahore.");
    await expect(counter).toHaveText("17/100");
    await expect(limitMessage).toHaveCount(0);

    // Pasting past the limit keeps only the first 100 characters.
    await bio.fill("");
    await bio.focus();
    await page.keyboard.insertText("x".repeat(150));
    await expect(bio).toHaveValue("x".repeat(100));
    await expect(counter).toHaveText("100/100");
    await expect(limitMessage).toBeVisible();

    // Typing more changes nothing.
    await page.keyboard.type("yz");
    await expect(bio).toHaveValue("x".repeat(100));
  });
});

test.describe("Create Campaign wizard", () => {
  test("BUG-08: step 4 can't be completed without an audio ad", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    await page.fill("#sellerName", "Eid Campaign");
    const continueButton = page
      .locator('#sellerCampaignForm button.btn.fill:has-text("Continue")')
      .first();
    for (let i = 0; i < 3; i++) await continueButton.click();

    await expect(page.locator("#sellerStrength")).toHaveText("Needs audio");
    await continueButton.click();
    await expect(
      page.getByText("Please upload your audio ad to continue."),
    ).toBeVisible();
    await expect(page.locator("#sellerAudioFile")).toBeAttached();

    await page.setInputFiles("#sellerAudioFile", {
      name: "ad.mp3",
      mimeType: "audio/mpeg",
      buffer: Buffer.alloc(100 * 1024),
    });
    await expect(page.locator("#sellerStrength")).not.toHaveText("Needs audio");
    await continueButton.click();
    await expect(page.locator("#sellerPolicy")).toBeVisible();
  });
});
