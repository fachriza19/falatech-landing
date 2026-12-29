import { test, expect, type Page } from "@playwright/test";
import { routes } from "../src/lib/products";
import { locales } from "../src/lib/site";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import nextConfig from "../next.config";
// File-backed browser tests for environments without TCP listeners.
async function localBuild(page: Page) {
  const rules = await nextConfig.headers!();
  const headers = Object.fromEntries(
    rules[0].headers.map((h) => [h.key, h.value]),
  );
  await page.route("**/*", async (r) => {
    const u = decodeURIComponent(new URL(r.request().url()).pathname);
    if (u === "/api/contact") return r.fulfill({ json: { mode: "off" } });

    const rsc = r.request().headers().rsc;
    const segment = r.request().headers()["next-router-segment-prefetch"];
    if (segment && /^\/(en|id)/.test(u)) {
      const path =
        ".next/server/app" + u + ".segments" + segment + ".segment.rsc";
      const h = {
        ...headers,
        "x-nextjs-stale-time": "300",
        "x-nextjs-prerender": "1",
        "x-nextjs-postponed": "2",
        "content-type": "text/x-component",
      };
      return existsSync(path) && !segment.includes("..")
        ? r.fulfill({ path, headers: h })
        : r.fulfill({ status: 204, headers: h });
    }
    const file = u.startsWith("/_next/")
      ? ".next/" + u.slice(7)
      : /^\/(en|id)/.test(u)
        ? ".next/server/app" + u + (rsc ? ".rsc" : ".html")
        : "public" + u;
    if (!existsSync(file) || !resolve(file).startsWith(process.cwd() + "/"))
      return r.fulfill({ status: 404 });
    return r.fulfill({
      path: file,
      headers,
      ...(rsc ? { contentType: "text/x-component" } : {}),
    });
  });
}
test.beforeEach(async ({ page }) => {
  if (process.env.PW_STATIC === "1") await localBuild(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
});
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true }).first();
test("navigation, keyboard, language, themes and product demonstrations", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await p.goto(process.env.PW_STATIC === "1" ? "/en" : "/");
  await expect(p.locator("h1")).toContainText("Intelligent software");
  await button(p, "Products").focus();
  await p.keyboard.press("Enter");
  await expect(p.getByRole("menu")).toBeVisible();
  await p.keyboard.press("Escape");
  await expect(button(p, "Products")).toBeFocused();
  await button(p, "Theme").click();
  await p.getByRole("menuitem", { name: "Dark" }).click();
  await p.reload();
  await expect(p.locator("html")).toHaveClass(/dark/);
  const localeDocument = p.waitForResponse(
    (r) =>
      r.request().isNavigationRequest() && new URL(r.url()).pathname === "/id",
    { timeout: 6000 },
  );
  await p.locator('header a[aria-label$="Bahasa Indonesia"]').click();
  expect((await localeDocument).ok()).toBeTruthy();
  await expect(p.locator("html")).toHaveClass(/dark/);
  await expect(p.locator("h1")).toContainText("Perangkat lunak");
  await p.locator("header a[aria-label$=English]").click();
  await expect(p.locator("h1")).toContainText("Intelligent software");
  await p.getByLabel("Search", { exact: true }).fill("0087");
  await expect(p.locator("tbody tr")).toHaveCount(1);
  await p.locator(".tabs button").nth(1).click();
  await expect(p.locator(".metrics")).toContainText("Rp 48.750.000");
  await p.locator(".tabs button").nth(2).click();
  await p.getByLabel("Model", { exact: true }).selectOption("Gemini");
  await expect(p.locator(".research ol")).toContainText("Gemini");
  await button(p, "Start demo").click();
  await button(p, "Pause").click();
  await button(p, "Resume").click();
  await expect(button(p, "Expand report")).toBeVisible({ timeout: 12000 });
  await button(p, "Expand report").click();
  await expect(p.getByText("Sample note A", { exact: false })).toBeVisible();
  const dl = p.waitForEvent("download");
  await p.getByText("Export sample Markdown").click();
  expect((await dl).suggestedFilename()).toBe("fala-ai.md");
  await button(p, "Reset").click();
  await button(p, "Simulate scan").click();
  await expect(p.getByText("Animal identified")).toBeVisible();
  await expect(p.locator(".tagArea")).toContainText("Rp 4.500.000");
  for (let i = 0; i < 9; i++) {
    await p.locator(".receipt button").click();
    if (i === 6)
      await expect(p.locator(".receipt")).toContainText("Rp 950.000");
  }
  await expect(p.locator(".receipt")).toContainText("Ready for delivery");
  await button(p, "Calculate the gross margin of animal IQ-0087.").click();
  await expect(p.locator(".answer")).toContainText("16.36%");
  await button(p, "Commerce intelligence").click();
  await expect(p.locator(".answer")).toContainText("Rp 8.250.000");
  await button(p, "Products").click();
  await p.getByRole("menuitem", { name: /IstanaQurban/ }).click();
  await expect(p.locator("h1")).toContainText("Every animal");
  await button(p, "IQ-2026-0087").click();
  await expect(p.getByRole("dialog")).toContainText("Rp 23.000.000");
  await p.keyboard.press("Escape");
  await p.getByText("Register your interest").first().click();
  await expect(p.locator("[name=product]")).toHaveValue("istanaqurban");
  await expect(p.locator("[name=inquiry]")).toHaveValue("early");
  await p.locator("form button").click();
  await expect(p.locator("form").getByRole("alert")).toHaveCount(4);
  await p.locator("[name=name]").fill("Ari Test");
  await p.locator("[name=email]").fill("demo@example.org");
  await p.locator("[name=message]").fill("I would like early access.");
  await p.locator("[name=consent]").check();
  await p.locator("form button").click();
  await expect(p.locator("form [role=status]")).toContainText("unavailable");
  await p.setViewportSize({ width: 390, height: 844 });
  await button(p, "Menu").click();
  await p.getByRole("dialog").getByText("About").click();
  await expect(p.locator("h1")).toContainText("Built in Indonesia");
  expect(errors).toEqual([]);
});
test("two locales, internal links, layout matrix, console and images", async ({
  page: p,
}) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  const pages = locales.flatMap((l) =>
    routes(l).map((r) => "/" + l + (r ? "/" + r : "")),
  );
  for (const path of pages) {
    await p.goto(path);
    await p.waitForLoadState("load");
    await expect(p.locator("h1")).toHaveCount(1);
    expect(await p.locator("html").getAttribute("lang")).toEqual(
      path.slice(1, 3),
    );
    expect(await p.locator("body").innerText()).not.toMatch(
      /Fala Finance|undefined|MISSING_MESSAGE/,
    );
    const links = await p
      .locator("a")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") || ""));
    for (const link of links)
      expect(
        link && (!link.startsWith("/") || pages.includes(link.split("?")[0])),
        link,
      ).toBeTruthy();
    expect(
      await p.evaluate(() =>
        [...document.images].every((i) => i.naturalWidth > 0),
      ),
    ).toBeTruthy();
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await p.setViewportSize({ width, height: width < 600 ? 844 : 1024 });
      expect
        .soft(
          await p.evaluate(() => document.documentElement.scrollWidth),
          path + " " + width,
        )
        .toBe(width);
      if (width === 390 || width === 1440) {
        const mode = width === 390 ? "dark" : "light";
        await p.emulateMedia({ colorScheme: mode });
        await expect(p.locator("html")).toHaveClass(new RegExp(mode));
        const violations = await p.evaluate(async () => {
          const { axe } = window as unknown as {
            axe: typeof import("axe-core");
          };
          const audit = await axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          });
          return audit.violations.map((v) => [
            v.id,
            v.nodes[0].html.slice(0, 145),
            v.nodes[0].failureSummary,
          ]);
        });
        expect.soft(violations, path + " " + mode).toEqual([]);
      }
      if (path.length === 3 && [390, 768, 1440, 1920].includes(width)) {
        for (const colorScheme of ["dark", "light"] as const) {
          await p.emulateMedia({ colorScheme });
          await expect(p.locator("html")).toHaveClass(new RegExp(colorScheme));
          await p.screenshot({
            path:
              "test-results/screens/" +
              path.slice(1) +
              "-" +
              width +
              "-" +
              colorScheme +
              ".png",
          });
        }
      }
    }
  }
  expect(errors).toEqual([]);
});

test("touch controls and compact product dashboards", async ({ page: p }) => {
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") errors.push(e.text());
  });
  await p.setViewportSize({ width: 320, height: 750 });
  await p.goto("/id");
  const panel = p.locator(".board");
  const section = p.locator("aside select");
  const fits = async () =>
    expect(
      await panel.evaluate((n) => n.scrollWidth - n.clientWidth),
    ).toBeLessThanOrEqual(1);
  await section.selectOption("6");
  await panel.locator(".sample button").click();
  await expect(panel).toContainText("Ternak ditemukan");
  await fits();
  await section.selectOption("7");
  await panel.locator(".chat button").nth(5).click();
  await expect(panel).toContainText("16,36%");
  await fits();
  await p.locator(".tabs button").nth(1).click();
  await fits();
  await section.selectOption("5");
  await button(p, "INV-234").click();
  await expect(p.getByRole("dialog")).toContainText("Rp 950.000");
  await p.keyboard.press("Escape");
  await section.selectOption("9");
  await panel.locator(".chat button").nth(5).click();
  await expect(panel).toContainText("Halo Nadia");
  await fits();
  await p.locator(".tabs button").nth(2).click();
  await panel.locator(".choices select").last().selectOption({ index: 1 });
  await button(p, "Mulai demo").click();
  await button(p, "Perluas laporan").click();
  await expect(panel).toContainText("Catatan contoh B");
  await fits();
  await p.locator(".pipeline button").last().click();
  await expect(p.locator(".pipeline")).toContainText("Susun temuan");
  expect(errors).toEqual([]);
});
