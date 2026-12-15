import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getVisibleClients } from "@/data/clients";
import { withBasePath } from "@/lib/utils";

export function ClientShowcase() {
  const { items, isPreviewOnly } = getVisibleClients();

  return (
    <section
      id="associations-preview"
      aria-labelledby="client-showcase-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <SectionLabel label="04 / OUR BUSINESS ASSOCIATIONS" surface="light" />
            <h2 id="client-showcase-heading" className="type-section text-forest">
              Built on trusted relationships.
            </h2>
          </div>

          <ArrowLink href="/services#associations" surface="light">
            Explore Our Associations
          </ArrowLink>
        </div>

        {items.length > 0 ? (
          <div className="space-y-4">
            {isPreviewOnly && (
              <p className="border-bronze/40 bg-offwhite-deep text-bronze border px-4 py-2.5 font-mono text-[0.75rem]">
                DEVELOPMENT PREVIEW — Sample optical logo grid shown for layout verification;
                unapproved slots are automatically hidden in production builds.
              </p>
            )}

            <div className="border-border grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-4">
              {items.map((client) => (
                <div
                  key={client.id}
                  className="group border-border hover:bg-offwhite flex min-h-[9.5rem] flex-col items-center justify-center gap-3 border-r border-b bg-white p-6 transition-colors duration-200"
                >
                  <Image
                    src={withBasePath(client.logo)}
                    alt={client.name}
                    width={client.logoWidth}
                    height={client.logoHeight}
                    className="h-10 w-auto object-contain opacity-80 grayscale transition-[filter,opacity] duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                  <span className="text-muted text-center font-mono text-[0.7rem]">
                    {client.industry}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="border-border grid grid-cols-1 gap-6 border bg-white p-7 sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-8">
              <p className="text-bronze font-mono text-[0.75rem] tracking-[0.06em] uppercase">
                Verified Client Associations
              </p>
              <p className="text-charcoal text-[1rem] leading-relaxed">
                Approved partner logos and project scope credentials are published exclusively with
                client authorisation. Procurement teams may request verified business references
                directly alongside capability proposals.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <ArrowLink href="/#contact" surface="light">
                Request References
              </ArrowLink>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
