import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <section className="bg-offwhite min-h-[60vh] py-24">
      <Container>
        <div className="max-w-xl space-y-4">
          <div className="bg-border h-3 w-36 animate-pulse" />
          <div className="bg-border h-12 w-full animate-pulse" />
          <div className="bg-border h-5 w-4/5 animate-pulse" />
        </div>
      </Container>
    </section>
  );
}
