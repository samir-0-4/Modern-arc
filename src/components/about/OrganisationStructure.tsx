import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { organisationStructure } from "@/data/company";
import { cn } from "@/lib/utils";

export function OrganisationStructure() {
  const operationsHub = organisationStructure.children?.[0];
  const divisions = operationsHub?.children ?? [];

  return (
    <section
      aria-labelledby="org-structure-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <SectionLabel label="05 / ORGANISATIONAL FRAMEWORK" surface="light" />
            <h2 id="org-structure-heading" className="type-section text-forest">
              Coordinated governance across five divisions.
            </h2>
          </div>

          <p className="text-muted text-[0.98rem] leading-relaxed lg:col-span-5">
            Centralised operations oversight connects client procurement teams directly to our five
            specialised execution verticals.
          </p>
        </div>

        <div className="border-border space-y-0 border bg-white p-6 sm:p-8 lg:p-10">
          {/* Tier 1: Executive Governance */}
          <div className="border-forest bg-forest text-offwhite mx-auto max-w-xl border p-5 text-center">
            <p className="text-gold font-mono text-[0.7rem] tracking-[0.08em] uppercase tabular-nums">
              {organisationStructure.code}
            </p>
            <h3 className="font-display mt-1 text-[1.25rem] font-medium">
              {organisationStructure.title}
            </h3>
            <p className="text-steel mt-1.5 text-[0.875rem]">{organisationStructure.scope}</p>
          </div>

          {/* Structural Connector */}
          <div className="bg-border-strong mx-auto h-7 w-px" aria-hidden="true" />

          {/* Tier 2: Central Coordination */}
          {operationsHub && (
            <div className="border-border-strong bg-offwhite mx-auto max-w-2xl border p-5 text-center">
              <p className="text-bronze font-mono text-[0.7rem] tracking-[0.08em] uppercase tabular-nums">
                {operationsHub.code}
              </p>
              <h3 className="font-display text-forest mt-1 text-[1.1875rem] font-medium">
                {operationsHub.title}
              </h3>
              <p className="text-muted mt-1 text-[0.875rem]">{operationsHub.scope}</p>
            </div>
          )}

          {/* Structural Connector */}
          <div className="bg-border-strong mx-auto h-7 w-px" aria-hidden="true" />
          <div
            className="bg-border-strong mx-auto hidden h-px w-[81%] lg:block"
            aria-hidden="true"
          />

          {/* Tier 3: Operating Divisions */}
          <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-5 lg:pt-0">
            {divisions.map((division, idx) => {
              const isPrimary = idx === 0;
              return (
                <div key={division.code} className="flex flex-col">
                  <div
                    className="bg-border-strong mx-auto hidden h-6 w-px lg:block"
                    aria-hidden="true"
                  />
                  <div
                    className={cn(
                      "flex flex-1 flex-col justify-between gap-3 border p-5",
                      isPrimary
                        ? "border-forest bg-forest text-offwhite"
                        : "border-border bg-offwhite text-charcoal",
                    )}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          className={cn(
                            "font-mono text-[0.72rem] tracking-[0.06em] tabular-nums",
                            isPrimary ? "text-gold" : "text-bronze",
                          )}
                        >
                          {division.code}
                        </span>
                        {isPrimary && (
                          <span className="text-steel font-mono text-[0.625rem] uppercase">
                            Primary
                          </span>
                        )}
                      </div>

                      <h4
                        className={cn(
                          "font-display text-[1.0625rem] leading-snug font-medium",
                          isPrimary ? "text-offwhite" : "text-forest",
                        )}
                      >
                        {division.title}
                      </h4>
                    </div>

                    <p
                      className={cn(
                        "border-t pt-3 text-[0.8125rem] leading-relaxed",
                        isPrimary ? "border-border-dark text-steel" : "border-border text-muted",
                      )}
                    >
                      {division.scope}
                    </p>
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
