import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { milestones } from "@/data/company";

export function CompanyTimeline() {
  const verified = milestones.filter((item) => item.isApproved);

  // Do not invent or render unverified historical milestones.
  if (verified.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="timeline-heading"
      className="border-border bg-offwhite-deep text-charcoal border-t py-16 sm:py-20"
    >
      <Container>
        <div className="space-y-4 pb-10">
          <SectionLabel label="MILESTONES" surface="light" />
          <h2 id="timeline-heading" className="type-section text-forest">
            Verified company progression.
          </h2>
        </div>

        <ol className="divide-border border-border divide-y border-y">
          {verified.map((item) => (
            <li
              key={`${item.year}-${item.title}`}
              className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12"
            >
              <div className="text-bronze font-mono text-[1rem] font-medium tabular-nums sm:col-span-3">
                {item.year}
              </div>
              <div className="space-y-1.5 sm:col-span-9">
                <h3 className="font-display text-forest text-[1.25rem] font-medium">
                  {item.title}
                </h3>
                <p className="text-muted text-[0.95rem] leading-relaxed">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
