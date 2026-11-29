import { test, expect } from "@playwright/test";
test("home search and FAQ", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Make room for the signal." }),
  ).toBeVisible();
  await page.getByText("Is this a real agency?").click();
  await expect(
    page.getByText(
      "No. All brands, work and service descriptions are fictional educational content.",
    ),
  ).toBeVisible();
  await page.screenshot({
    path: "/downloads/p302-desktop.png",
    fullPage: true,
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "/downloads/p302-desktop-top.png" });
  for (let i = 0; i < 7; i++) {
    await page.evaluate((y) => scrollTo(0, y), i * 750);
    await page.screenshot({
      path: "/downloads/p302-home-section-" + i + ".png",
    });
  }
});
test("work filtering detail and missing route", async ({ page }) => {
  await page.goto("/#/work");
  await expect(
    page.getByText("Catalog: SQL connected", { exact: false }),
  ).toBeVisible();
  await page.getByPlaceholder("Try Form").fill("Form");
  await expect(page.locator(".campaign-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Editorial", exact: true }).click();
  await expect(
    page.getByText("No study matches.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.locator(".campaign-card")).toHaveCount(6);
  await page.screenshot({ path: "/downloads/p302-work.png", fullPage: true });
  await page.locator(".campaign-card").first().click();
  await expect(
    page.getByRole("heading", { name: "Form & Field", exact: true }),
  ).toBeVisible();
  await page.screenshot({ path: "/downloads/p302-detail.png", fullPage: true });
  await page.goto("/#/work/missing");
  await expect(
    page.getByRole("heading", { name: "This idea isn't here." }),
  ).toBeVisible();
});
test("comparison persistence cap removal clear", async ({ page }) => {
  await page.goto("/#/services");
  await expect(page.getByText("Catalog: SQL connected")).toBeVisible();
  for (let i = 0; i < 3; i++)
    await page
      .getByRole("button", { name: "Compare service", exact: true })
      .first()
      .click();
  await expect(
    page.getByRole("button", { name: "Compare service", exact: true }),
  ).toBeDisabled();
  await expect(page.locator(".comparison .panel")).toHaveCount(3);
  await page.reload();
  await expect(page.locator(".comparison .panel")).toHaveCount(3);
  await page.screenshot({
    path: "/downloads/p302-compare.png",
    fullPage: true,
  });
  await page
    .getByRole("button", { name: "Remove Strategy studies", exact: true })
    .click();
  await expect(page.locator(".comparison .panel")).toHaveCount(2);
  await page.getByRole("button", { name: "Clear comparison" }).click();
  await expect(page.locator(".comparison .panel")).toHaveCount(0);
});
test("mix arithmetic reload clear and actual SQL save", async ({ page }) => {
  await page.goto("/#/mix?campaign=2");
  await expect(page.getByText("Catalog: SQL connected")).toBeVisible();
  await page.getByRole("button", { name: "Load example mix" }).click();
  await expect(
    page.getByText("Balanced total. Not a performance prediction."),
  ).toBeVisible();
  await page.getByLabel("Short-form video points", { exact: true }).fill("100");
  await expect(page.getByText("75 sample points over capacity")).toBeVisible();
  await page.screenshot({
    path: "/downloads/p302-mix-over.png",
    fullPage: true,
  });
  await page.reload();
  await expect(page.getByText("75 sample points over capacity")).toBeVisible();
  await page.getByRole("button", { name: "Load example mix" }).click();
  await page.getByPlaceholder("Signal study").fill("Test mix");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Save fictional mix" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Fictional SQL snapshot saved.",
    { timeout: 20000 },
  );
  await page.screenshot({
    path: "/downloads/p302-sql-saved.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Clear local mix" }).click();
  await expect(page.getByText("100 sample points unallocated")).toBeVisible();
  await expect(page.getByRole("status")).toContainText(
    "SQL records are not deleted",
  );
  await page.screenshot({
    path: "/downloads/p302-mix-empty.png",
    fullPage: true,
  });
});
test("API validates and protects writes", async ({ request }) => {
  const r = await request.get("/api/catalog");
  const d = await r.json();
  expect(d.source).toBe("database");
  expect(d.campaigns.length).toBe(6);
  expect((await request.post("/api/snapshots", { data: {} })).status()).toBe(
    403,
  );
  expect(
    (
      await request.post("/api/snapshots", {
        headers: { Origin: "http://127.0.0.1:3031" },
        data: { alias: "bad" },
      })
    ).status(),
  ).toBe(400);
  expect((await request.get("/api/snapshots")).status()).toBe(404);
});
test("mobile routes menu and no overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menu +" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Work", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "A point of view worth exploring." }),
  ).toBeVisible();
  for (const route of [
    "/",
    "/work",
    "/services",
    "/services/1",
    "/mix",
    "/journal",
    "/journal/a-clearer-signal",
    "/about",
    "/privacy",
  ]) {
    await page.goto("/#" + route);
    await page.waitForTimeout(150);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path:
        "/downloads/p302-mobile-" +
        (route === "/" ? "home" : route.slice(1).replaceAll("/", "-")) +
        ".png",
      fullPage: true,
    });
  }
  await page.goto("/");
  for (let i = 0; i < 18; i++) {
    await page.evaluate((y) => scrollTo(0, y), i * 780);
    await page.screenshot({
      path: "/downloads/p302-mobile-section-" + i + ".png",
    });
  }
});
