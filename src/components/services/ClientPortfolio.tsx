"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Info } from "lucide-react";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { ClientPopover, ClientSheetModal } from "@/components/services/ClientPopover";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { withBasePath } from "@/lib/utils";
import type { Client } from "@/types";

interface ClientPortfolioProps {
  clients: Client[];
  isPreviewOnly: boolean;
}

export function ClientPortfolio({ clients, isPreviewOnly }: ClientPortfolioProps) {
  const { openEnquiryModal } = useEnquiry();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [modalClient, setModalClient] = useState<Client | null>(null);
  const [placement, setPlacement] = useState<{
    horizontal: "left" | "right";
    vertical: "bottom" | "top";
  }>({ horizontal: "left", vertical: "bottom" });

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHoveredId(null);
        setModalClient(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const cancelCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setHoveredId(null);
    }, 120);
  };

  const computePlacement = (id: string) => {
    const el = triggerRefs.current[id];
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const horizontal = rect.left + 336 > window.innerWidth - 16 ? "right" : "left";
    const vertical = rect.bottom + 260 > window.innerHeight - 16 ? "top" : "bottom";
    setPlacement({ horizontal, vertical });
  };

  const handleDesktopOpen = (id: string) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    cancelCloseTimer();
    computePlacement(id);
    setHoveredId(id);
  };

  const handleActivate = (client: Client) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setModalClient(client);
      return;
    }
    setModalClient(client);
  };

  return (
    <section
      id="associations"
      aria-labelledby="portfolio-heading"
      className="border-border bg-offwhite-deep text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <SectionLabel label="02 / CLIENT PORTFOLIO" surface="light" />
            <h2 id="portfolio-heading" className="type-section text-forest">
              Associations grounded in operational trust.
            </h2>
          </div>
          <p className="text-muted text-[1rem] leading-relaxed lg:col-span-5">
            {clients.length > 0
              ? "Hover, focus, or select any partner slot below to view industry context and the Modern-Arc capabilities delivered."
              : "Client partner disclosures are published strictly with verified organisation sign-off."}
          </p>
        </div>

        {clients.length > 0 ? (
          <div className="space-y-5">
            {isPreviewOnly && (
              <div
                role="note"
                className="border-bronze/40 text-charcoal flex items-start gap-3 border bg-white px-4 py-3 text-[0.875rem]"
              >
                <Info className="text-bronze mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>
                  <strong className="font-medium">Development Preview Slots:</strong> Sample client
                  cards verify the desktop popover and mobile detail sheet without publishing
                  unverified partner names. Unapproved records are excluded from production builds.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {clients.map((client) => {
                const isPopoverOpen = hoveredId === client.id;
                return (
                  <div key={client.id} className="relative">
                    <button
                      ref={(node) => {
                        triggerRefs.current[client.id] = node;
                      }}
                      type="button"
                      onMouseEnter={() => handleDesktopOpen(client.id)}
                      onMouseLeave={scheduleClose}
                      onFocus={() => handleDesktopOpen(client.id)}
                      onBlur={(event) => {
                        const nextFocus = event.relatedTarget;
                        if (
                          !(nextFocus instanceof Node) ||
                          !event.currentTarget.parentElement?.contains(nextFocus)
                        ) {
                          scheduleClose();
                        }
                      }}
                      onClick={() => handleActivate(client)}
                      aria-expanded={isPopoverOpen || modalClient?.id === client.id}
                      className="group border-border hover:border-forest focus-visible:border-forest flex h-44 w-full cursor-pointer flex-col items-start justify-between border bg-white p-6 text-left transition-colors duration-200"
                    >
                      <span className="text-muted font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                        {client.industry}
                      </span>

                      <Image
                        src={withBasePath(client.logo)}
                        alt={client.name}
                        width={client.logoWidth}
                        height={client.logoHeight}
                        className="h-10 w-auto object-contain opacity-80 grayscale transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                      />

                      <span className="border-border text-bronze flex w-full items-center justify-between border-t pt-3 font-mono text-[0.72rem]">
                        <span>Inspect association</span>
                        <span>+</span>
                      </span>
                    </button>

                    {isPopoverOpen && (
                      <ClientPopover
                        client={client}
                        horizontalAlign={placement.horizontal}
                        verticalAlign={placement.vertical}
                        onMouseEnter={cancelCloseTimer}
                        onMouseLeave={scheduleClose}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="border-border grid grid-cols-1 gap-6 border bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2.5 lg:col-span-8">
              <p className="text-bronze font-mono text-[0.75rem] tracking-[0.06em] uppercase">
                Verified Client Associations
              </p>
              <h3 className="font-display text-forest text-[1.375rem] font-medium">
                Client reference dossiers available on formal request.
              </h3>
              <p className="text-muted text-[0.95rem] leading-relaxed">
                Modern-Arc respects client confidentiality across active manpower and contracting
                agreements. Relevant engagement references can be shared directly during tender and
                supplier qualification review.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openEnquiryModal("General Enquiry")}
              >
                Request Client References
              </Button>
            </div>
          </div>
        )}
      </Container>

      <ClientSheetModal
        client={modalClient}
        onClose={() => {
          const id = modalClient?.id;
          setModalClient(null);
          if (id) {
            requestAnimationFrame(() => triggerRefs.current[id]?.focus());
          }
        }}
      />
    </section>
  );
}
