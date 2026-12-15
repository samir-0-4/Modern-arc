import { expect, test } from "@playwright/test";

test.describe("Services explorer & interactive client portfolio", () => {
  test("SSR HTML includes all five service divisions for search engines", async ({ request }) => {
    const res = await request.get("/services");
    expect(res.status()).toBe(200);
    const html = await res.text();
    for (const heading of [
      "Manpower Supply",
      "Logistics",
      "Trading",
      "Contracting",
      "Transportation",
    ]) {
      expect(html).toContain(heading);
    }
  });

  test("supports deep links, tab selection, browser back/forward, and preselected enquiry CTA", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop split-screen tabs");
    await page.setViewportSize({ width: 1280, height: 800 });

    // Direct deep link to #trading
    await page.goto("/services#trading");
    const tradingTab = page.getByRole("tab", { name: /03.*Trading/i });
    await expect(tradingTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("heading", { level: 2, name: "Trading" })).toBeVisible();

    // Switch to Logistics
    await page.getByRole("tab", { name: /02.*Logistics/i }).click();
    await expect(page).toHaveURL(/\/services#logistics/);
    await expect(page.getByRole("heading", { level: 2, name: "Logistics" })).toBeVisible();

    // Browser Back restores Trading
    await page.goBack();
    await expect(page).toHaveURL(/\/services#trading/);
    await expect(page.getByRole("heading", { level: 2, name: "Trading" })).toBeVisible();

    // Browser Forward restores Logistics
    await page.goForward();
    await expect(page).toHaveURL(/\/services#logistics/);
    await expect(page.getByRole("heading", { level: 2, name: "Logistics" })).toBeVisible();

    // Service CTA preselects Logistics inside Enquiry Modal
    await page.getByRole("button", { name: /Discuss Your Logistics Requirements/i }).click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.locator("select")).toHaveValue("Logistics");
  });

  test("mobile accordion displays large touch targets and updates hash", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services");

    const transportTrigger = page.locator("#mobile-trigger-transportation");
    await expect(transportTrigger).toBeVisible();
    await transportTrigger.scrollIntoViewIfNeeded();
    const box = await transportTrigger.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(48);

    await transportTrigger.click();
    await expect(page).toHaveURL(/\/services#transportation/);
    await expect(page.locator("#mobile-panel-transportation")).toBeVisible();
  });

  test("client portfolio popover works via hover/focus on desktop and sheet on mobile", async ({
    page,
    isMobile,
  }) => {
    if (!isMobile) {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto("/services#associations");

      const firstClientBtn = page
        .locator("#associations button")
        .filter({ hasText: "Inspect association" })
        .first();
      await firstClientBtn.scrollIntoViewIfNeeded();
      await firstClientBtn.focus();

      const popover = page.locator("#associations [role='region']").first();
      await expect(popover).toBeVisible();
      await expect(popover).toContainText("Services Provided");

      const popoverBox = await popover.boundingBox();
      expect(popoverBox?.x ?? -1).toBeGreaterThanOrEqual(0);
      expect((popoverBox?.x ?? 0) + (popoverBox?.width ?? 0)).toBeLessThanOrEqual(1280);

      await page.keyboard.press("Escape");
      await expect(popover).toBeHidden();
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/services#associations");
    const mobileBtn = page
      .locator("#associations button")
      .filter({ hasText: "Inspect association" })
      .first();
    await mobileBtn.scrollIntoViewIfNeeded();
    await mobileBtn.click();

    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    await expect(sheet).toContainText("Services Provided by Modern-Arc");
    await sheet.getByRole("button", { name: /Close client information/i }).click();
    await expect(sheet).toBeHidden();
  });
});
