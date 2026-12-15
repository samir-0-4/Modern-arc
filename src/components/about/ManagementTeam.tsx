import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getVisibleManagementTeam } from "@/data/leadership";
import { withBasePath } from "@/lib/utils";

export function ManagementTeam() {
  const members = getVisibleManagementTeam();

  // Hide completely when the company has not supplied verified management details.
  if (members.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="management-team-heading"
      className="border-border bg-offwhite text-charcoal border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="space-y-4 pb-10">
          <SectionLabel label="07 / MANAGEMENT TEAM" surface="light" />
          <h2 id="management-team-heading" className="type-section text-forest">
            Operational leadership.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article key={member.id} className="border-border border bg-white">
              {member.photo && (
                <div className="border-border relative aspect-[4/5] w-full overflow-hidden border-b">
                  <Image
                    src={withBasePath(member.photo.src)}
                    alt={member.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="space-y-2 p-6">
                <p className="text-bronze font-mono text-[0.72rem] tracking-[0.06em] uppercase">
                  {member.designation}
                </p>
                <h3 className="font-display text-forest text-[1.25rem] font-medium">
                  {member.name}
                </h3>
                <p className="text-muted text-[0.9rem] leading-relaxed">{member.background}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
