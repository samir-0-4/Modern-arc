import type { EnquiryInput } from "@/lib/validations";

export interface EnquiryProviderStatus {
  configured: boolean;
  provider: "hosted" | "resend" | "webhook" | "none";
}

export function getEnquiryProviderStatus(): EnquiryProviderStatus {
  const hostedEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
  if (hostedEndpoint) {
    return { configured: true, provider: "hosted" };
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendTo = process.env.ENQUIRY_TO_EMAIL?.trim();
  const resendFrom = process.env.ENQUIRY_FROM_EMAIL?.trim();

  if (resendKey && resendTo && resendFrom) {
    return { configured: true, provider: "resend" };
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    return { configured: true, provider: "webhook" };
  }

  return { configured: false, provider: "none" };
}

export async function deliverEnquiry(
  payload: Omit<EnquiryInput, "website">,
): Promise<{ ok: true } | { ok: false; status: number; code: string; message: string }> {
  const status = getEnquiryProviderStatus();

  if (!status.configured) {
    return {
      ok: false,
      status: 503,
      code: "PROVIDER_NOT_CONFIGURED",
      message:
        "Online enquiry delivery is not configured yet. Please configure RESEND_API_KEY / ENQUIRY_TO_EMAIL / ENQUIRY_FROM_EMAIL or ENQUIRY_WEBHOOK_URL in your server environment.",
    };
  }

  if (status.provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY!.trim();
    const to = process.env.ENQUIRY_TO_EMAIL!.trim();
    const from = process.env.ENQUIRY_FROM_EMAIL!.trim();

    const textBody = [
      `New Business Enquiry — Modern-Arc`,
      ``,
      `Service Interested In: ${payload.service}`,
      `Full Name: ${payload.fullName}`,
      `Company Name: ${payload.companyName}`,
      `Email Address: ${payload.email}`,
      `Contact Number: ${payload.contactNumber}`,
      ``,
      `Message:`,
      payload.message,
    ].join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email,
        subject: `Modern-Arc Enquiry: ${payload.service} — ${payload.companyName}`,
        text: textBody,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 502,
        code: "DELIVERY_FAILED",
        message: "Unable to dispatch your enquiry right now. Please try direct email or WhatsApp.",
      };
    }

    return { ok: true };
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL!.trim();
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (webhookSecret) {
    headers["x-modern-arc-signature"] = webhookSecret;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers,
    body: JSON.stringify({
      source: "modern-arc-website",
      receivedAt: new Date().toISOString(),
      enquiry: payload,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    return {
      ok: false,
      status: 502,
      code: "DELIVERY_FAILED",
      message: "Unable to dispatch your enquiry right now. Please try again shortly.",
    };
  }

  return { ok: true };
}
