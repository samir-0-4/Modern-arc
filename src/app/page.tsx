import { ContactSection } from "@/components/contact/ContactSection";
import { BusinessVerticals } from "@/components/home/BusinessVerticals";
import { ClientShowcase } from "@/components/home/ClientShowcase";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { Hero } from "@/components/home/Hero";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <BusinessVerticals />
      <WhyChooseUs />
      <ClientShowcase />
      <ContactSection />
    </>
  );
}
