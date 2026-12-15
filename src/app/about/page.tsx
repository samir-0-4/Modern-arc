import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { CompanyStory } from "@/components/about/CompanyStory";
import { CompanyStrengths } from "@/components/about/CompanyStrengths";
import { CompanyTimeline } from "@/components/about/CompanyTimeline";
import { CoreValues } from "@/components/about/CoreValues";
import { FounderProfile } from "@/components/about/FounderProfile";
import { ManagementTeam } from "@/components/about/ManagementTeam";
import { OrganisationStructure } from "@/components/about/OrganisationStructure";
import { VisionMission } from "@/components/about/VisionMission";
import { getSiteUrl, withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Our Company | Modern-Arc",
  description:
    "Learn about Modern-Arc's organisation structure, operational philosophy, core principles, and multi-vertical service divisions led by Manpower Supply.",
  openGraph: {
    title: "About Our Company | Modern-Arc",
    description:
      "Built on people. Driven by purpose. Discover how Modern-Arc supports industrial and corporate operations.",
    images: [
      {
        url: withBasePath("/images/hero/about-hero.webp"),
        width: 1600,
        height: 900,
        alt: "Modern-Arc corporate architecture",
      },
    ],
  },
};

export default function AboutPage() {
  const siteUrl = getSiteUrl();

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
        name: "About Our Company",
        ...(siteUrl ? { item: `${siteUrl}/about` } : {}),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <AboutHero />
      <CompanyStory />
      <CompanyTimeline />
      <VisionMission />
      <CoreValues />
      <OrganisationStructure />
      <FounderProfile />
      <ManagementTeam />
      <CompanyStrengths />
    </>
  );
}
