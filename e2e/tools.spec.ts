import { readFile } from "node:fs/promises";
import { expect, test, type Page } from "@playwright/test";
import jsQR from "jsqr";
import { PNG } from "pngjs";

const PAGE = "/tools/whatsapp-link-generator";
const open = async (page: Page, consent: "denied" | "granted" = "denied") => {
  await page.addInitScript(
    (c) => localStorage.setItem("lume-consent", JSON.stringify({ c, at: Date.now() })),
    consent,
  );
  await page.goto(PAGE);
};
const number = (page: Page) => page.getByLabel("Your WhatsApp number");
const out = (page: Page) => page.locator("output");

test("a number and a message make a link, and the saved QR code opens that very link", async ({ page }) => {
  await open(page);
  await expect(out(page)).toHaveText("Your link appears here");
  await number(page).fill("098765 43210");
  await page.getByLabel("The message already typed for them").fill("Hi! नमस्ते & is it 50% off? 🙂");
  const link = "https://wa.me/919876543210?text=" + encodeURIComponent("Hi! नमस्ते & is it 50% off? 🙂");
  await expect(out(page)).toHaveText(link);
  await expect(page.getByRole("img", { name: /QR code/ })).toBeVisible();
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Save as PNG" }).click(),
  ]);
  expect(file.suggestedFilename()).toBe("whatsapp-qr.png");
  const png = PNG.sync.read(await readFile(await file.path()));
  expect(png.width).toBe(1024);
  // Read back the way a phone would.
  expect(jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data).toBe(link);
});

test("a slip in the number is said, and no link is offered that goes nowhere", async ({ page }) => {
  await open(page);
  await number(page).fill("98765 4321");
  await number(page).blur();
  await expect(page.getByText("Check the number")).toBeVisible();
  await expect(page.getByRole("button", { name: "Save as PNG" })).toBeHidden();
  await number(page).fill("98765 43210");
  await expect(page.getByText("Check the number")).toBeHidden();
  await expect(page.getByRole("button", { name: "Save as PNG" })).toBeVisible();
});

test("typed before the page's code has arrived, as on a slow phone, the number still counts", async ({
  page,
}) => {
  // The scripts wait; the page is already there to be typed in.
  let go = () => {};
  const ready = new Promise<void>((r) => (go = r));
  await page.route(/_next\/static\/.*\.js/, async (route) => {
    await ready;
    await route.continue();
  });
  await page.addInitScript(() =>
    localStorage.setItem("lume-consent", JSON.stringify({ c: "denied", at: Date.now() })),
  );
  await page.goto(PAGE, { waitUntil: "commit" });
  await number(page).fill("98765 43210");
  await page.getByLabel("The message already typed for them").fill("Early");
  await expect(out(page)).toHaveText("Your link appears here");
  go();
  await expect(out(page)).toHaveText("https://wa.me/919876543210?text=Early");
  // The examples fill an empty box; they never take what someone wrote.
  await expect(page.getByRole("button", { name: "Book a visit" })).toBeDisabled();
});

test("a country picked before the page's code has arrived counts too", async ({ page }) => {
  let go = () => {};
  const ready = new Promise<void>((r) => (go = r));
  await page.route(/_next\/static\/.*\.js/, async (route) => {
    await ready;
    await route.continue();
  });
  await page.addInitScript(() =>
    localStorage.setItem("lume-consent", JSON.stringify({ c: "denied", at: Date.now() })),
  );
  await page.goto(PAGE, { waitUntil: "commit" });
  await page.getByLabel("Country code").selectOption("AE");
  await number(page).fill("50 123 4567");
  go();
  await expect(out(page)).toHaveText("https://wa.me/971501234567");
});

test("the number and the message never leave the page, even with cookies allowed", async ({ page }) => {
  const sent: string[] = [];
  // Beacons too: the page's own analytics are the likeliest way something typed could slip out.
  await page.route("**/*", async (route) => {
    const r = route.request();
    sent.push(`${r.url()} ${r.postData() ?? ""}`);
    await (r.method() === "POST" ? route.fulfill({ status: 204 }) : route.continue());
  });
  await open(page, "granted");
  await number(page).fill("98765 43210");
  await page.getByLabel("The message already typed for them").fill("secretword for you");
  await out(page).click();
  await page.getByRole("button", { name: "Copy: WhatsApp link" }).click();
  await page.waitForTimeout(6_000);
  await page.goto("/guides");
  expect(sent.length).toBeGreaterThan(5);
  expect(
    sent.filter((x) =>
      /98765|43210|secretword/.test(decodeURIComponent(x.replace(/%(?![0-9a-f]{2})/gi, ""))),
    ),
  ).toEqual([]);
});

for (const width of [320, 390, 768, 1440])
  test(`the longest message stays inside its box at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    await number(page).fill("98765 43210");
    await page.getByLabel("The message already typed for them").fill("क".repeat(250));
    await expect(page.getByText("A shorter message makes a simpler code")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      0,
    );
  });

test("the cost calculator: Meta's charge follows the dials and the country", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("lume-consent", JSON.stringify({ c: "denied", at: Date.now() })),
  );
  await page.goto("/tools/whatsapp-cost-calculator");
  const sum = page.locator("dl").first();
  await page.getByLabel("Offers, and chats you start").fill("1000");
  await page.getByLabel("Reminders and confirmations").fill("0");
  await page.getByLabel("Replies your team sends").fill("3000");
  await expect(sum).toContainText("₹863.10");
  await expect(sum).toContainText("₹230.00");
  await expect(page.getByText("₹1,093", { exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Customers in the UAE" }).check();
  await expect(sum).toContainText("AED 211.50");
  await expect(sum).toContainText("AED 115.20");
});

test("the free templates download as the files they say they are", async ({ page, request }) => {
  for (const [path, files] of [
    ["/guides/google-sheets-lead-tracker", ["lead-tracker.xlsx"]],
    ["/guides/admission-enquiry-form", ["admission-enquiry-form.docx", "admission-enquiry-register.xlsx"]],
  ] as const) {
    await page.goto(path);
    for (const f of files) {
      const link = page.locator(`a[href="/templates/${f}"]`);
      await expect(link).toBeVisible();
      const got = await request.get(`/templates/${f}`);
      expect(got.status(), f).toBe(200);
      expect((await got.body()).subarray(0, 2).toString(), f).toBe("PK");
    }
  }
});
