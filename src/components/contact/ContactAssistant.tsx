"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, MessageSquare, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { company } from "@/data/company";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function ContactAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const { activePageService, openEnquiryModal } = useEnquiry();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const whatsappUrl = buildWhatsAppUrl(company.contact.whatsapp, activePageService);
  const mailtoUrl = buildMailtoUrl(company.contact.email, activePageService);

  useEffect(() => {
    if (!isOpen) return;

    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
    >
      {isOpen && (
        <div
          id="contact-assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="contact-assistant-title"
          className="ma-popover-enter border-border-dark-strong bg-forest text-offwhite mb-3 w-[min(calc(100vw-2rem),22.5rem)] rounded-[var(--radius-assistant)] border p-5 shadow-lg"
        >
          <div className="border-border-dark flex items-start justify-between gap-3 border-b pb-4">
            <BrandLogo variant="light" href="" />
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close contact options"
              className="border-border-dark text-steel hover:border-gold hover:text-gold inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border transition-colors"
            >
              <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            <h2
              id="contact-assistant-title"
              className="font-display text-offwhite text-[1.125rem] leading-snug font-medium"
            >
              How can we assist your business?
            </h2>
            <p className="text-steel text-[0.84375rem] leading-relaxed">
              Select a direct channel below or send a structured enquiry
              {activePageService ? ` regarding ${activePageService}` : ""}.
            </p>
          </div>

          <div className="mt-4 space-y-2.5">
            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border-dark bg-forest-elevated hover:border-gold flex items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-3 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle
                    className="text-gold h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-offwhite block text-[0.875rem] font-medium">
                      Contact via WhatsApp
                    </span>
                    <span className="text-steel block text-[0.75rem]">
                      Direct message with prefilled topic
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className="text-steel group-hover:text-gold h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <div className="border-border-dark/60 bg-forest-elevated/40 flex items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-3 opacity-70">
                <span className="flex items-center gap-3">
                  <MessageCircle
                    className="text-steel h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-offwhite block text-[0.875rem] font-medium">
                      Contact via WhatsApp
                    </span>
                    <span className="text-steel block text-[0.75rem]">
                      Pending official WhatsApp number
                    </span>
                  </span>
                </span>
              </div>
            )}

            {mailtoUrl ? (
              <a
                href={mailtoUrl}
                className="group border-border-dark bg-forest-elevated hover:border-gold flex items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-3 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Mail
                    className="text-gold h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-offwhite block text-[0.875rem] font-medium">
                      Send an Email
                    </span>
                    <span className="text-steel block max-w-[12.5rem] truncate text-[0.75rem]">
                      {company.contact.email}
                    </span>
                  </span>
                </span>
                <ArrowRight
                  className="text-steel group-hover:text-gold h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <div className="border-border-dark/60 bg-forest-elevated/40 flex items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-3 opacity-70">
                <span className="flex items-center gap-3">
                  <Mail
                    className="text-steel h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-offwhite block text-[0.875rem] font-medium">
                      Send an Email
                    </span>
                    <span className="text-steel block text-[0.75rem]">
                      Pending official email address
                    </span>
                  </span>
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                openEnquiryModal(activePageService ?? "Manpower Supply");
              }}
              className="group border-gold/60 bg-offwhite text-forest flex w-full cursor-pointer items-center justify-between rounded-[var(--radius-control)] border px-3.5 py-3 text-left transition-colors hover:bg-white"
            >
              <span>
                <span className="block text-[0.875rem] font-semibold">Make a Business Enquiry</span>
                <span className="text-muted block text-[0.75rem]">
                  Structured brief for our coordination team
                </span>
              </span>
              <ArrowRight
                className="text-forest h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="contact-assistant-panel"
        aria-label={isOpen ? "Close contact assistant" : "Open contact assistant — Let's Talk"}
        className={cn(
          "group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-[var(--radius-assistant)] border px-4 font-sans text-[0.875rem] font-medium shadow-md transition-[background-color,border-color,color] duration-200",
          isOpen
            ? "border-gold bg-charcoal text-offwhite"
            : "border-border-dark-strong bg-forest text-offwhite hover:border-gold hover:bg-forest-elevated",
        )}
      >
        <MessageSquare
          className="text-gold h-4 w-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Let&apos;s Talk</span>
      </button>
    </div>
  );
}
