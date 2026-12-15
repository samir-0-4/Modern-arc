import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { ContactAssistant } from "@/components/contact/ContactAssistant";
import { EnquiryProvider } from "@/components/contact/EnquiryContext";
import { EnquiryModal } from "@/components/contact/EnquiryModal";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { company } from "@/data/company";
import { getEnquiryProviderStatus } from "@/lib/enquiry-provider";
import { getSiteUrl, withBasePath } from "@/lib/utils";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "../fonts/manrope-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/manrope-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/manrope-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = localFont({
  src: [
    { path: "../fonts/dm-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/dm-sans-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const viewport: Viewport = {
  themeColor: "#14231F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3000"),
  ...(siteUrl ? { alternates: { canonical: "./" } } : {}),
  title: {
    default: "Modern-Arc | Manpower, Logistics & Business Solutions",
    template: "%s",
  },
  description:
    "Modern-Arc provides reliable manpower supply, logistics, commercial trading, contracting, and transportation solutions for corporate and industrial organisations.",
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "Modern-Arc",
    title: "Modern-Arc | Manpower, Logistics & Business Solutions",
    description:
      "Delivering dependable manpower supply, logistics, trading, contracting, and transportation capabilities.",
    images: [
      {
        url: withBasePath("/images/hero/home-hero.webp"),
        width: 1600,
        height: 1200,
        alt: "Modern-Arc industrial and workforce operations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern-Arc | Manpower, Logistics & Business Solutions",
    description:
      "Delivering reliable manpower, trading, logistics, contracting and transportation solutions.",
    images: [withBasePath("/images/hero/home-hero.webp")],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { configured: isFormConfigured } = getEnquiryProviderStatus();

  const sameAs = [
    company.socialLinks.linkedin,
    company.socialLinks.instagram,
    company.socialLinks.facebook,
  ].filter(Boolean);

  const organizationSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(company.contact.email ? { email: company.contact.email } : {}),
    ...(company.contact.phone ? { telephone: company.contact.phone } : {}),
    ...(company.contact.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: company.contact.address,
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <EnquiryProvider isFormConfigured={isFormConfigured}>
          <SmoothScroll />
          <Header />
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
          <ContactAssistant />
          <EnquiryModal />
        </EnquiryProvider>
      </body>
    </html>
  );
}
