import { expect, test } from "@playwright/test";

test.describe("Navigation, layout & 404 verification", () => {
  test("navigates across all primary pages without runtime errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page).toHaveTitle("Modern-Arc | Manpower, Logistics & Business Solutions");
    await expect(
      page.getByRole("heading", { level: 1, name: /The workforce behind a world in motion/i }),
    ).toBeVisible();

    const skipLink = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skipLink).toHaveAttribute("href", "#main-content");

    await page.getByRole("link", { name: "Services", exact: true }).first().click();
    await expect(page).toHaveURL(/\/services/);
    await expect(page).toHaveTitle("Our Services | Modern-Arc");

    await page.getByRole("link", { name: "About Us", exact: true }).first().click();
    await expect(page).toHaveURL(/\/about/);
    await expect(page).toHaveTitle("About Our Company | Modern-Arc");

    const currentYear = String(new Date().getFullYear());
    await expect(page.locator("footer")).toContainText(currentYear);
    await expect(page.locator("footer")).toContainText("Manpower Supply");
    await expect(page.locator("footer")).toContainText("Transportation");

    expect(errors).toEqual([]);
  });

  test("desktop services dropdown and header enquire modal work cleanly", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop header controls only");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const toggleDropdown = page.getByRole("button", {
      name: /Toggle service divisions menu/i,
    });
    await toggleDropdown.click();
    const dropdown = page.locator("#header-services-dropdown");
    await expect(dropdown).toBeVisible();

    await dropdown.getByRole("link", { name: /Logistics/i }).click();
    await expect(page).toHaveURL(/\/services#logistics/);
    await expect(page.getByRole("tab", { name: /02.*Logistics/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    const enquireBtn = page.getByRole("button", { name: "Enquire", exact: true });
    await enquireBtn.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("mobile drawer menu opens, locks scroll, navigates, and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menuTrigger = page.getByRole("button", { name: /Open navigation menu/i });
    await menuTrigger.click();

    const drawer = page.getByRole("dialog", { name: /Mobile navigation menu/i });
    await expect(drawer).toBeVisible();

    const overflow = await page.evaluate(() => document.body.style.overflow);
    expect(overflow).toBe("hidden");

    await drawer.getByRole("link", { name: /About Us/i }).click();
    await expect(page).toHaveURL(/\/about/);
    await expect(drawer).toBeHidden();
  });

  test("renders custom 404 page with working return links", async ({ page }) => {
    const response = await page.goto("/nonexistent-route-verification");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: /could not be located/i }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Return to Home/i })).toHaveAttribute("href", "/");
  });
});
