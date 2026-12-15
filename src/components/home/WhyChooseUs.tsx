import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { advantages } from "@/data/company";
import { withBasePath } from "@/lib/utils";

export function WhyChooseUs() {
  return (
    <section
      id="why-modern-arc"
      aria-labelledby="advantage-heading"
      className="border-border-dark bg-forest text-offwhite border-t py-16 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-7 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionLabel label="03 / THE MODERN-ARC ADVANTAGE" surface="dark" />
            <h2 id="advantage-heading" className="type-section text-offwhite">
              Reliability is built into everything we do.
            </h2>
            <p className="text-steel max-w-md text-[1rem] leading-relaxed">
              Clients rely on Modern-Arc for steady coordination, realistic commitments, and
              accountable execution across workforce mobilisation and operational support.
            </p>

            <figure className="border-border-dark bg-forest-elevated overflow-hidden border">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={withBasePath("/images/company/advantage-operations.webp")}
                  alt="Operations supervision desk overlooking an illuminated industrial loading bay"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <ol className="divide-border-dark border-border-dark divide-y border-y">
              {advantages.map((item, idx) => (
                <li key={item.index}>
                  <Reveal
                    delay={idx * 0.04}
                    className="group hover:bg-forest-elevated/60 grid grid-cols-1 gap-3 py-6 transition-colors duration-200 sm:grid-cols-12 sm:gap-6 sm:px-4 sm:py-7"
                  >
                    <div className="sm:col-span-2">
                      <span className="text-gold font-mono text-[0.875rem] tracking-[0.06em] tabular-nums">
                        {item.index}
                      </span>
                    </div>

                    <div className="space-y-2 sm:col-span-10">
                      <h3 className="font-display text-offwhite group-hover:text-gold text-[1.25rem] font-medium tracking-[-0.015em] transition-colors sm:text-[1.375rem]">
                        {item.title}
                      </h3>
                      <p className="text-steel text-[0.95rem] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
