"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceDivision, ServiceId } from "@/types";

interface ServiceNavigationProps {
  services: ServiceDivision[];
  activeId: ServiceId;
  onSelect: (id: ServiceId) => void;
}

export function ServiceNavigation({ services, activeId, onSelect }: ServiceNavigationProps) {
  return (
    <div className="lg:sticky lg:top-28">
      <div className="border-border mb-2 border-b pb-4">
        <p className="text-muted font-mono text-[0.75rem] tracking-[0.08em] uppercase">
          Business Verticals
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Modern-Arc service divisions"
        aria-orientation="vertical"
        className="divide-border border-border divide-y border-b"
      >
        {services.map((service) => {
          const isActive = service.id === activeId;
          return (
            <button
              key={service.id}
              id={`tab-${service.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${service.id}`}
              onClick={() => onSelect(service.id)}
              className={cn(
                "group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 pr-3 pl-4 text-left transition-colors duration-200",
                isActive ? "text-forest bg-white" : "text-charcoal hover:bg-white/60",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 bottom-0 left-0 w-[3px] transition-colors duration-200",
                  isActive ? "bg-gold" : "group-hover:bg-border-strong bg-transparent",
                )}
              />

              <span className="flex items-baseline gap-3.5">
                <span
                  className={cn(
                    "font-mono text-[0.8125rem] tabular-nums transition-colors",
                    isActive ? "text-bronze font-medium" : "text-muted",
                  )}
                >
                  {service.index}
                </span>
                <span>
                  <span className="font-display block text-[1.1875rem] font-medium tracking-[-0.015em]">
                    {service.name}
                  </span>
                  <span className="text-muted mt-0.5 block text-[0.8125rem]">
                    {service.isPrimary ? "Primary business vertical" : service.shortTitle}
                  </span>
                </span>
              </span>

              <ArrowRight
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-200",
                  isActive
                    ? "text-forest translate-x-0.5"
                    : "text-muted opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100",
                )}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
