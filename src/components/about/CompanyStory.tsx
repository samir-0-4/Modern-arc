import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";
import { withBasePath } from "@/lib/utils";

export function CompanyStory() {
  return (
    <section
      aria-labelledby="company-story-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <Reveal className="space-y-6">
              <SectionLabel label="02 / ORGANISATIONAL BACKGROUND" surface="light" />
              <h2 id="company-story-heading" className="type-section text-forest">
                Structured around real operational accountability.
              </h2>

              <div className="text-muted space-y-4 text-[1.0625rem] leading-relaxed">
                {company.aboutStoryParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="border-border grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2">
                <div className="border-forest border-l-2 pl-4">
                  <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                    Core Foundation
                  </p>
                  <p className="font-display text-forest mt-1 text-[1.0625rem] font-medium">
                    Manpower Supply First
                  </p>
                  <p className="text-muted mt-1 text-[0.875rem] leading-relaxed">
                    Recruitment, vetting, and structured workforce mobilisation form our primary
                    operating engine.
                  </p>
                </div>

                <div className="border-border-strong border-l-2 pl-4">
                  <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                    Connected Execution
                  </p>
                  <p className="font-display text-forest mt-1 text-[1.0625rem] font-medium">
                    Integrated Support Verticals
                  </p>
                  <p className="text-muted mt-1 text-[0.875rem] leading-relaxed">
                    Logistics, trading, contracting, and transportation extend client capacity
                    without fragmenting accountability.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal>
              <figure className="border-border border bg-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={withBasePath("/images/company/about-story.webp")}
                    alt="Engineering planning desk with architectural drawings, protective hard hats, and precision tools"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="border-border text-muted border-t px-4 py-3 font-mono text-[0.72rem] tracking-[0.04em] uppercase">
                  Operational planning, safety preparation &amp; division coordination
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
