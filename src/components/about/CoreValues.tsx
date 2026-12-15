import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { coreValues } from "@/data/company";

export function CoreValues() {
  const hasDraft = coreValues.some((value) => value.status !== "approved");

  return (
    <section
      aria-labelledby="core-values-heading"
      className="border-border bg-offwhite-deep text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <SectionLabel label="04 / OPERATING PRINCIPLES" surface="light" />
            <h2 id="core-values-heading" className="type-section text-forest">
              Standards that guide every engagement.
            </h2>
          </div>

          <p className="text-muted text-[0.95rem] leading-relaxed lg:col-span-5">
            {hasDraft
              ? "Proposed operational principles structured for client review and final brand approval."
              : "Confirmed corporate principles upheld across all Modern-Arc divisions."}
          </p>
        </div>

        <div className="border-border grid grid-cols-1 border-t border-l md:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, idx) => (
            <Reveal
              key={value.index}
              delay={idx * 0.04}
              className="border-border flex flex-col justify-between gap-6 border-r border-b bg-white p-7 sm:p-8"
            >
              <div className="border-border flex items-center justify-between border-b pb-4">
                <span className="text-bronze font-mono text-[0.8125rem] tabular-nums">
                  {value.index}
                </span>
                {value.status !== "approved" && (
                  <span className="text-muted font-mono text-[0.6875rem] uppercase">Proposed</span>
                )}
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-forest text-[1.375rem] font-medium tracking-[-0.015em]">
                  {value.title}
                </h3>
                <p className="text-muted text-[0.9375rem] leading-relaxed">{value.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
