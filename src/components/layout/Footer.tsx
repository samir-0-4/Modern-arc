import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";
import { primaryNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { buildMailtoUrl, buildWhatsAppUrl, normalizePhoneForHref } from "@/lib/contact";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsapp);
  const mailtoUrl = buildMailtoUrl(company.contact.email);
  const hasAnyContact = Boolean(
    company.contact.phone ||
    whatsappUrl ||
    mailtoUrl ||
    company.contact.address ||
    company.contact.location,
  );
  const socialEntries = [
    { label: "LinkedIn", href: company.socialLinks.linkedin },
    { label: "Instagram", href: company.socialLinks.instagram },
    { label: "Facebook", href: company.socialLinks.facebook },
  ].filter((entry) => Boolean(entry.href));

  return (
    <footer className="border-border-dark bg-forest text-offwhite border-t">
      <Container className="py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 md:col-span-6 lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="text-steel max-w-sm text-[0.9375rem] leading-relaxed">
              {company.description}
            </p>
            <p className="text-gold font-mono text-[0.75rem] tracking-[0.08em] uppercase">
              {company.tagline}
            </p>
          </div>

          <div className="space-y-4 md:col-span-2 lg:col-span-2">
            <h2 className="text-steel font-mono text-[0.75rem] tracking-[0.08em] uppercase">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-[0.9375rem]" role="list">
              {primaryNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-offwhite/90 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-2 lg:col-span-3">
            <h2 className="text-steel font-mono text-[0.75rem] tracking-[0.08em] uppercase">
              Capabilities
            </h2>
            <ul className="space-y-2.5 text-[0.9375rem]" role="list">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-offwhite/90 hover:text-gold inline-flex items-baseline gap-2.5 transition-colors"
                  >
                    <span className="text-gold font-mono text-[0.75rem] tabular-nums">
                      {service.index}
                    </span>
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-2 lg:col-span-3">
            <h2 className="text-steel font-mono text-[0.75rem] tracking-[0.08em] uppercase">
              Corporate Contact
            </h2>

            {hasAnyContact ? (
              <ul className="text-offwhite/90 space-y-3 text-[0.9rem]" role="list">
                {company.contact.phone && (
                  <li>
                    <a
                      href={`tel:${normalizePhoneForHref(company.contact.phone)}`}
                      className="hover:text-gold inline-flex items-center gap-2.5 transition-colors"
                    >
                      <Phone className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{company.contact.phone}</span>
                    </a>
                  </li>
                )}
                {mailtoUrl && (
                  <li>
                    <a
                      href={mailtoUrl}
                      className="hover:text-gold inline-flex items-center gap-2.5 transition-colors"
                    >
                      <Mail className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-all">{company.contact.email}</span>
                    </a>
                  </li>
                )}
                {whatsappUrl && (
                  <li>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-gold inline-flex items-center gap-2.5 transition-colors"
                    >
                      <MessageCircle className="text-gold h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                  </li>
                )}
                {(company.contact.address || company.contact.location) && (
                  <li className="text-steel flex items-start gap-2.5">
                    <MapPin className="text-gold mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {[company.contact.address, company.contact.location]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </li>
                )}
              </ul>
            ) : (
              <p className="text-steel text-[0.875rem] leading-relaxed">
                Official telephone, WhatsApp, email, and office address details will appear here
                once client contact records are finalised.
              </p>
            )}

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-2">
                {socialEntries.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-offwhite hover:text-gold inline-flex items-center gap-1 text-[0.875rem]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div
          id="privacy-notice"
          className="border-border-dark text-steel mt-12 flex flex-col gap-3 border-t pt-7 text-[0.8125rem] md:flex-row md:items-center md:justify-between"
        >
          <p>
            &copy; {currentYear} {company.legalName}. All rights reserved.
          </p>
          <p className="max-w-xl">
            Enquiry privacy: Information shared via this website is used strictly to evaluate
            business requests and communicate regarding Modern-Arc services.
          </p>
        </div>
      </Container>
    </footer>
  );
}
