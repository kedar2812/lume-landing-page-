import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** The written pages: found, readable, reachable, and leading to the demo. */

const quiet = (page: Page) =>
  page.addInitScript(() =>
    localStorage.setItem("lume-consent", JSON.stringify({ c: "denied", at: Date.now() })),
  );
const KINDS = [
  "/for",
  "/for/clinics",
  "/compare/wati-alternative",
  "/guides/whatsapp-follow-up-messages",
  "/guides/google-sheets-lead-tracker",
  "/whatsapp-crm",
  "/lume-ai",
  "/uae",
  "/tools/missed-lead-calculator",
  "/tools/whatsapp-link-generator",
];
async function walk(page: Page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(30);
  }
}

test("every page in the map answers, with one heading, its own canonical and a picture to share", async ({
  request,
}) => {
  const map = await (await request.get("/sitemap.xml")).text();
  const urls = [...map.matchAll(/<loc>https:\/\/lumecrm\.in([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  expect(urls.length).toBeGreaterThan(30);
  const seen = new Set<string>();
  const wanted = new Set<string>();
  for (const u of urls) {
    const r = await request.get(u);
    expect(r.status(), u).toBe(200);
    const html = await r.text();
    expect((html.match(/<h1[\s>]/g) ?? []).length, `${u}: h1`).toBe(1);
    expect(html, `${u}: canonical`).toContain(
      `rel="canonical" href="https://lumecrm.in${u === "/" ? "" : u}"`,
    );
    seen.add(u);
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) if (!/\.|_next/.test(m[1]!)) wanted.add(m[1]!);
    const og = /property="og:image" content="https:\/\/lumecrm\.in([^"]+)"/.exec(html)?.[1];
    if (og) expect((await request.get(og)).headers()["content-type"], `${u}: ${og}`).toBe("image/png");
    else expect(["/privacy", "/terms"], u).toContain(u);
  }
  for (const l of wanted) if (!seen.has(l)) expect((await request.get(l)).status(), `link to ${l}`).toBe(200);
});

for (const theme of ["light", "dark"] as const)
  for (const path of KINDS)
    test(`${path}, ${theme}: nothing axe can find, nothing sideways on a small phone`, async ({ page }) => {
      await quiet(page);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto(path);
      await walk(page);
      const r = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        r.violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .map((n) => n.target.join(" "))
              .slice(0, 3)
              .join(" | ")}`,
        ),
      ).toEqual([]);
      for (const w of [320, 390, 768]) {
        await page.setViewportSize({ width: w, height: 760 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          ),
          `${path} at ${w}`,
        ).toBeLessThanOrEqual(1);
      }
    });

test("a use case tells its conversation with the scroll, and all of it to a still page", async ({ page }) => {
  await quiet(page);
  await page.goto("/for/clinics");
  const story = page.locator("[data-story]");
  const top = await story.evaluate((e) => e.getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => window.scrollTo(0, y), top + 40);
  await page.waitForTimeout(500);
  const on = () => story.locator('li[data-on="true"][data-from]:visible').count();
  const early = await on();
  await page.evaluate((y) => window.scrollTo(0, y), top + 1900);
  await page.waitForTimeout(700);
  expect(await on()).toBeGreaterThan(early);
  await expect(story.getByText("Ready for you")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(await on()).toBe(7);
});

test("the pop-up waits, asks one question, and the answer starts the form", async ({ page }) => {
  // In real time: a frozen clock would also freeze the animation that brings the form in.
  test.setTimeout(100_000);
  await quiet(page);
  await page.goto("/guides/how-to-manage-whatsapp-leads");
  const card = page.getByRole("complementary", { name: "A quick question" });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.4));
  await page.waitForTimeout(20_000);
  await expect(card).toBeHidden();
  await expect(card).toBeVisible({ timeout: 40_000 });
  await card.getByRole("button", { name: "Follow-ups get forgotten" }).click();
  await expect(card).toBeHidden();
  const form = page.locator("#demo-card");
  await expect(form.getByText("Step 2 of 5")).toBeVisible();
  await expect(form).toBeInViewport();
  await page.waitForTimeout(1500);
  // Really there to be used, not faint behind an animation that never ran.
  expect(await form.evaluate((e) => getComputedStyle(e.parentElement!).opacity)).toBe("1");
  await form.getByRole("button", { name: "Back" }).click();
  await expect(form.getByRole("checkbox", { name: "Follow-ups get forgotten" })).toBeChecked();
});

test("closed once, the pop-up stays away", async ({ page }) => {
  await quiet(page);
  await page.addInitScript(() => {
    const real = Date.now.bind(Date);
    Date.now = () => real() + (Number(sessionStorage.getItem("ahead")) || 0);
  });
  const card = page.getByRole("complementary", { name: "A quick question" });
  /** A minute passes. Said again and again by the callers: one said before the card's code is running is part of
   * when it started, not time spent reading. */
  const minute = () =>
    page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight * 0.4);
      sessionStorage.setItem("ahead", String((Number(sessionStorage.getItem("ahead")) || 0) + 60_000));
    });
  await page.goto("/guides/how-to-manage-whatsapp-leads");
  await expect(async () => {
    await minute();
    await expect(card).toBeVisible({ timeout: 2_500 });
  }).toPass({ timeout: 30_000 });
  await card.getByRole("button", { name: "Close" }).click();
  await expect(card).toBeHidden();
  await page.goto("/guides/whatsapp-coexistence");
  for (let i = 0; i < 4; i++) {
    await minute();
    await page.waitForTimeout(2_500);
    await expect(card).toBeHidden();
  }
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });
  test("the menu opens, closes with Escape, and goes places", async ({ page }) => {
    await quiet(page);
    await page.goto("/compare/privyr-alternative");
    const menu = page.getByRole("button", { name: "Open the menu" });
    await menu.click();
    const links = page.getByRole("navigation", { name: "LUME", exact: true });
    await expect(links.getByRole("link", { name: "Guides" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(links).toBeHidden();
    await expect(menu).toBeFocused();
    await menu.click();
    await links.getByRole("link", { name: "Use cases" }).click();
    await expect(page).toHaveURL(/\/for$/);
    await expect(links).toBeHidden();
  });
  test("the two ways to get in touch sit under the thumb, and step aside for the form", async ({ page }) => {
    await quiet(page);
    await page.goto("/for/real-estate");
    const demo = page.locator('[data-track="Phone bar: Book a demo"]');
    await expect(demo).not.toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 1400));
    await expect(demo).toBeInViewport();
    const wa = await page.locator('[data-track="Phone bar: WhatsApp"]').getAttribute("href");
    expect(decodeURIComponent(wa!)).toContain("LUME for real estate");
    await page.waitForTimeout(500);
    await demo.click();
    await expect(page.locator("#demo-card")).toBeInViewport();
    await expect(demo).not.toBeInViewport();
  });
});

test("a message copies in one press", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "only Chromium lets a test read the clipboard");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await quiet(page);
  await page.goto("/guides/whatsapp-follow-up-messages");
  await page.getByRole("button", { name: "Copy: Two weeks of silence" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Shall I close this for now?");
});
