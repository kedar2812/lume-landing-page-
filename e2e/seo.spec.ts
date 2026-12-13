import { expect, test } from "@playwright/test";

/** SEO foundation (2026-12-12): one address per page, a sharing picture, and LUME in plain text for AI. */
test("the homepage names its one address and its sharing picture", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://lumecrm.in");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toMatch(/opengraph-image/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Lead management software with WhatsApp built in",
  );
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join();
  expect(ld).toContain('"FAQPage"');
});

test("the sharing picture, llms.txt and robots.txt answer", async ({ request }) => {
  const img = await request.get("/opengraph-image");
  expect(img.status()).toBe(200);
  expect(img.headers()["content-type"]).toBe("image/png");
  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  expect(await llms.text()).toMatch(/^# LUME/);
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /api/");
});

test("the privacy page names its own address and title", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page).toHaveTitle("Privacy policy · LUME");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://lumecrm.in/privacy");
});

test("the first visit is light: no file over 250 KB, the tab icon under 25 KB", async ({ page }) => {
  const big: string[] = [];
  page.on("response", async (r) => {
    const n = (await r.body().catch(() => Buffer.alloc(0))).length;
    // Fonts and scripts are compressed on the way; pictures aren't, and one of them once weighed 1.2 MB.
    if (/\.(png|jpe?g|webp|svg)|\/icon|_next\/image/.test(r.url()) && n > 250_000)
      big.push(`${r.url()} ${n}`);
  });
  await page.goto("/");
  await page.waitForTimeout(1500);
  expect(big).toEqual([]);
  const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
  const icon = await page.request.get(href!);
  expect(icon.headers()["content-type"]).toBe("image/png");
  expect((await icon.body()).length).toBeLessThan(25_000);
});
