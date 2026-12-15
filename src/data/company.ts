import type {
  AdvantageItem,
  CompanyConfig,
  CompanyMilestone,
  CoreValue,
  OrganisationUnit,
} from "@/types";

export const company: CompanyConfig = {
  name: "Modern-Arc",
  legalName: "Modern-Arc",
  tagline: "People. Operations. Possibilities.",
  establishedYear: null,
  description:
    "Modern-Arc delivers structured manpower supply, logistics, trading, contracting, and transportation solutions built for industrial and commercial reliability.",
  heroHeadline: "The workforce behind a world in motion.",
  heroSubheadline:
    "Delivering reliable manpower, trading, logistics, contracting and transportation solutions to support diverse business requirements.",
  introHeadline: "More than a service provider. Your operational partner.",
  introParagraphs: [
    "Modern-Arc is structured around a single operational priority: providing commercial and industrial organisations with dependable workforce capacity alongside integrated project support.",
    "With manpower supply as our primary business vertical, we support clients through disciplined recruitment, workforce deployment, and operational coordination—backed by complementary capabilities across logistics, trading, contracting, and commercial transportation.",
  ],
  aboutHeroHeadline: "Built on people. Driven by purpose.",
  aboutStoryParagraphs: [
    "Modern-Arc was established to give corporate procurement teams, contractors, and industrial operators a single, accountable partner across essential day-to-day operational requirements.",
    "At the core of our organisation is manpower supply—connecting businesses with skilled and unskilled personnel across temporary and contractual engagements. Around that foundation, Modern-Arc integrates logistics coordination, business-to-business trading, contract execution, and commercial transportation so client operations stay coordinated from mobilisation to delivery.",
  ],
  vision: {
    statement:
      "To be the trusted operational partner for industrial and commercial enterprises, recognised for dependable workforce capability and disciplined service execution across every division.",
    status: "draft",
  },
  mission: {
    statement:
      "To supply capable personnel, coordinated logistics, reliable procurement, contracting support, and responsive transportation that keep client operations running safely and on schedule.",
    status: "draft",
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() || "",
    location: process.env.NEXT_PUBLIC_OFFICE_LOCATION?.trim() || "",
    mapsUrl: process.env.NEXT_PUBLIC_MAPS_URL?.trim() || "",
    mapsEmbedUrl: process.env.NEXT_PUBLIC_MAPS_EMBED_URL?.trim() || "",
  },
  socialLinks: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN?.trim() || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM?.trim() || "",
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK?.trim() || "",
  },
};

export const advantages: AdvantageItem[] = [
  {
    index: "01",
    title: "Skilled and unskilled workforce availability",
    description:
      "Structured access to trade-capable technicians and general operational personnel suited to varied project environments and shift schedules.",
  },
  {
    index: "02",
    title: "Reliable service delivery",
    description:
      "Consistent attendance, clear deployment coordination, and responsive field communication designed to prevent operational bottlenecks.",
  },
  {
    index: "03",
    title: "Professional business operations",
    description:
      "Transparent commercial terms, organised onboarding documentation, and direct accountability from initial enquiry through contract completion.",
  },
  {
    index: "04",
    title: "Integrated service capabilities",
    description:
      "Seamless alignment between manpower supply, material logistics, procurement, contracting support, and transportation under one roof.",
  },
  {
    index: "05",
    title: "Customer-focused approach",
    description:
      "Flexible deployment models—temporary or contractual—adapted to each client organisation's site conditions and timelines.",
  },
];

export const coreValues: CoreValue[] = [
  {
    index: "01",
    title: "Integrity",
    description:
      "Honest commercial commitments, clear contractual terms, and straightforward communication with clients and personnel alike.",
    status: "draft",
  },
  {
    index: "02",
    title: "Reliability",
    description:
      "Delivering the right workforce, materials, and transport capacity when operations depend on steady execution.",
    status: "draft",
  },
  {
    index: "03",
    title: "Professionalism",
    description:
      "Disciplined administrative processes, safety-conscious site coordination, and respectful workplace conduct.",
    status: "draft",
  },
  {
    index: "04",
    title: "Accountability",
    description:
      "Taking ownership across every operational stage, from workforce mobilisation and compliance checks to scheduled deliveries.",
    status: "draft",
  },
  {
    index: "05",
    title: "Commitment to quality",
    description:
      "Maintaining thorough screening, consistent supervision, and clear operational standards across all five divisions.",
    status: "draft",
  },
  {
    index: "06",
    title: "Customer focus",
    description:
      "Listening closely to procurement, HR, and project managers to structure practical, responsive operational support.",
    status: "draft",
  },
];

// Leave empty until verified historical milestones are supplied by the client.
export const milestones: CompanyMilestone[] = [];

export const organisationStructure: OrganisationUnit = {
  code: "DIR-00",
  title: "Executive Leadership & Governance",
  scope: "Strategic oversight, commercial governance, and key client partnerships",
  children: [
    {
      code: "OPS-01",
      title: "Workforce & Operations Coordination",
      scope: "Central scheduling, onboarding compliance, client liaison, and quality control",
      children: [
        {
          code: "DIV-01",
          title: "Manpower Supply (Primary Division)",
          scope: "Recruitment, skilled & unskilled deployment, temporary and contractual staffing",
        },
        {
          code: "DIV-02",
          title: "Logistics",
          scope: "Supply chain coordination, material handling, and distribution support",
        },
        {
          code: "DIV-03",
          title: "Trading",
          scope: "General trading, product sourcing, B2B supply, and procurement support",
        },
        {
          code: "DIV-04",
          title: "Contracting",
          scope: "Contract-based services, project support, and labour contracting solutions",
        },
        {
          code: "DIV-05",
          title: "Transportation",
          scope: "Commercial transportation, goods movement, and fleet coordination",
        },
      ],
    },
  ],
};
