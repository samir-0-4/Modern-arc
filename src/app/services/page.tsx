import type { Metadata } from "next";
import { ClientPortfolio } from "@/components/services/ClientPortfolio";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { ServicesCta } from "@/components/services/ServicesCta";
import { ServicesHero } from "@/components/services/ServicesHero";
import { getVisibleClients } from "@/data/clients";
import { services } from "@/data/services";
import { getSiteUrl, withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Services | Modern-Arc",
  description:
    "Explore Modern-Arc's five business divisions: Manpower Supply (our core vertical), Logistics, Trading, Contracting, and Commercial Transportation.",
  openGraph: {
    title: "Our Services | Modern-Arc",
    description:
      "Integrated business capabilities across Manpower Supply, Logistics, Trading, Contracting, and Transportation.",
    images: [
      {
        url: withBasePath("/images/hero/services-hero.webp"),
        width: 1600,
        height: 900,
        alt: "Modern-Arc integrated industrial capabilities",
      },
    ],
  },
};

export default function ServicesPage() {
  const { items: visibleClients, isPreviewOnly } = getVisibleClients();
  const siteUrl = getSiteUrl();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Modern-Arc Business Divisions",
    itemListElement: services.map((service, index) => ({
      "@type": "Service",
      position: index + 1,
      name: service.name,
      description: service.summary,
      provider: {
        "@type": "Organization",
        name: "Modern-Arc",
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        ...(siteUrl ? { item: `${siteUrl}/` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Services",
        ...(siteUrl ? { item: `${siteUrl}/services` } : {}),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([serviceSchema, breadcrumbSchema]),
        }}
      />
      <ServicesHero />
      <ServiceExplorer />
      <ClientPortfolio clients={visibleClients} isPreviewOnly={isPreviewOnly} />
      <ServicesCta />
    </>
  );
}
