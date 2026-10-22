import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";

// With no URL, exercise the real build below the GitHub project prefix using
// a plain file server: no Vite transforms or SPA fallbacks can hide mistakes.
let server;
let siteUrl = process.argv[2];
if (!siteUrl) {
  const root = resolve("dist");
  const types = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "text/javascript",
    ".png": "image/png",
  };
  server = createServer(async (request, response) => {
    const pathname = new URL(request.url, "http://localhost").pathname;
    if (!pathname.startsWith("/open-me/")) {
      response.writeHead(404).end();
      return;
    }
    const relative = decodeURIComponent(pathname.slice("/open-me/".length));
    const file = resolve(
      root,
      relative + (pathname.endsWith("/") ? "index.html" : ""),
    );
    if (!file.startsWith(root + sep)) {
      response.writeHead(403).end();
      return;
    }
    try {
      const body = await readFile(file);
      response
        .writeHead(200, {
          "Content-Type": types[extname(file)] ?? "application/octet-stream",
          "Cache-Control": "no-store",
        })
        .end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  siteUrl = `http://127.0.0.1:${server.address().port}/open-me/`;
}

const base = new URL(siteUrl);
assert(base.pathname.endsWith("/"), "Site URL must end with a slash");
const flowersUrl = new URL("flowers/", base).href;
const browser = await chromium.launch();
try {
  const errors = [];
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    const url = response.url();
    if (response.status() >= 400) errors.push(`${response.status()}: ${url}`);
    if (new URL(url).pathname.endsWith(".scss"))
      errors.push(`Uncompiled Sass served: ${url}`);
    if (
      response.request().resourceType() === "stylesheet" &&
      !response.headers()["content-type"]?.includes("text/css")
    ) {
      errors.push(`Invalid stylesheet type: ${url}`);
    }
  });
  await page.goto(base.href);
  await page.getByRole("link", { name: "Open your flowers" }).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(flowersUrl);
  const stem = page.locator(".flower--1 .flower__line");
  // An accessible garden container alone does not prove its artwork rendered.
  await expect(page.locator(".flower--1")).toHaveCSS("position", "absolute");
  const fullHeight = await stem.evaluate((el) =>
    parseFloat(getComputedStyle(el).height),
  );
  assert(
    fullHeight > 100,
    "Compiled flower styles must produce a visible stem",
  );
  assert.deepEqual(
    errors,
    [],
    "All deployed assets must load as compiled browser assets",
  );

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.locator("#pause").click();
  await expect(page.locator(".flower--1")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.locator("#pause").click();
  await expect(page.locator(".flower--1")).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await expect
    .poll(() => stem.evaluate((el) => el.getAnimations().length), {
      timeout: 10000,
    })
    .toBe(0);
  const replay = page.getByRole("button", { name: "Replay bloom" });
  await replay.focus();
  await page.keyboard.press("Enter");
  await expect(replay).toBeFocused();
  assert(
    (await stem.evaluate((el) => parseFloat(getComputedStyle(el).height))) <
      fullHeight * 0.25,
    "Replay must restart the completed bloom",
  );

  await page.reload();
  await expect(page).toHaveURL(flowersUrl);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".flower--1")).toHaveCSS("animation-name", "none");
  await expect(page.locator("#pause")).toBeHidden();
  await mkdir("test-results", { recursive: true });
  await page.screenshot({
    path: "test-results/pages-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  assert(
    (await stem.evaluate((el) => parseFloat(getComputedStyle(el).height))) >
      100,
  );
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  await page.screenshot({
    path: "test-results/pages-mobile.png",
    fullPage: true,
  });
  await page.getByRole("link", { name: "Back to your note" }).click();
  await expect(page).toHaveURL(base.href);
  await page.goto(new URL("flower.html?from=legacy#main", base).href);
  await expect(page).toHaveURL(`${flowersUrl}?from=legacy#main`);
  assert.deepEqual(
    errors,
    [],
    "The full journey must have no asset or script failures",
  );

  const context = await browser.newContext({
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  try {
    const noScriptPage = await context.newPage();
    await noScriptPage.goto(flowersUrl);
    await expect(noScriptPage.locator(".flower--1")).toHaveCSS(
      "position",
      "absolute",
    );
    assert(
      (await noScriptPage
        .locator(".flower--1 .flower__line")
        .evaluate((el) => parseFloat(getComputedStyle(el).height))) > 100,
    );
    await expect(noScriptPage.getByRole("button")).toHaveCount(0);
  } finally {
    await context.close();
  }
  console.log(`Pages smoke check passed: ${base.href}`);
} finally {
  await browser.close();
  if (server) await new Promise((done) => server.close(done));
}
