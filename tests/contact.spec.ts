import { expect, test } from "@playwright/test";

test.describe("Contact assistant, WhatsApp/Email links & business enquiry form", () => {
  test("floating contact assistant constructs URL-encoded WhatsApp and Email links", async ({
    page,
  }) => {
    await page.goto("/services#logistics");

    const trigger = page.getByRole("button", { name: /Open contact assistant/i });
    await trigger.click();

    const panel = page.locator("#contact-assistant-panel");
    await expect(panel).toBeVisible();
    await expect(panel).toContainText("How can we assist your business?");

    const whatsappHref = await panel
      .getByRole("link", { name: /Contact via WhatsApp/i })
      .getAttribute("href");
    expect(whatsappHref).toMatch(/^https:\/\/wa\.me\/971500000000\?text=/);
    expect(whatsappHref).toContain(encodeURIComponent("Logistics"));

    const emailHref = await panel
      .getByRole("link", { name: /Send an Email/i })
      .getAttribute("href");
    expect(emailHref).toMatch(/^mailto:enquiries@modern-arc\.example\?subject=/);
    expect(emailHref).toContain(encodeURIComponent("Logistics"));

    await panel.getByRole("button", { name: /Make a Business Enquiry/i }).click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.locator("select")).toHaveValue("Logistics");
  });

  test("validates inputs, submits to webhook endpoint, and handles delivery errors", async ({
    page,
    request,
  }) => {
    await page.goto("/#contact");
    const contactSection = page.locator("#contact");
    await contactSection.scrollIntoViewIfNeeded();

    // Empty submission triggers inline validation errors
    await contactSection.getByRole("button", { name: /Submit Business Enquiry/i }).click();
    await expect(contactSection.locator('[role="alert"]').first()).toBeVisible();

    // Genuine valid submission -> delivered to ephemeral local webhook server
    await contactSection.getByLabel(/Full name/i).fill("Tariq Al Mansoor");
    await contactSection.getByLabel(/Company name/i).fill("Atlas Industrial Holdings");
    await contactSection.getByLabel(/Email address/i).fill("tariq@atlas-holdings.example");
    await contactSection.getByLabel(/Contact number/i).fill("+971 50 111 2222");
    await contactSection.getByLabel(/Service interested in/i).selectOption("Manpower Supply");
    await contactSection
      .getByLabel(/Project or workforce requirements/i)
      .fill("Need 35 certified industrial technicians for a 6-month facility project.");

    await contactSection.getByRole("button", { name: /Submit Business Enquiry/i }).click();
    await expect(contactSection.locator('[role="status"]')).toContainText(
      /received by Modern-Arc/i,
    );

    // Confirm webhook server genuinely received the submission payload
    const webhookRes = await request.get("http://127.0.0.1:4199/submissions");
    const submissions = (await webhookRes.json()) as Array<{
      enquiry: { fullName: string; service: string };
    }>;
    expect(
      submissions.some(
        (item) =>
          item.enquiry.fullName === "Tariq Al Mansoor" &&
          item.enquiry.service === "Manpower Supply",
      ),
    ).toBe(true);

    // Trigger genuine server failure state (502 from webhook error)
    await contactSection.getByLabel(/Full name/i).fill("Test Failure");
    await contactSection.getByLabel(/Company name/i).fill("__FORCE_DELIVERY_ERROR__");
    await contactSection.getByLabel(/Email address/i).fill("fail@atlas.example");
    await contactSection.getByLabel(/Contact number/i).fill("+971 50 111 2222");
    await contactSection
      .getByLabel(/Project or workforce requirements/i)
      .fill("Testing error handling when upstream webhook rejects request.");
    await contactSection.getByRole("button", { name: /Submit Business Enquiry/i }).click();
    await expect(contactSection.locator('[role="alert"]')).toContainText(
      /Unable to dispatch your enquiry/i,
    );
  });

  test("server rejects honeypot spam submissions", async ({ request }) => {
    const res = await request.post("/api/enquiry", {
      data: {
        fullName: "Bot User",
        companyName: "Spam Corp",
        email: "bot@spam.example",
        contactNumber: "+1234567890",
        service: "Manpower Supply",
        message: "Automated spam payload exceeding minimum length.",
        website: "https://spam.example",
      },
    });
    expect(res.status()).toBe(400);
  });
});
