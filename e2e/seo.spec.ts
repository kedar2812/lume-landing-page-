import { expect, test } from "@playwright/test";

/** SEO foundation (2026-12-12): one address per page, a sharing picture, and LUME in plain text for AI. */
test("the homepage names its one address and its sharing picture", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://lumecrm.in");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(og).toMatch(/opengraph-image/);
  await expect(page.getByText("Lead management with WhatsApp built in")).toBeVisible();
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
