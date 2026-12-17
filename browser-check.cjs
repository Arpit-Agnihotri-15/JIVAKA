const { chromium, expect } = require("@playwright/test");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ baseURL: "http://127.0.0.1:3000" });
    const errors = [];
    const probes = [];
    page.on("request", (r) => {
      if (r.url().endsWith("/api/vault")) probes.push(r.url());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (/hydrat|didn't match/i.test(m.text())) errors.push(m.text());
    });
    await page.addInitScript(() => {
      const observer = new MutationObserver(() => {
        if (document.body) {
          document.body.setAttribute("data-gr-ext-installed", "");
          document.body.setAttribute(
            "data-new-gr-c-s-check-loaded",
            "14.1356.0",
          );
          observer.disconnect();
        }
      });
      observer.observe(document, { childList: true, subtree: true });
    });
    for (const path of ["/", "/about", "/contact", "/privacy", "/login"]) {
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      for (const width of [1366, 360]) {
        await page.setViewportSize({ width, height: 820 });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
      if (path === "/") {
        await page.getByText("Vault", { exact: true }).click();
        await expect(page.getByText("Private vault")).toBeVisible();
        await page.getByText("Large text").click();
        await page.reload();
        await expect(page.getByText("Standard text")).toBeVisible();
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        await page.getByText("Standard text").click();
        await page.locator("summary").first().click();
        await expect(page.locator("details p").first()).toBeVisible();
      }
      console.log(path, await page.locator("h1").innerText());
    }
    expect(probes).toEqual([]);
    // Isolated UI test. No codes or records written to the developer's API.
    await page.route("**/api/*", (r) => r.fulfill({ json: null }));
    await page.locator("input").fill("+919999999999");
    await page.getByText("Get local code").click();
    await page.locator("input").fill("123456");
    await page.getByText("Sign in →").click();
    await expect(page.getByText("Your workspace")).toBeVisible();
    await page.getByText("Create profile").click();
    await expect(page.getByLabel("Full name")).toBeVisible();
    await page.getByLabel("Full name").fill("Fictional User");
    await page.getByLabel("Insurance policies").fill("PRIVATE-POLICY");
    await page.getByText("Overview", { exact: true }).click();
    await expect(page.getByText("2 of 7 fields filled")).toBeVisible();
    await page.getByText("Add allergies").click();
    await expect(page.getByLabel("Allergies")).toBeFocused();
    await page.getByText("Passport", { exact: true }).click();
    await page.emulateMedia({ media: "print" });
    await expect(page.getByText("Fictional User")).toBeVisible();
    await expect(page.locator("body")).not.toContainText("PRIVATE-POLICY");
    await expect(page.locator(".bar")).toBeHidden();
    await page.emulateMedia({ media: "screen" });
    await page.getByText("Sign out").click();
    await expect(page.getByText("Log in to Jivaka")).toBeVisible();
    expect(errors).toEqual([]);
    console.log("UI checks passed");
  } finally {
    await browser.close();
  }
})();
