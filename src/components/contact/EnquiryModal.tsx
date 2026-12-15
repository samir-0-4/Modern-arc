"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function EnquiryModal() {
  const { isModalOpen, selectedService, isFormConfigured, closeEnquiryModal } = useEnquiry();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isModalOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeEnquiryModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, closeEnquiryModal]);

  if (!isModalOpen) {
    return null;
  }

  return (
    <div
      className="bg-forest/75 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeEnquiryModal();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-heading"
        data-lenis-prevent
        className="ma-panel-enter border-border bg-offwhite text-charcoal relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[var(--radius-control)] border p-6 shadow-xl sm:p-8"
      >
        <div className="border-border mb-6 flex items-start justify-between gap-4 border-b pb-5">
          <div className="space-y-2">
            <SectionLabel label="DIRECT ENQUIRY" surface="light" />
            <h2 id="enquiry-modal-heading" className="type-subheading text-forest">
              Discuss your operational requirements.
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeEnquiryModal}
            aria-label="Close enquiry dialog"
            className="border-border text-charcoal hover:border-forest hover:bg-forest hover:text-offwhite inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-button)] border transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <EnquiryForm
          defaultService={selectedService}
          isFormConfigured={isFormConfigured}
          surface="light"
          onSuccessClose={closeEnquiryModal}
          idPrefix="modal"
        />
      </div>
    </div>
  );
}
