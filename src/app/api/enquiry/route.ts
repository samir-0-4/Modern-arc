import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { deliverEnquiry, getEnquiryProviderStatus } from "@/lib/enquiry-provider";

export async function POST(request: Request): Promise<NextResponse> {
  const providerStatus = getEnquiryProviderStatus();
  if (!providerStatus.configured) {
    return NextResponse.json(
      {
        ok: false,
        code: "PROVIDER_NOT_CONFIGURED",
        message:
          "Online enquiry submission is currently disabled until a delivery provider is configured.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request format.",
      },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot spam protection: silently reject without storing or forwarding spam.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_REJECTED",
        message: "Submission could not be processed.",
      },
      { status: 400 },
    );
  }

  const { website: _honeypot, ...cleanPayload } = parsed.data;
  void _honeypot;

  const result = await deliverEnquiry(cleanPayload);
  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        code: result.code,
        message: result.message,
      },
      { status: result.status },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thank you. Your enquiry has been received by Modern-Arc.",
    },
    { status: 200 },
  );
}
