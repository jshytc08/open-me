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
  await expect(page).toHaveURL(/\/flowers\/$/);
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
  await expect(page).toHaveURL("http://127.0.0.1:4173/");
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1440]) {
  test(`accessible layouts at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/flowers/"]) {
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
  await page.goto("/flowers/");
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
  await page.goto("http://127.0.0.1:4173/flowers/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("img", { name: /glowing bouquet/ }),
  ).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
  await context.close();
});

for (const paused of [false, true]) {
  test(`replay restarts a completed bloom${paused ? " while paused" : ""}`, async ({
    page,
  }) => {
    await page.goto("/flowers/");
    const stem = page.locator(".flower--1 .flower__line");
    const replay = page.getByRole("button", { name: "Replay bloom" });

    // Finish one-shot effects as the browser would after the initial bloom.
    // They stop affecting the artwork and disappear from getAnimations().
    const completeBloom = () =>
      page.locator(".garden").evaluate(async (garden) => {
        for (const animation of garden.getAnimations({ subtree: true })) {
          if (animation.effect.getComputedTiming().iterations !== Infinity) {
            animation.finish();
          }
        }
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      });
    for (let attempt = 0; attempt < 2; attempt++) {
      await completeBloom();
      const fullHeight = await stem.evaluate((el) =>
        parseFloat(getComputedStyle(el).height),
      );
      if (paused)
        await page.getByRole("button", { name: "Pause flowers" }).click();
      await replay.focus();
      await page.keyboard.press("Enter");
      await expect(replay).toBeFocused();
      await expect(page.locator("#pause")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      const restarted = await stem.evaluate((el) => ({
        height: parseFloat(getComputedStyle(el).height),
        growing: el
          .getAnimations()
          .some((animation) => animation.animationName === "grow-flower-tree"),
      }));
      expect(restarted.growing).toBe(true);
      expect(restarted.height).toBeLessThan(fullHeight * 0.25);
    }
  });
}

test("legacy URLs normalize to clean directory paths", async ({ page }) => {
  for (const [oldPath, newPath] of [
    ["/index.html", "/"],
    ["/flower.html", "/flowers/"],
    ["/flowers/index.html", "/flowers/"],
    ["/flower.html?from=note#main", "/flowers/?from=note#main"],
    ["/index.html?from=gift#main", "/?from=gift#main"],
  ]) {
    await page.goto(oldPath);
    await expect(page).toHaveURL(`http://127.0.0.1:4173${newPath}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.reload();
    await expect(page).toHaveURL(`http://127.0.0.1:4173${newPath}`);
  }
});

test("legacy flower link works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:4173/flower.html");
    await expect(page).toHaveURL("http://127.0.0.1:4173/flowers/");
    await expect(
      page.getByRole("heading", { name: "For you. Always." }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});
