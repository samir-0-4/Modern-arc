"use client";

import { useEnquiry } from "@/components/contact/EnquiryContext";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { advantages } from "@/data/company";

export function CompanyStrengths() {
  const { openEnquiryModal } = useEnquiry();

  return (
    <section
      aria-labelledby="company-strengths-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <SectionLabel label="OPERATIONAL COMMITMENT" surface="light" />
            <h2 id="company-strengths-heading" className="type-section text-forest">
              Prepared for industrial reality.
            </h2>
            <p className="text-muted text-[1rem] leading-relaxed">
              Every Modern-Arc division is structured around direct accountability, consistent site
              coordination, and responsive commercial communication.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => openEnquiryModal("Manpower Supply")}
              >
                Partner With Modern-Arc
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-border border-border divide-y border-y" role="list">
              {advantages.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="text-bronze font-mono text-[0.8125rem] tabular-nums sm:col-span-2">
                    {item.index}
                  </span>
                  <div className="space-y-1 sm:col-span-10">
                    <h3 className="font-display text-forest text-[1.125rem] font-medium">
                      {item.title}
                    </h3>
                    <p className="text-muted text-[0.9rem] leading-relaxed">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
