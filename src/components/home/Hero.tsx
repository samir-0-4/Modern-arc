import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { withBasePath } from "@/lib/utils";

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="bg-forest text-offwhite relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-7 lg:col-span-7 lg:pb-4">
            <SectionLabel label={company.tagline} surface="dark" />

            <TextReveal
              as="h1"
              triggerOnLoad
              lines={["The workforce behind", "a world in motion."]}
              className="type-hero text-offwhite"
            />
            <span id="home-hero-heading" className="sr-only">
              {company.heroHeadline}
            </span>

            <div className="border-border-dark max-w-xl space-y-6 border-t pt-6">
              <p className="text-steel text-[1.0625rem] leading-relaxed sm:text-[1.125rem]">
                {company.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Button href="/services" variant="dark" size="lg">
                  Explore Our Services
                </Button>
                <Button href="/#contact" variant="ghost-light" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>

            <div className="border-border-dark flex flex-wrap items-center justify-between gap-4 border-t pt-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services#${service.id}`}
                    className="group text-steel hover:text-gold inline-flex items-baseline gap-1.5 text-[0.8125rem] transition-colors"
                  >
                    <span className="text-gold font-mono text-[0.72rem] tabular-nums">
                      {service.index}
                    </span>
                    <span>{service.name}</span>
                  </Link>
                ))}
              </div>

              <a
                href="#who-we-are"
                className="text-steel hover:text-gold inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.06em] uppercase transition-colors"
              >
                <span>Scroll</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ImageReveal triggerOnLoad delay={0.12}>
              <figure className="border-border-dark bg-forest-elevated relative border">
                <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[5/6]">
                  <Image
                    src={withBasePath("/images/hero/home-hero.webp")}
                    alt="Industrial technicians wearing safety helmets and high-visibility vests inspecting structural steel beams inside an engineering assembly bay"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="from-forest/45 pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
                  />
                </div>
                <figcaption className="border-border-dark text-steel flex items-center justify-between gap-4 border-t px-4 py-3 font-mono text-[0.72rem] tracking-[0.04em]">
                  <span>01 — PRIMARY VERTICAL: MANPOWER SUPPLY</span>
                  <span className="text-gold">05 DIVISIONS</span>
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
