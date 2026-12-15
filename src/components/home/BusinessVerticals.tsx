import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";
import { withBasePath } from "@/lib/utils";

export function BusinessVerticals() {
  const primaryService = services.find((item) => item.isPrimary) ?? services[0]!;
  const secondaryServices = services.filter((item) => item.id !== primaryService.id);

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end lg:pb-14">
          <div className="space-y-4 lg:col-span-7">
            <SectionLabel label="02 / OUR CAPABILITIES" surface="light" />
            <h2 id="capabilities-heading" className="type-section text-forest">
              Five capabilities. One reliable partner.
            </h2>
          </div>

          <p className="text-muted text-[1rem] leading-relaxed lg:col-span-5">
            Manpower supply anchors our operations, supported by four specialised divisions that
            coordinate materials, procurement, contracting, and freight under unified management.
          </p>
        </div>

        {/* Featured Primary Vertical: Manpower Supply (~2x visual footprint) */}
        <Reveal>
          <Link
            href={`/services#${primaryService.id}`}
            className="group border-border bg-forest text-offwhite hover:border-gold grid grid-cols-1 border transition-colors duration-300 lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
              <Image
                src={withBasePath(primaryService.image.src)}
                alt={primaryService.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="bg-forest/15 pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
              />
            </div>

            <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div className="space-y-5">
                <div className="border-border-dark flex items-center justify-between border-b pb-4">
                  <span className="text-gold font-mono text-[0.75rem] tracking-[0.08em] uppercase tabular-nums">
                    {primaryService.index} / PRIMARY DIVISION
                  </span>
                  <span className="text-steel font-mono text-[0.7rem] tracking-[0.06em] uppercase">
                    Core Vertical
                  </span>
                </div>

                <h3 className="font-display text-offwhite text-[clamp(1.75rem,2.7vw,2.625rem)] leading-tight font-medium tracking-[-0.02em]">
                  {primaryService.name}
                </h3>

                <p className="text-steel text-[1rem] leading-relaxed">{primaryService.summary}</p>

                <ul
                  className="border-border-dark text-offwhite/90 grid grid-cols-1 gap-2 border-t pt-4 text-[0.875rem] sm:grid-cols-2 lg:grid-cols-1"
                  role="list"
                >
                  {primaryService.capabilities.slice(0, 4).map((capability, idx) => (
                    <li key={idx} className="flex items-baseline gap-2.5">
                      <span className="text-gold font-mono text-[0.72rem] tabular-nums">—</span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-border-dark flex items-center justify-between border-t pt-5">
                <span className="text-offwhite group-hover:text-gold font-sans text-[0.9375rem] font-medium transition-colors">
                  Explore {primaryService.name}
                </span>
                <ArrowRight
                  className="text-gold h-5 w-5 transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Secondary Divisions: Editorial 2-column architectural grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
          {secondaryServices.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.05}>
              <Link
                href={`/services#${service.id}`}
                className="group border-border hover:border-forest flex h-full flex-col border bg-white transition-colors duration-200"
              >
                <div className="border-border relative aspect-[16/10] w-full overflow-hidden border-b">
                  <Image
                    src={withBasePath(service.image.src)}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="bg-forest/10 pointer-events-none absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-bronze shrink-0 font-mono text-[0.75rem] tracking-[0.08em] whitespace-nowrap uppercase tabular-nums">
                        {service.index} / DIVISION
                      </span>
                      <span className="text-muted font-mono text-[0.72rem]">
                        {service.shortTitle}
                      </span>
                    </div>

                    <h3 className="font-display text-forest group-hover:text-bronze text-[1.5rem] font-medium tracking-[-0.015em] transition-colors">
                      {service.name}
                    </h3>

                    <p className="text-muted text-[0.95rem] leading-relaxed">{service.summary}</p>
                  </div>

                  <div className="border-border flex items-center justify-between border-t pt-4">
                    <span className="text-forest font-sans text-[0.875rem] font-medium">
                      View capabilities
                    </span>
                    <ArrowRight
                      className="text-forest group-hover:text-bronze h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
