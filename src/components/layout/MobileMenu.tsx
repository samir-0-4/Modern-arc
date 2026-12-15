"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, MessageCircle, X } from "lucide-react";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { company } from "@/data/company";
import { primaryNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { openEnquiryModal, activePageService } = useEnquiry();
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsapp, activePageService);
  const mailtoUrl = buildMailtoUrl(company.contact.email, activePageService);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-navigation-drawer"
      ref={drawerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      data-lenis-prevent
      className="bg-forest text-offwhite fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-5 pt-4 pb-8 sm:px-8"
    >
      <div>
        <div className="border-border-dark flex items-center justify-between border-b pb-4">
          <BrandLogo variant="light" href="/" />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="border-border-dark-strong text-offwhite hover:border-gold hover:text-gold inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile primary navigation" className="mt-8">
          <ul className="divide-border-dark border-border-dark divide-y border-b" role="list">
            {primaryNavigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/#contact"
                    ? false
                    : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-gold font-mono text-[0.75rem] tabular-nums">
                        {item.index}
                      </span>
                      <span
                        className={cn(
                          "font-display text-[1.75rem] font-medium tracking-[-0.02em] transition-colors",
                          isActive ? "text-gold" : "text-offwhite group-hover:text-gold",
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowRight
                      className="text-steel group-hover:text-gold h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-7 space-y-3">
          <p className="text-steel font-mono text-[0.7rem] tracking-[0.08em] uppercase">
            Business Divisions
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                onClick={onClose}
                className="border-border-dark text-offwhite hover:border-gold flex items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-2.5 text-[0.875rem] transition-colors"
              >
                <span>
                  <span className="text-gold mr-2 font-mono text-[0.75rem]">{service.index}</span>
                  {service.name}
                </span>
                {service.isPrimary && (
                  <span className="text-steel font-mono text-[0.65rem] uppercase">Core</span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-border-dark mt-10 space-y-5 border-t pt-6">
        <button
          type="button"
          onClick={() => {
            onClose();
            openEnquiryModal(activePageService ?? "Manpower Supply");
          }}
          className="bg-offwhite text-forest flex h-12 w-full cursor-pointer items-center justify-between rounded-[var(--radius-button)] px-5 font-sans text-[0.9375rem] font-semibold transition-colors hover:bg-white"
        >
          <span>Make an Enquiry</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>

        {(whatsappUrl || mailtoUrl || company.contact.phone) && (
          <div className="text-steel flex flex-wrap gap-4 text-[0.84375rem]">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-offwhite hover:text-gold inline-flex items-center gap-2"
              >
                <MessageCircle className="text-gold h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
            {mailtoUrl && (
              <a
                href={mailtoUrl}
                className="text-offwhite hover:text-gold inline-flex items-center gap-2"
              >
                <Mail className="text-gold h-4 w-4" aria-hidden="true" />
                <span>{company.contact.email}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
