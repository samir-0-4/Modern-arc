"use client";

import { ChevronDown } from "lucide-react";
import { ServiceDetails } from "@/components/services/ServiceDetails";
import { ServiceNavigation } from "@/components/services/ServiceNavigation";
import { Container } from "@/components/ui/Container";
import { services } from "@/data/services";
import { navigateToServiceHash, useServiceHash } from "@/hooks/useServiceHash";
import { cn } from "@/lib/utils";

export function ServiceExplorer() {
  const activeId = useServiceHash();

  return (
    <section
      id="service-explorer"
      aria-label="Interactive Service Explorer"
      className="border-border bg-offwhite text-charcoal border-t py-14 sm:py-18 lg:py-24"
    >
      {/* Clean anchor landmarks for direct deep-linking (/services#manpower, etc.) */}
      <div className="sr-only" aria-hidden="true">
        {services.map((service) => (
          <span key={service.id} id={service.id} />
        ))}
      </div>

      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Desktop Sticky Sidebar */}
          <div className="hidden lg:col-span-4 lg:block">
            <ServiceNavigation
              services={services}
              activeId={activeId}
              onSelect={navigateToServiceHash}
            />
          </div>

          {/* Unified Single-Tree Service Panels (Desktop Tabs + Mobile Accordion) */}
          <div className="min-w-0 space-y-3 lg:col-span-8 lg:space-y-0">
            <p className="text-muted mb-4 font-mono text-[0.75rem] tracking-[0.08em] uppercase lg:hidden">
              Select a Service Division
            </p>

            {services.map((service) => {
              const isActive = service.id === activeId;
              return (
                <div
                  key={service.id}
                  className={cn(
                    "border-border bg-offwhite-deep/30 border lg:border-0 lg:bg-transparent",
                    !isActive && "lg:hidden",
                  )}
                >
                  <button
                    type="button"
                    id={`mobile-trigger-${service.id}`}
                    aria-expanded={isActive}
                    aria-controls={`mobile-panel-${service.id}`}
                    onClick={() => navigateToServiceHash(service.id)}
                    className={cn(
                      "flex min-h-[3.75rem] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors lg:hidden",
                      isActive ? "bg-forest text-offwhite" : "text-forest bg-white",
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={cn(
                          "font-mono text-[0.8125rem] tabular-nums",
                          isActive ? "text-gold" : "text-bronze",
                        )}
                      >
                        {service.index}
                      </span>
                      <span>
                        <span className="font-display block text-[1.125rem] font-medium">
                          {service.name}
                        </span>
                        <span
                          className={cn(
                            "block text-[0.78rem]",
                            isActive ? "text-steel" : "text-muted",
                          )}
                        >
                          {service.isPrimary ? "Primary business vertical" : service.shortTitle}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 transition-transform duration-200",
                        isActive && "text-gold rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`mobile-panel-${service.id}`}
                    className={cn(
                      isActive
                        ? "border-border bg-offwhite border-t p-4 sm:p-6 lg:border-t-0 lg:bg-transparent lg:p-0"
                        : "hidden",
                    )}
                  >
                    <ServiceDetails
                      service={service}
                      isHidden={!isActive}
                      headingId={`desktop-service-title-${service.id}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
