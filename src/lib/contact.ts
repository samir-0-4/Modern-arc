import type { EnquiryServiceOption } from "@/types";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello, I visited your website and would like to know more about your services.";

export function normalizePhoneForHref(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

export function normalizeWhatsappDigits(whatsapp: string): string {
  return whatsapp.replace(/\D/g, "");
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  service?: EnquiryServiceOption | string,
): string | null {
  const digits = normalizeWhatsappDigits(whatsappNumber);
  if (digits.length < 7) {
    return null;
  }

  const text =
    service && service !== "General Enquiry"
      ? `Hello, I visited your website and would like to know more about your ${service} services.`
      : DEFAULT_WHATSAPP_MESSAGE;

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(
  email: string,
  service?: EnquiryServiceOption | string,
): string | null {
  const trimmed = email.trim();
  if (!trimmed || !trimmed.includes("@")) {
    return null;
  }

  const subject =
    service && service !== "General Enquiry"
      ? `Business Enquiry — ${service} | Modern-Arc`
      : "Business Enquiry — Modern-Arc";

  return `mailto:${trimmed}?subject=${encodeURIComponent(subject)}`;
}
