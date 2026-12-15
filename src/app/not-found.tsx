import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function NotFound() {
  return (
    <section className="bg-offwhite py-24 lg:py-36">
      <Container>
        <div className="border-border grid grid-cols-1 gap-10 border-t pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel label="ERROR 404 / PAGE NOT FOUND" surface="light" />
          </div>
          <div className="space-y-6 lg:col-span-8">
            <h1 className="type-page text-forest">The requested page could not be located.</h1>
            <p className="text-muted max-w-xl text-[1.0625rem] leading-relaxed">
              The address may have moved or is no longer active. Return to the Modern-Arc homepage
              or inspect our five core business verticals directly.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/" variant="primary" size="lg">
                Return to Home
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
