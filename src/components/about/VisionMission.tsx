import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";

export function VisionMission() {
  const hasDraftStatements =
    company.vision.status !== "approved" || company.mission.status !== "approved";

  return (
    <section
      aria-labelledby="vision-mission-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col gap-4 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <SectionLabel label="03 / PURPOSE & DIRECTION" surface="light" />
            <h2 id="vision-mission-heading" className="type-section text-forest">
              Guiding direction.
            </h2>
          </div>

          {hasDraftStatements && (
            <p className="text-muted font-mono text-[0.72rem]">
              Proposed statements prepared for formal client confirmation.
            </p>
          )}
        </div>

        <Reveal>
          <div className="border-border grid grid-cols-1 border lg:grid-cols-2">
            <div className="bg-forest text-offwhite flex flex-col justify-between gap-8 p-8 sm:p-10 lg:p-12">
              <div className="space-y-4">
                <p className="text-gold font-mono text-[0.75rem] tracking-[0.08em] uppercase">
                  01 — Vision
                </p>
                <h3 className="font-display text-offwhite text-[clamp(1.75rem,2.6vw,2.375rem)] font-medium tracking-[-0.02em]">
                  Long-term industrial stewardship.
                </h3>
              </div>

              <p className="border-border-dark text-steel border-t pt-6 text-[1.0625rem] leading-relaxed">
                {company.vision.statement}
              </p>
            </div>

            <div className="border-border text-charcoal flex flex-col justify-between gap-8 border-t bg-white p-8 sm:p-10 lg:border-t-0 lg:border-l lg:p-12">
              <div className="space-y-4">
                <p className="text-bronze font-mono text-[0.75rem] tracking-[0.08em] uppercase">
                  02 — Mission
                </p>
                <h3 className="font-display text-forest text-[clamp(1.75rem,2.6vw,2.375rem)] font-medium tracking-[-0.02em]">
                  Practical execution every day.
                </h3>
              </div>

              <p className="border-border text-muted border-t pt-6 text-[1.0625rem] leading-relaxed">
                {company.mission.statement}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
