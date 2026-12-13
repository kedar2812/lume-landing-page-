import { expect, test, type Page } from "@playwright/test";

/** Website analytics (spec 2026-12-12): the cookie card, and what reaches /api/v (never a typed value). */

type Batch = {
  session: { id: string; visitor: string | null; consented: boolean; landing: string };
  events: { type: string; name?: string; path?: string; value?: number }[];
};
async function capture(page: Page, browserName: string): Promise<Batch[]> {
  const got: Batch[] = [];
  // Playwright can't route WebKit's sendBeacon; there the tracker's own fallback (fetch, keepalive) carries it.
  if (browserName === "webkit")
    await page.addInitScript(() => Object.defineProperty(navigator, "sendBeacon", { value: undefined }));
  await page.route("**/api/v", async (route) => {
    const body = route.request().postData();
    if (body) got.push(JSON.parse(body) as Batch);
    await route.fulfill({ status: 204 });
  });
  return got;
}
const events = (b: Batch[]) => b.flatMap((x) => x.events);
/** Hidden tab: the tracker sends what it has by beacon. */
const leave = (page: Page) =>
  page.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });

test.describe("a first visit", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("the page waits, blurred and still, until the choice is made", async ({ page }) => {
    await page.goto("/");
    const card = page.getByRole("dialog", { name: "Cookie choices" });
    await expect(card).toBeVisible();
    await expect(card.getByRole("button", { name: "Essential only" })).toBeFocused();
    // Behind it nothing can be reached.
    expect(await page.locator(".site").evaluate((e) => e.closest("[inert]") !== null)).toBe(true);
    const y = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await card.getByRole("button", { name: "Essential only" }).click();
    await expect(card).toBeHidden();
    expect(await page.locator(".site").evaluate((e) => e.closest("[inert]") === null)).toBe(true);
    await page.mouse.wheel(0, 1200);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(y);
  });
});

test("the cookie card: asked once, Allow is kept, and the footer opens it again", async ({ page }) => {
  await page.evaluate(() => localStorage.clear()).catch(() => undefined);
  await page.goto("/");
  await page.evaluate(() => localStorage.removeItem("lume-consent"));
  await page.reload();
  const card = page.getByRole("dialog", { name: "Cookie choices" });
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: "Allow" }).click();
  await expect(card).toBeHidden();
  await page.reload();
  await page.waitForTimeout(2000);
  await expect(card).toBeHidden();
  await page.getByRole("contentinfo").getByRole("button", { name: "Cookie choices" }).click();
  await expect(card).toBeVisible();
  await card.getByRole("button", { name: "Essential only" }).click();
  await expect(card).toBeHidden();
});

test("a visit reaches /api/v: the page, the sections read, the scroll", async ({ page, browserName }) => {
  const got = await capture(page, browserName);
  await page.goto("/?utm_source=newsletter&utm_campaign=launch&email=someone@example.com");
  await page.waitForTimeout(2500);
  for (let y = 0; y < 6000; y += 500) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(350);
  }
  await leave(page);
  await expect.poll(() => events(got).some((e) => e.type === "section"), { timeout: 10_000 }).toBe(true);
  const ev = events(got);
  expect(ev.some((e) => e.type === "pageview" && e.path === "/")).toBe(true);
  expect(ev.some((e) => e.type === "scroll" && (e.value ?? 0) >= 25)).toBe(true);
  // Campaign tags are kept; anything else in the address never leaves the page.
  expect(got[0]!.session.landing).toBe("/?utm_source=newsletter&utm_campaign=launch");
  expect(JSON.stringify(got)).not.toContain("someone@example.com");
  // No choice made: anonymous.
  expect(got[0]!.session).toMatchObject({ consented: false, visitor: null });
});

test("the demo form: steps and filled fields are told, what's typed never is", async ({
  page,
  browserName,
}) => {
  const got = await capture(page, browserName);
  let posted: Record<string, unknown> | null = null;
  await page.route("**/api/enquire", async (route) => {
    posted = JSON.parse(route.request().postData() ?? "{}");
    await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true,"filed":true}' });
  });
  await page.goto("/#demo");
  await page.waitForTimeout(2500);
  const card = page.locator("#demo-card");
  const next = card.getByRole("button", { name: /Continue|Skip|Book my demo/ });
  await card.getByRole("checkbox", { name: "Replies go out late" }).click();
  await next.click();
  await card.getByRole("radio", { name: "50 to 200" }).click();
  await expect(card.getByText("Step 3 of 5")).toBeVisible();
  await next.click();
  await card.getByRole("radio", { name: "2–5" }).click();
  await expect(card.getByText("Step 5 of 5")).toBeVisible();
  await card.getByLabel("Your name").fill("Zubin Secretname");
  await card.getByLabel("Business").fill("Hiddenvale Studio");
  await card.getByLabel("WhatsApp number").fill("98123 45678");
  await card.getByRole("button", { name: "Book my demo" }).click();
  await expect(card.getByRole("status")).toBeVisible();
  await leave(page);
  await expect.poll(() => events(got).some((e) => e.type === "form_submit"), { timeout: 10_000 }).toBe(true);
  const ev = events(got);
  expect(ev.filter((e) => e.type === "form_step").map((e) => e.name)).toEqual([
    "need",
    "volume",
    "how",
    "team",
    "details",
  ]);
  expect(ev.filter((e) => e.type === "form_field").map((e) => e.name)).toEqual(
    expect.arrayContaining(["name", "business"]),
  );
  expect(ev.find((e) => e.type === "form_submit")?.name).toBe("ok");
  const all = JSON.stringify(got);
  for (const typed of ["Zubin", "Secretname", "Hiddenvale", "98123"]) expect(all).not.toContain(typed);
  // The enquiry carries the visit it came from.
  expect(posted!["visit"]).toBe(got[0]!.session.id);
});
