import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("gift journey works with keyboard and motion controls", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Hi, love.",
  );
  await page.getByRole("link", { name: "Open your flowers" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/flower.html$/);
  const pause = page.locator("#pause");
  await pause.click();
  await expect(pause).toHaveAttribute("aria-pressed", "true");
  await expect(pause).toHaveText("Resume flowers");
  await pause.click();
  await expect(pause).toHaveText("Pause flowers");
  await pause.click();
  expect(
    await page
      .locator(".flower--1")
      .evaluate((el) => getComputedStyle(el).animationPlayState),
  ).toBe("paused");
  await page.getByRole("button", { name: "Replay bloom" }).click();
  await expect(pause).toHaveAttribute("aria-pressed", "false");
  expect(
    await page
      .locator(".flower--1")
      .evaluate((el) => getComputedStyle(el).animationPlayState),
  ).toBe("running");
  await page.getByRole("link", { name: "Back to your note" }).click();
  await expect(page).toHaveURL(/index.html$/);
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1440]) {
  test(`accessible layouts at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/flower.html"]) {
      await page.goto(path);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    }
  });
}

test("reduced motion responds to preference changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/flower.html");
  await expect(
    page.getByRole("heading", { name: "For you. Always." }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Pause flowers" }),
  ).toBeHidden();
  expect(
    await page
      .locator(".flower--1")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(
    page.getByRole("button", { name: "Pause flowers" }),
  ).toBeVisible();
});

test("gift stays visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4173/flower.html");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("img", { name: /glowing bouquet/ }),
  ).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
  await context.close();
});
