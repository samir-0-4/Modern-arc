"use client";

import { useEnquiry } from "@/components/contact/EnquiryContext";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";

export function ServicesCta() {
  const { activePageService, openEnquiryModal } = useEnquiry();
  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsapp, activePageService);
  const mailtoUrl = buildMailtoUrl(company.contact.email, activePageService);

  return (
    <section
      aria-labelledby="services-cta-heading"
      className="border-border-dark bg-forest text-offwhite border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <SectionLabel label="03 / DIRECT ENQUIRY" surface="dark" />
            <h2 id="services-cta-heading" className="type-section text-offwhite">
              The right solution starts with a conversation.
            </h2>
            <p className="text-steel max-w-xl text-[1.0625rem] leading-relaxed">
              Share your workforce schedule, logistics brief, or project scope and our coordination
              desk will respond with practical next steps.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button
              variant="dark"
              size="lg"
              onClick={() => openEnquiryModal(activePageService ?? "Manpower Supply")}
            >
              Enquire Now
            </Button>

            {whatsappUrl && (
              <Button href={whatsappUrl} external variant="ghost-light" size="lg" arrow="up-right">
                WhatsApp
              </Button>
            )}

            {mailtoUrl && (
              <Button href={mailtoUrl} variant="ghost-light" size="lg" arrow="right">
                Email
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
