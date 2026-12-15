import Image from "next/image";
import { UserSquare2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getVisibleFounder } from "@/data/leadership";
import { withBasePath } from "@/lib/utils";

export function FounderProfile() {
  const { member, isPreviewOnly } = getVisibleFounder();

  // Strictly hidden on public production sites until verified founder details & photo are supplied.
  if (!member) {
    return null;
  }

  return (
    <section
      aria-labelledby="founder-profile-heading"
      className="border-border-dark bg-forest text-offwhite border-t py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="space-y-6 pb-8">
          <SectionLabel label="06 / LEADERSHIP" surface="dark" />
          {isPreviewOnly && (
            <p
              role="note"
              className="border-gold/40 bg-forest-elevated text-gold border px-4 py-3 font-mono text-[0.75rem]"
            >
              DEVELOPMENT PREVIEW — Founder section is hidden from public production until real
              executive photography and approved biographical copy are provided.
            </p>
          )}
        </div>

        <div className="border-border-dark bg-forest-elevated grid grid-cols-1 gap-10 border p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
          <div className="lg:col-span-5">
            {member.photo ? (
              <div className="border-border-dark relative aspect-[4/5] w-full overflow-hidden border">
                <Image
                  src={withBasePath(member.photo.src)}
                  alt={member.photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            ) : (
              <div className="border-border-dark-strong bg-forest flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 border border-dashed px-6 text-center">
                <UserSquare2
                  className="text-gold h-10 w-10"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
                <p className="text-steel font-mono text-[0.75rem] tracking-[0.06em] uppercase">
                  Authentic Founder Portrait Slot
                </p>
                <p className="text-steel/80 max-w-xs text-[0.8125rem]">
                  No AI-generated or placeholder portrait is substituted.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="border-border-dark space-y-2 border-b pb-5">
              <p className="text-gold font-mono text-[0.75rem] tracking-[0.08em] uppercase">
                {member.designation}
              </p>
              <h2
                id="founder-profile-heading"
                className="font-display text-offwhite text-[clamp(1.75rem,3vw,2.625rem)] font-medium tracking-[-0.02em]"
              >
                {member.name}
              </h2>
            </div>

            {member.message && (
              <blockquote className="border-gold font-display text-offwhite/95 border-l-2 pl-5 text-[1.25rem] leading-snug">
                &ldquo;{member.message}&rdquo;
              </blockquote>
            )}

            <div className="text-steel space-y-3 text-[0.98rem] leading-relaxed">
              <p>{member.background}</p>
              <p>
                <strong className="text-offwhite font-medium">Role: </strong>
                {member.roleInOrganisation}
              </p>
              <p>
                <strong className="text-offwhite font-medium">Experience: </strong>
                {member.experience}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
