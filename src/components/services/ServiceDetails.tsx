"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useEnquiry } from "@/components/contact/EnquiryContext";
import { Button } from "@/components/ui/Button";
import { withBasePath } from "@/lib/utils";
import type { ServiceDivision } from "@/types";

interface ServiceDetailsProps {
  service: ServiceDivision;
  isHidden?: boolean;
  headingId?: string;
}

export function ServiceDetails({ service, isHidden = false, headingId }: ServiceDetailsProps) {
  const { openEnquiryModal } = useEnquiry();

  return (
    <article
      id={`panel-${service.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${service.id}`}
      hidden={isHidden}
      className={isHidden ? "hidden" : "ma-panel-enter min-w-0 space-y-8"}
    >
      <div className="border-border overflow-hidden border bg-white">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={withBasePath(service.image.src)}
            alt={service.image.alt}
            fill
            loading={isHidden ? "lazy" : "eager"}
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
        </div>
        <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t px-5 py-3">
          <span className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
            {service.image.caption}
          </span>
          {service.isPrimary && (
            <span className="border-forest/25 bg-offwhite text-forest border px-2.5 py-0.5 font-mono text-[0.6875rem] uppercase">
              Primary Vertical
            </span>
          )}
        </div>
      </div>

      <div className="border-border space-y-5 border-b pb-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-bronze font-mono text-[0.8125rem] tracking-[0.06em] tabular-nums">
            DIVISION {service.index}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <span className="text-muted font-mono text-[0.75rem] uppercase">
            {service.shortTitle}
          </span>
        </div>

        <h2
          id={headingId}
          className="font-display text-forest text-[clamp(1.875rem,3vw,2.75rem)] leading-tight font-medium tracking-[-0.02em]"
        >
          {service.name}
        </h2>

        <p className="text-charcoal text-[1.0625rem] leading-relaxed">{service.overview}</p>

        <p className="text-muted text-[0.98rem] leading-relaxed">{service.operationalFocus}</p>
      </div>

      {service.isPrimary && service.capabilityGroups && (
        <div className="border-border space-y-6 border-b pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-forest text-[1.25rem] font-medium">
              Workforce Capability Architecture
            </h3>
            {service.engagementModels && (
              <div className="flex flex-wrap gap-2">
                {service.engagementModels.map((model) => (
                  <span
                    key={model}
                    className="border-border text-charcoal border bg-white px-3 py-1 font-mono text-[0.7rem] uppercase"
                  >
                    {model}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {service.capabilityGroups.map((group) => (
              <div key={group.title} className="border-border space-y-3 border bg-white p-5">
                <h4 className="text-bronze font-mono text-[0.75rem] tracking-[0.05em] uppercase">
                  {group.title}
                </h4>
                <ul className="text-charcoal space-y-2 text-[0.875rem] leading-snug" role="list">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="bg-forest mt-1.5 h-1 w-1 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {service.secondaryImage && (
            <figure className="border-border bg-forest text-offwhite grid grid-cols-1 border sm:grid-cols-12">
              <div className="relative aspect-[3/2] w-full sm:col-span-6">
                <Image
                  src={withBasePath(service.secondaryImage.src)}
                  alt={service.secondaryImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="flex flex-col justify-center gap-3 p-6 sm:col-span-6">
                <span className="text-gold font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                  Operational Oversight
                </span>
                <p className="font-display text-offwhite text-[1.125rem] leading-snug font-medium">
                  {service.secondaryImage.caption}
                </p>
                <p className="text-steel text-[0.875rem] leading-relaxed">
                  Dedicated deployment tracking and clear communication with client site supervisors
                  throughout every contract period.
                </p>
              </figcaption>
            </figure>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-display text-forest text-[1.2rem] font-medium">
          Scope of Capabilities
        </h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
          {service.capabilities.map((capability) => (
            <li
              key={capability}
              className="border-border text-charcoal flex items-start gap-3 border bg-white p-4 text-[0.9375rem] leading-snug"
            >
              <Check
                className="text-bronze mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-border flex flex-wrap items-center justify-between gap-4 border-t pt-6">
        <div>
          <p className="text-muted font-mono text-[0.72rem] uppercase">
            Ready to discuss {service.name.toLowerCase()}?
          </p>
          <p className="text-charcoal mt-0.5 text-[0.9375rem]">
            Share your specifications with our coordination team.
          </p>
        </div>

        <Button variant="primary" size="lg" onClick={() => openEnquiryModal(service.enquiryLabel)}>
          {service.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
