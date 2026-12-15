import Image from "next/image";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";
import { withBasePath } from "@/lib/utils";

export function CompanyIntro() {
  return (
    <section
      id="who-we-are"
      aria-labelledby="company-intro-heading"
      className="bg-offwhite text-charcoal py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ImageReveal>
              <figure className="border-border border bg-white">
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={withBasePath("/images/company/intro-operations.webp")}
                    alt="Site coordinators wearing safety helmets walking across a modern industrial operations facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="border-border text-muted border-t px-4 py-3 font-mono text-[0.72rem] tracking-[0.04em] uppercase">
                  Coordinated workforce &amp; facility operations
                </figcaption>
              </figure>
            </ImageReveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="border-border space-y-6 border-t pt-7 lg:pt-8">
              <SectionLabel label="01 / WHO WE ARE" surface="light" />

              <h2 id="company-intro-heading" className="type-section text-forest">
                {company.introHeadline}
              </h2>

              <div className="text-muted space-y-4 text-[1.0625rem] leading-relaxed">
                {company.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="border-border grid grid-cols-1 gap-6 border-y py-6 sm:grid-cols-2">
                <div>
                  <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                    Primary Business Vertical
                  </p>
                  <p className="font-display text-forest mt-1.5 text-[1.125rem] font-medium">
                    Manpower Supply
                  </p>
                  <p className="text-muted mt-1 text-[0.9rem] leading-relaxed">
                    Skilled &amp; unskilled deployment across temporary and contractual engagements.
                  </p>
                </div>

                <div>
                  <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                    Integrated Capabilities
                  </p>
                  <p className="font-display text-forest mt-1.5 text-[1.125rem] font-medium">
                    Four Supporting Divisions
                  </p>
                  <p className="text-muted mt-1 text-[0.9rem] leading-relaxed">
                    Logistics, commercial trading, contracting support, and transportation.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <ArrowLink href="/about" surface="light">
                  Learn About Us
                </ArrowLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
