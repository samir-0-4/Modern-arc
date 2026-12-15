import Image from "next/image";
import Link from "next/link";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";
import { withBasePath } from "@/lib/utils";

export function ServicesHero() {
  return (
    <section
      aria-labelledby="services-hero-heading"
      className="bg-offwhite text-charcoal pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16"
    >
      <Container>
        <div className="border-border grid grid-cols-1 gap-8 border-t pt-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <SectionLabel label="01 / SERVICES & CAPABILITIES" surface="light" />
            <TextReveal
              as="h1"
              triggerOnLoad
              lines={["Expertise that keeps", "business moving."]}
              className="type-page text-forest"
            />
            <span id="services-hero-heading" className="sr-only">
              Expertise that keeps business moving.
            </span>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="text-muted text-[1.0625rem] leading-relaxed">
              Explore our integrated capabilities across manpower, logistics, trading, contracting
              and transportation—structured around dependable day-to-day execution.
            </p>
            <nav aria-label="Service quick jump" className="flex flex-wrap gap-2">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`#${service.id}`}
                  className="border-border text-forest hover:border-forest inline-flex items-baseline gap-1.5 rounded-[var(--radius-button)] border bg-white px-3 py-1.5 text-[0.8125rem] font-medium transition-colors"
                >
                  <span className="text-bronze font-mono text-[0.7rem] tabular-nums">
                    {service.index}
                  </span>
                  <span>{service.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <ImageReveal triggerOnLoad delay={0.1} className="mt-10 lg:mt-12">
          <figure className="border-border border bg-white">
            <div className="relative aspect-[16/9] max-h-[30rem] w-full overflow-hidden">
              <Image
                src={withBasePath("/images/hero/services-hero.webp")}
                alt="Elevated view of an intermodal industrial freight and logistics container yard"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="border-border text-muted flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 font-mono text-[0.72rem] tracking-[0.04em] uppercase">
              <span>Integrated Industrial &amp; Commercial Divisions</span>
              <span>Illustrative Operations Visual</span>
            </figcaption>
          </figure>
        </ImageReveal>
      </Container>
    </section>
  );
}
