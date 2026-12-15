"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";
import { buildMailtoUrl, buildWhatsAppUrl, normalizePhoneForHref } from "@/lib/contact";

export function ContactSection() {
  const { isFormConfigured, openEnquiryModal } = useEnquiry();
  const [showMapFrame, setShowMapFrame] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsapp);
  const mailtoUrl = buildMailtoUrl(company.contact.email);

  const hasOfficeDetails = Boolean(
    company.contact.address ||
    company.contact.location ||
    company.contact.mapsUrl ||
    company.contact.mapsEmbedUrl,
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-section-heading"
      className="border-border-dark bg-charcoal text-offwhite border-t py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="space-y-6">
              <SectionLabel label="05 / START A CONVERSATION" surface="dark" />
              <h2 id="contact-section-heading" className="type-section text-offwhite">
                Let&apos;s get to work.
              </h2>
              <p className="text-steel max-w-md text-[1.0625rem] leading-relaxed">
                Tell us about your business requirements, and our team will help you explore the
                right solution across manpower, logistics, trading, contracting, or transportation.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  variant="dark"
                  size="lg"
                  onClick={() => openEnquiryModal("Manpower Supply")}
                >
                  Make an Enquiry
                </Button>

                {whatsappUrl && (
                  <Button
                    href={whatsappUrl}
                    external
                    variant="ghost-light"
                    size="lg"
                    arrow="up-right"
                  >
                    Contact via WhatsApp
                  </Button>
                )}
              </div>
            </div>

            <div className="border-border-dark space-y-6 border-t pt-7">
              <h3 className="text-steel font-mono text-[0.75rem] tracking-[0.08em] uppercase">
                Direct Communication Channels
              </h3>

              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <dt className="text-steel font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                    Official Email
                  </dt>
                  <dd className="mt-1">
                    {mailtoUrl ? (
                      <a
                        href={mailtoUrl}
                        className="text-offwhite hover:text-gold inline-flex items-center gap-2 text-[0.95rem] font-medium break-all transition-colors"
                      >
                        <Mail className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{company.contact.email}</span>
                      </a>
                    ) : (
                      <span className="text-steel text-[0.9rem]">
                        Pending official company email configuration
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-steel font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                    Telephone
                  </dt>
                  <dd className="mt-1">
                    {company.contact.phone ? (
                      <a
                        href={`tel:${normalizePhoneForHref(company.contact.phone)}`}
                        className="text-offwhite hover:text-gold inline-flex items-center gap-2 text-[0.95rem] font-medium transition-colors"
                      >
                        <Phone className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{company.contact.phone}</span>
                      </a>
                    ) : (
                      <span className="text-steel text-[0.9rem]">
                        Pending official telephone number
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-steel font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                    WhatsApp Desk
                  </dt>
                  <dd className="mt-1">
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-offwhite hover:text-gold inline-flex items-center gap-2 text-[0.95rem] font-medium transition-colors"
                      >
                        <MessageCircle className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Start WhatsApp conversation</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-steel text-[0.9rem]">
                        Pending international WhatsApp number
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="text-steel font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                    Office &amp; Location
                  </dt>
                  <dd className="mt-1 space-y-2">
                    {hasOfficeDetails ? (
                      <>
                        <p className="text-offwhite/90 flex items-start gap-2 text-[0.9375rem]">
                          <MapPin className="text-gold mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {[company.contact.address, company.contact.location]
                              .filter(Boolean)
                              .join(" — ")}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-4 pl-6">
                          {company.contact.mapsUrl && (
                            <a
                              href={company.contact.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gold inline-flex items-center gap-1.5 text-[0.84375rem] underline-offset-4 hover:underline"
                            >
                              <span>Open in Google Maps</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {company.contact.mapsEmbedUrl && !showMapFrame && (
                            <button
                              type="button"
                              onClick={() => setShowMapFrame(true)}
                              className="text-offwhite hover:text-gold cursor-pointer text-[0.84375rem] underline underline-offset-4"
                            >
                              Load interactive map
                            </button>
                          )}
                        </div>
                        {showMapFrame && company.contact.mapsEmbedUrl && (
                          <div className="border-border-dark mt-3 overflow-hidden rounded-[var(--radius-control)] border">
                            <iframe
                              title="Modern-Arc Office Location Map"
                              src={company.contact.mapsEmbedUrl}
                              loading="lazy"
                              referrerPolicy="no-referrer-when-downgrade"
                              className="h-52 w-full border-0"
                            />
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="text-steel text-[0.9rem]">
                        Registered office address pending confirmation
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="border-border-dark bg-forest rounded-[var(--radius-control)] border p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="border-border-dark mb-6 border-b pb-5">
              <p className="text-gold font-mono text-[0.75rem] tracking-[0.06em] uppercase">
                Project &amp; Workforce Brief
              </p>
              <h3 className="font-display text-offwhite mt-1.5 text-[1.5rem] font-medium">
                Send an Enquiry
              </h3>
            </div>

            <EnquiryForm
              defaultService="Manpower Supply"
              isFormConfigured={isFormConfigured}
              surface="dark"
              idPrefix="section"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
