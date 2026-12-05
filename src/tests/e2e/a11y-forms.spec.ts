import { expect, test, type Page } from "@playwright/test";

// Regression coverage for the Phase 2B accessibility fixes: modals, forms,
// custom widgets and campaign controls (docs/FRONTEND_AUDIT.md A11Y-11 to
// A11Y-21). Every integration request is intercepted: nothing is sent.

test.beforeEach(async ({ page }) => {
  await page.route(/\/api\/integrations\//, (route) => route.abort());
  await page.route(/\.mp4(\?|$)/, (route) => route.abort());
});

// A tiny valid WAV, so the campaign builder's required audio step passes.
function wav() {
  const n = 400;
  const b = Buffer.alloc(44 + n, 128);
  b.write("RIFF", 0);
  b.writeUInt32LE(36 + n, 4);
  b.write("WAVEfmt ", 8);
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

/** Walks the campaign builder to step 4 (Creative) with an audio file attached. */
async function toCreativeStep(page: Page) {
  await page.goto("/tele-ads/create");
  await page.fill("#sellerName", "Regression campaign");
  for (let i = 0; i < 3; i++) await continueButton(page).click();
  await page.setInputFiles("#sellerAudioFile", {
    name: "ad.wav",
    mimeType: "audio/wav",
    buffer: wav(),
  });
}

/** Walks on to step 5 (Review) and ticks the policy box. */
async function toReviewStep(page: Page) {
  await toCreativeStep(page);
  await continueButton(page).click();
  await page.check("#sellerPolicy");
}

const openDialog = (page: Page) => page.locator("dialog[open]");

test.describe("A11Y-11: TELE ADs modals are dialogs", () => {
  test("the ad preview traps focus, closes on Escape and returns focus", async ({
    page,
  }) => {
    await toCreativeStep(page);
    const trigger = page.locator("#sellerFullPreview");
    await trigger.focus();
    await page.keyboard.press("Enter");

    const dialog = openDialog(page);
    await expect(dialog).toHaveAccessibleName(
      "Seller Ads preview Customer experience",
    );
    expect(await dialog.evaluate((d) => d.matches(":modal"))).toBe(true);
    await expect(dialog.locator(".modal-x")).toBeFocused();

    // Tab never reaches the page behind the dialog.
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(
        () =>
          document.activeElement === document.body ||
          !!document.activeElement?.closest("dialog[open]"),
      );
      expect(inside).toBe(true);
    }

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();

    // Opens again, and a click on the dimmed backdrop closes it.
    await trigger.click();
    await expect(openDialog(page)).toHaveCount(1);
    await page.mouse.click(8, 8);
    await expect(openDialog(page)).toHaveCount(0);
  });

  test("the contact dialog focuses its first field and keeps the page behind inert", async ({
    page,
  }) => {
    await toReviewStep(page);
    const trigger = page.locator("#sellerSubmit");
    await trigger.focus();
    await page.keyboard.press("Enter");

    const dialog = openDialog(page);
    await expect(dialog).toHaveAccessibleName("Where should we send updates?");
    await expect(dialog).toHaveAccessibleDescription(/Your campaign is ready/);
    await expect(dialog.getByLabel("Name")).toBeFocused();
    // The page behind is inert while the dialog is open: it can't take focus.
    await page.locator("#sellerPolicy").evaluate((el) => el.focus());
    await expect(page.locator("#sellerPolicy")).not.toBeFocused();

    await dialog.locator(".modal-x").click();
    await expect(openDialog(page)).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("the seller modal keeps its own card style (CQ-05)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await toReviewStep(page);
    await page.click("#sellerSubmit");
    const card = openDialog(page).locator(".flow-modal-card");
    const style = await card.evaluate((el) => {
      const cs = getComputedStyle(el);
      return {
        width: Math.round(el.getBoundingClientRect().width),
        background: cs.backgroundColor,
        radius: cs.borderTopLeftRadius,
      };
    });
    expect(style).toEqual({
      width: 660,
      background: "rgb(11, 16, 27)",
      radius: "24px",
    });
  });

  test("the custom cursor stays above an open dialog", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await toCreativeStep(page);
    await page.click("#sellerFullPreview");
    await expect(openDialog(page)).toHaveCount(1);
    const cursor = await page.evaluate(() => ({
      active: document.documentElement.classList.contains("mm-cursor-active"),
      dotOnTop: document.querySelector("#cursor")!.matches(":popover-open"),
    }));
    expect(cursor).toEqual({ active: true, dotOnTop: true });
  });
});

test.describe("A11Y-12: contact modal fields", () => {
  test("every input is labelled, and a blank name shows an error without sending", async ({
    page,
  }) => {
    let sent = 0;
    await page.route(/\/api\/integrations\/campaign-submit/, (route) => {
      sent++;
      return route.abort();
    });
    await toReviewStep(page);
    await page.click("#sellerSubmit");
    const dialog = openDialog(page);
    for (const label of ["Name", "Work email", "Company", "Phone"])
      await expect(dialog.getByLabel(label, { exact: false })).toHaveCount(1);

    const name = dialog.getByLabel("Name");
    await name.fill("   ");
    await dialog.getByLabel("Work email").fill("someone@example.com");
    await dialog.getByLabel("Work email").press("Enter");

    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toHaveAccessibleDescription("Enter your name.");
    await expect(dialog.getByText("Enter your name.")).toBeVisible();
    expect(sent).toBe(0);

    // Typing a name clears the error.
    await name.fill("Someone");
    await expect(name).not.toHaveAttribute("aria-invalid", "true");
  });
});

/** Answers one integration route with a mocked response; nothing is sent. */
const mockIntegration = (page: Page, name: string, status: number) =>
  page.route(new RegExp(`/api/integrations/${name}`), (route) =>
    route.fulfill({
      status,
      contentType: "application/json",
      body: JSON.stringify(status === 200 ? { ok: true } : { error: "" }),
    }),
  );

test.describe("A11Y-13: errors and helpers are tied to their fields", () => {
  // Empty required fields are still stopped by the browser's own validation
  // first, as before. The form's own check runs after that: it catches what
  // `required` lets through, such as a name of only spaces or a link that
  // isn't https.
  test("an invalid field is focused, marked invalid and described by its error", async ({
    page,
  }) => {
    await page.goto("/artists/submit");
    for (const [field, value] of [
      ["#fullName", "   "],
      ["#artistName", "Some Band"],
      ["#email", "someone@example.com"],
      ["#phone", "+92 300 0000000"],
      ["#city", "Lahore"],
      ["#bio", "A few lines."],
      ['input[name="instagram"]', "http://instagram.com/someone"],
    ])
      await page.fill(field, value);
    await page.locator("#artistForm button[type=submit]").click();

    const fullName = page.locator("#fullName");
    await expect(fullName).toBeFocused();
    await expect(fullName).toHaveAttribute("aria-invalid", "true");
    await expect(fullName).toHaveAccessibleDescription("Check this field.");
    const instagram = page.locator('input[name="instagram"]');
    await expect(instagram).toHaveAttribute("aria-invalid", "true");
    await expect(instagram).toHaveAccessibleDescription(/https:\/\//);
    // Helper text is the description of a valid field.
    await expect(
      page.locator('input[name="spotify"]'),
    ).toHaveAccessibleDescription(/Filled in automatically/);

    // Fixing a field clears its invalid state on the next submit.
    await fullName.fill("Someone");
    await page.locator("#artistForm button[type=submit]").click();
    await expect(fullName).not.toHaveAttribute("aria-invalid", "true");
    await expect(fullName).not.toHaveAccessibleDescription("Check this field.");
  });

  test("a missing genre is reported on the genre search", async ({ page }) => {
    await page.goto("/artists/submit");
    for (const [field, value] of [
      ["#fullName", "Someone"],
      ["#artistName", "Some Band"],
      ["#email", "someone@example.com"],
      ["#phone", "+92 300 0000000"],
      ["#city", "Lahore"],
      ["#bio", "A few lines."],
    ])
      await page.fill(field, value);
    await page.locator("#artistForm button[type=submit]").click();
    const genre = page.locator("#genre-search");
    await expect(genre).toBeFocused();
    await expect(genre).toHaveAttribute("aria-invalid", "true");
    await expect(genre).toHaveAccessibleDescription(
      /Choose at least one genre\./,
    );
  });
});

test.describe("A11Y-14: personal-data fields identify their purpose", () => {
  const tokens = (page: Page, selector: string) =>
    page.$$eval(selector, (els) =>
      els.map((e) => e.getAttribute("autocomplete")),
    );

  // The TELE ADs login is closed to visitors for now (A11Y-22), so only the
  // open forms are checked here; its fields keep their tokens in code.
  test("Submit Music and Contact", async ({ page }) => {
    await page.goto("/artists/submit");
    expect(await tokens(page, "#fullName, #email, #phone, #city")).toEqual([
      "name",
      "email",
      "tel",
      "address-level2",
    ]);

    await page.goto("/contact");
    expect(
      await tokens(
        page,
        '#contactForm input[name="name"], #contactForm input[name="email"], #contactForm input[name="company"], #contactForm input[name="phone"]',
      ),
    ).toEqual(["name", "email", "organization", "tel"]);
  });

  test("the campaign contact dialog", async ({ page }) => {
    await toReviewStep(page);
    await page.click("#sellerSubmit");
    expect(await tokens(page, "dialog[open] input")).toEqual([
      "name",
      "email",
      "organization",
      "tel",
    ]);
  });
});

test.describe("A11Y-15: focus follows step changes and confirmations", () => {
  test("Continue and Back move focus to the new step's heading", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    await page.fill("#sellerName", "Regression campaign");
    await continueButton(page).focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("heading", { name: "Set your budget" }),
    ).toBeFocused();
    await page.getByRole("button", { name: "Back" }).click();
    await expect(
      page.getByRole("heading", { name: "Campaign setup" }),
    ).toBeFocused();
  });

  test("a sent enquiry focuses its confirmation", async ({ page }) => {
    await mockIntegration(page, "contact", 200);
    await page.goto("/contact");
    await page.fill('#contactForm input[name="name"]', "Someone");
    await page.fill('#contactForm input[name="email"]', "someone@example.com");
    await page.fill("#contactForm textarea", "Hello.");
    await page.locator("#contactForm button[type=submit]").click();
    await expect(
      page.getByRole("heading", { name: "Thanks. We have your enquiry." }),
    ).toBeFocused();
  });

  test("a submitted campaign focuses its confirmation", async ({ page }) => {
    await mockIntegration(page, "campaign-submit", 200);
    await toReviewStep(page);
    await page.click("#sellerSubmit");
    const dialog = openDialog(page);
    await dialog.getByLabel("Name").fill("Someone");
    await dialog.getByLabel("Work email").fill("someone@example.com");
    await dialog.getByLabel("Work email").press("Enter");
    await expect(
      page.getByRole("heading", { name: "Your campaign is in review." }),
    ).toBeFocused();
  });
});

test.describe("A11Y-16: toasts and the contact send failure", () => {
  test("a failed send stays inline, is announced once, and keeps focus on Send", async ({
    page,
  }) => {
    await mockIntegration(page, "contact", 500);
    await page.goto("/contact");
    await page.fill('#contactForm input[name="name"]', "Someone");
    await page.fill('#contactForm input[name="email"]', "someone@example.com");
    await page.fill("#contactForm textarea", "Hello.");
    const send = page.locator("#contactForm button[type=submit]");
    await send.click();

    const alert = page.locator("#contactForm [role=alert]");
    await expect(alert).toHaveText(
      "Could not send your message. Please try again.",
    );
    await expect(send).toBeFocused();
    // The toast still shows, but its live region stays quiet: the inline
    // alert already announced the failure.
    await expect(page.locator("#flowToast")).toHaveText(
      "Could not send your message. Please try again.",
    );
    await expect(
      page.getByRole("status").filter({ hasText: "Could not send" }),
    ).toHaveCount(0);

    // The toast fades after 5 s; the inline message stays.
    await page.waitForTimeout(5600);
    await expect(alert).toBeVisible();
  });

  test("every public page has one always-mounted toast live region", async ({
    page,
  }) => {
    await page.goto("/");
    const region = page.locator('[role="status"][aria-live="polite"]');
    await expect(region).toHaveCount(1);
    await expect(region).toHaveAttribute("aria-atomic", "true");
    await expect(page.locator("#flowToast")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });
});

const ARTISTS = [
  {
    id: "a1",
    name: "Young Stunners",
    image: null,
    genres: ["desi hip hop"],
    followers: 1,
    popularity: 1,
    externalUrl: "https://open.spotify.com/artist/regression1",
  },
  {
    id: "a2",
    name: "Young Desi",
    image: null,
    genres: [],
    followers: 1,
    popularity: 1,
    externalUrl: "https://open.spotify.com/artist/regression2",
  },
];

/** Mocked Spotify search: "zz…" finds nothing; "slow…" answers late. */
async function mockSpotify(page: Page) {
  await page.route(/\/api\/integrations\/spotify-search/, async (route) => {
    const q = new URL(route.request().url()).searchParams.get("q") ?? "";
    if (q.startsWith("slow")) await new Promise((r) => setTimeout(r, 1500));
    const artists = q.startsWith("zz")
      ? []
      : q.startsWith("slow")
        ? [{ ...ARTISTS[1], id: "stale", name: "Stale Result" }]
        : ARTISTS;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ artists }),
    });
  });
  await page.route(/\/api\/integrations\/spotify-genres/, (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ genres: ["pop", "pop rock", "punk", "rock"] }),
    }),
  );
}

test.describe("A11Y-17: artist search is a keyboard combobox", () => {
  test("arrow keys pick a result; the count and the choice are announced", async ({
    page,
  }) => {
    await mockSpotify(page);
    await page.goto("/artists/submit");
    const input = page.getByRole("combobox", { name: "Artist or band name" });
    await input.pressSequentially("yo");
    const listbox = page.getByRole("listbox", { name: "Spotify artists" });
    await expect(listbox.getByRole("option")).toHaveCount(2);
    await expect(input).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".field").getByRole("status").first()).toHaveText(
      /2 matching artists on Spotify/,
    );

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await expect(input).toHaveAttribute(
      "aria-activedescendant",
      "artistName-option-1",
    );
    await expect(
      listbox.getByRole("option", { name: /Young Desi/ }),
    ).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");

    await expect(input).toHaveValue("Young Desi");
    await expect(input).toBeFocused();
    await expect(page.locator('input[name="spotify"]')).toHaveValue(
      "https://open.spotify.com/artist/regression2",
    );
    await expect(listbox).toHaveCount(0);
    // Enter picked the artist; it didn't submit the form.
    await expect(page.locator(".field.invalid")).toHaveCount(0);
  });

  test("no matches are announced, Escape closes, and a late answer never wins", async ({
    page,
  }) => {
    await mockSpotify(page);
    await page.goto("/artists/submit");
    const input = page.getByRole("combobox", { name: "Artist or band name" });
    await input.pressSequentially("zzq");
    await expect(page.locator(".field").getByRole("status").first()).toHaveText(
      /No matching artists on Spotify/,
    );

    await input.fill("");
    await input.pressSequentially("yo");
    await expect(page.getByRole("option")).toHaveCount(2);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(input).toHaveAttribute("aria-expanded", "false");

    // "slow" answers after "young" has; its stale result must not appear.
    await input.fill("");
    await input.pressSequentially("slow");
    await page.waitForTimeout(400);
    await input.fill("young");
    await expect(page.getByRole("option")).toHaveCount(2);
    await page.waitForTimeout(1800);
    await expect(
      page.getByRole("option", { name: /Stale Result/ }),
    ).toHaveCount(0);
  });
});

test.describe("A11Y-18: genre picker keeps focus and announces changes", () => {
  test("search, add with Enter, and remove without losing focus", async ({
    page,
  }) => {
    await mockSpotify(page);
    await page.goto("/artists/submit");
    const search = page.getByRole("combobox", { name: "Genre" });
    await search.pressSequentially("po");
    await expect(
      page
        .getByRole("listbox", { name: "Genre suggestions" })
        .getByRole("option"),
    ).not.toHaveCount(0);
    await page.keyboard.press("ArrowDown");
    await expect(search).toHaveAttribute(
      "aria-activedescendant",
      "genre-option-0",
    );
    await page.keyboard.press("Enter");

    const selected = page.getByRole("list", { name: "Selected genres" });
    await expect(selected.getByRole("listitem")).toHaveText(["Pop×"]);
    await expect(search).toBeFocused();
    await expect(search).toHaveValue("");
    await expect(page.locator(".field.invalid")).toHaveCount(0);
    await expect(page.getByText("Pop added. 1 genre selected.")).toBeAttached();

    // Enter with nothing active doesn't submit the form either.
    await search.pressSequentially("ro");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await page.keyboard.press("Enter");
    await expect(page.locator(".field.invalid")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(search).toHaveValue("");

    // A popular chip: focus moves to the next chip in its group.
    const rockChip = page.getByRole("button", { name: "Rock", exact: true });
    await rockChip.focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("button", { name: "Electronic", exact: true }),
    ).toBeFocused();
    await expect(selected.getByRole("listitem")).toHaveCount(2);

    // Removing a badge moves focus to the next badge, then back to the search.
    await page.getByRole("button", { name: "Remove Pop" }).focus();
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("button", { name: "Remove Rock" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(search).toBeFocused();
    await expect(
      page.getByText("Rock removed. 0 genres selected."),
    ).toBeAttached();
  });

  test("tabbing away closes the dropdown, even onto a selected badge", async ({
    page,
  }) => {
    await mockSpotify(page);
    await page.goto("/artists/submit");
    const search = page.getByRole("combobox", { name: "Genre" });
    await search.pressSequentially("ro");
    await expect(page.getByRole("listbox")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(search).not.toBeFocused();

    // With a genre selected, Tab lands on its badge inside the same field:
    // the dropdown must not stay open over it.
    await search.fill("");
    await page.getByRole("button", { name: "Pop", exact: true }).click();
    await search.focus();
    await search.pressSequentially("ro");
    await expect(page.getByRole("listbox")).toHaveCount(1);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("button", { name: "Remove Pop" }),
    ).toBeFocused();
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });
});

test.describe("A11Y-19: date picker", () => {
  test("a keyboard user can hear, move to and pick a full date", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    const trigger = page.locator("#sellerStart");
    const before = (await trigger.innerText()).trim();
    await expect(trigger).toHaveAccessibleName(`Start date ${before}`);
    await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");

    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Choose start date" });
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const day = page.locator(":focus");
    await expect(day).toHaveAttribute("aria-pressed", "true");
    // e.g. "Saturday, 12 September 2026", never a bare day number.
    await expect(day).toHaveAccessibleName(/^\w+day, \d{1,2} \w+ \d{4}$/);

    await page.keyboard.press("ArrowRight");
    const next = await page.locator(":focus").getAttribute("aria-label");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("PageUp");
    await expect(page.locator(":focus")).toHaveAttribute("aria-label", next!);
    await page.keyboard.press("Enter");

    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await expect(trigger).not.toHaveAccessibleName(`Start date ${before}`);

    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("Tab stays in the calendar, and days before the start can't be picked", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    const end = page.locator("#sellerEnd");
    const before = (await end.innerText()).trim();
    await end.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Choose end date" });
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("Tab");
      expect(
        await dialog.evaluate((d) => d.contains(document.activeElement)),
      ).toBe(true);
    }
    // Back to the grid's day, then a month earlier: before the start date.
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("PageUp");
    await expect(page.locator(":focus")).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(end).toHaveText(before);
  });
});

test.describe("A11Y-20: campaign choice chips expose their selection", () => {
  test("single-choice chips are radio groups moved with the arrow keys", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    const objectives = page.getByRole("radiogroup", {
      name: "What do you want to achieve?",
    });
    const awareness = objectives.getByRole("radio", { name: "Awareness" });
    await expect(objectives.getByRole("radio")).toHaveCount(5);
    await expect(awareness).toHaveAttribute("aria-checked", "true");
    // One Tab stop per group: the checked chip.
    await expect(objectives.locator('[tabindex="0"]')).toHaveCount(1);

    await awareness.focus();
    await page.keyboard.press("ArrowRight");
    const visits = objectives.getByRole("radio", { name: "Website visits" });
    await expect(visits).toBeFocused();
    await expect(visits).toHaveAttribute("aria-checked", "true");
    await expect(awareness).toHaveAttribute("aria-checked", "false");
    await page.keyboard.press("End");
    await expect(
      objectives.getByRole("radio", { name: "Promote an offer" }),
    ).toHaveAttribute("aria-checked", "true");

    await page.fill("#sellerName", "Regression campaign");
    await continueButton(page).click();
    await expect(
      page.getByRole("radiogroup", { name: "Budget type" }).getByRole("radio"),
    ).toHaveText(["Total budget", "Daily budget"]);
    await continueButton(page).click();
    await expect(
      page
        .getByRole("radiogroup", { name: "Location" })
        .getByRole("radio", { name: "Pakistan" }),
    ).toHaveAttribute("aria-checked", "true");
    await expect(
      page.getByRole("radiogroup", { name: "Gender" }).getByRole("radio"),
    ).toHaveCount(3);
  });

  test("multi-choice chips are labelled checkbox groups", async ({ page }) => {
    await toCreativeStep(page);
    const languages = page.getByRole("group", { name: "Ad language" });
    const urdu = languages.getByRole("checkbox", { name: "Urdu" });
    const before = await urdu.getAttribute("aria-checked");
    await urdu.focus();
    await page.keyboard.press("Space");
    await expect(urdu).toHaveAttribute(
      "aria-checked",
      before === "true" ? "false" : "true",
    );
    await page.getByRole("button", { name: "Back" }).click();
    await page.getByText("Advanced targeting").click();
    const prepaid = page
      .getByRole("group", { name: "Advanced targeting" })
      .getByRole("checkbox", { name: "Prepaid" });
    await expect(prepaid).toHaveAttribute("aria-checked", "false");
    await prepaid.click();
    await expect(prepaid).toHaveAttribute("aria-checked", "true");
  });
});

test.describe("A11Y-21: schedule select and budget and age sliders", () => {
  test("the schedule select and the budget slider are named; the slider speaks PKR", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    await page.getByText("Advanced campaign settings").click();
    await expect(page.getByRole("combobox", { name: "Schedule" })).toHaveValue(
      "All day",
    );

    await page.fill("#sellerName", "Regression campaign");
    await continueButton(page).click();
    const slider = page.getByRole("slider", { name: "Budget" });
    await expect(slider).toHaveAttribute("aria-valuetext", "PKR 250,000");
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await expect(slider).toHaveAttribute("aria-valuetext", "PKR 300,000");
    await expect(page.locator("#sellerBudgetText")).toHaveText("PKR 300,000");

    await page
      .getByRole("radiogroup", { name: "Budget type" })
      .getByRole("radio", { name: "Daily budget" })
      .click();
    await expect(
      page.getByRole("slider", { name: "Daily budget" }),
    ).toHaveAttribute("aria-valuetext", /^PKR [\d,]+ per day$/);
  });

  test("keyboard focus is visible on the budget slider and on each age thumb", async ({
    page,
  }) => {
    await page.goto("/tele-ads/create");
    await page.fill("#sellerName", "Regression campaign");
    await continueButton(page).click();
    await page.keyboard.press("Shift");
    await page.locator("#sellerBudgetRange").focus();
    await expect
      .poll(() =>
        page.locator("#sellerBudgetRange").evaluate((el) => {
          const cs = getComputedStyle(el);
          return `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`;
        }),
      )
      .toBe("solid 2px rgb(255, 255, 255)");

    await continueButton(page).click();
    const range = page.locator('[class*="seller-range-dual"]');
    const minAge = page.getByRole("slider", { name: "Minimum age" });
    await expect(
      page.getByRole("slider", { name: "Maximum age" }),
    ).toHaveAttribute("aria-valuetext", "65 or older");
    const unfocused = await range.screenshot();
    await minAge.focus();
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowLeft");
    const focused = await range.screenshot();
    // The ring is drawn on the thumb itself, not around the whole slider.
    expect(focused.equals(unfocused)).toBe(false);
    expect(
      await minAge.evaluate((el) => getComputedStyle(el).outlineStyle),
    ).toBe("none");
  });
});
