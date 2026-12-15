import type { ServiceDivision } from "@/types";

export const services: ServiceDivision[] = [
  {
    id: "manpower",
    index: "01",
    name: "Manpower Supply",
    enquiryLabel: "Manpower Supply",
    shortTitle: "Workforce deployment & labour management",
    isPrimary: true,
    summary:
      "Our core division delivering vetted skilled and unskilled personnel across temporary, project-based, and long-term contractual operations.",
    overview:
      "Manpower supply is the cornerstone of Modern-Arc. We partner with corporate organisations, contractors, and industrial operators to recruit, mobilise, and manage dependable teams tailored to real site schedules and operational standards.",
    operationalFocus:
      "Whether supporting short-term operational peaks or multi-phase contractual deployments, our coordination team maintains structured screening, clear onboarding documentation, and attentive site follow-up.",
    capabilities: [
      "Skilled manpower supply across operational and technical functions",
      "Unskilled manpower supply for industrial, warehouse, and site operations",
      "End-to-end workforce recruitment and candidate vetting",
      "Structured workforce deployment and mobilisation coordination",
      "Industry-aligned labour supply supporting diverse operational environments",
      "Ongoing workforce management and attendance oversight where applicable",
      "Temporary manpower requirements for peak workloads and shut-downs",
      "Contractual manpower requirements for sustained multi-month engagements",
    ],
    capabilityGroups: [
      {
        title: "Workforce Categories",
        items: [
          "Skilled operational and technical trades",
          "Unskilled general labour and facility support",
          "Multi-industry workforce deployment",
        ],
      },
      {
        title: "Lifecycle & Coordination",
        items: [
          "Targeted recruitment and readiness screening",
          "Scheduled mobilisation and site briefing",
          "Active workforce coordination and administrative support",
        ],
      },
      {
        title: "Engagement Structures",
        items: [
          "Temporary short-duration staffing cover",
          "Long-term contractual manpower supply",
          "Scalable crew sizing for project phases",
        ],
      },
    ],
    engagementModels: ["Temporary Deployment", "Contractual Supply", "Managed Workforce Support"],
    ctaLabel: "Discuss Your Workforce Requirements",
    image: {
      src: "/images/services/manpower-primary.webp",
      alt: "Industrial safety helmets and coordinated facility workforce in a modern industrial interior",
      width: 1600,
      height: 1066,
      caption: "Primary Division — Workforce Mobilisation & Site Coordination",
    },
    secondaryImage: {
      src: "/images/services/manpower-coordination.webp",
      alt: "Industrial supervisors reviewing operational schedules inside a structured facility",
      width: 1400,
      height: 933,
      caption: "Structured onboarding, safety readiness, and shift continuity",
    },
  },
  {
    id: "logistics",
    index: "02",
    name: "Logistics",
    enquiryLabel: "Logistics",
    shortTitle: "Supply chain & distribution coordination",
    isPrimary: false,
    summary:
      "Coordinated warehouse support, material handling, and structured distribution solutions that keep commercial inventory moving cleanly.",
    overview:
      "Modern-Arc's logistics division connects facility staffing, inventory movement, and dispatch schedules to eliminate friction across inbound receiving and outbound distribution.",
    operationalFocus:
      "Built to operate alongside our manpower and transportation teams, our logistics support helps industrial and commercial clients maintain orderly material flow and predictable turnaround times.",
    capabilities: [
      "Dedicated logistics support for industrial and commercial facilities",
      "End-to-end supply chain coordination and scheduling",
      "Disciplined material handling, staging, and pallet preparation",
      "Distribution support aligned with client dispatch calendars",
      "Integrated business logistics solutions tailored to operational volume",
    ],
    ctaLabel: "Discuss Your Logistics Requirements",
    image: {
      src: "/images/services/logistics.webp",
      alt: "High-bay industrial distribution warehouse with organised pallet racking and clean floor lanes",
      width: 1400,
      height: 1050,
      caption: "Division 02 — Material Handling & Distribution Support",
    },
  },
  {
    id: "trading",
    index: "03",
    name: "Trading",
    enquiryLabel: "Trading",
    shortTitle: "Commercial sourcing & B2B supply",
    isPrimary: false,
    summary:
      "Business-to-business trading, product sourcing, and dependable commercial supply calibrated for corporate procurement teams.",
    overview:
      "Our trading division supports procurement departments and industrial contractors with structured sourcing, reliable vendor coordination, and steady supply continuity.",
    operationalFocus:
      "We approach commercial trading with clear specification matching, transparent lead-time communication, and integrated delivery coordination.",
    capabilities: [
      "General trading across approved commercial requirements",
      "Targeted product sourcing matched to buyer specifications",
      "Coordinated supply and distribution to project or warehouse sites",
      "Responsive procurement support for ongoing operational needs",
      "Structured business-to-business trading relationships",
    ],
    ctaLabel: "Discuss Your Trading Requirements",
    image: {
      src: "/images/services/trading.webp",
      alt: "Commercial industrial procurement staging area with crated industrial supplies",
      width: 1400,
      height: 1050,
      caption: "Division 03 — B2B Sourcing & Commercial Procurement",
    },
  },
  {
    id: "contracting",
    index: "04",
    name: "Contracting",
    enquiryLabel: "Contracting",
    shortTitle: "Project execution & labour contracting",
    isPrimary: false,
    summary:
      "Disciplined contract-based execution and project support backed by organised site labour and practical operational oversight.",
    overview:
      "Modern-Arc delivers dependable contract-based services for organisations requiring structured execution teams and clear milestone accountability.",
    operationalFocus:
      "Combining organised labour contracting with practical project supervision, we help primary contractors and corporate operators keep work packages progressing smoothly.",
    capabilities: [
      "Structured contract-based services for commercial and industrial clients",
      "Dedicated project support integrated with client site teams",
      "Organised labour contracting for scheduled work packages",
      "Practical operational contracting solutions tailored to site scope",
      "Coordinated field reporting and completion follow-through",
    ],
    ctaLabel: "Discuss Your Project Requirements",
    image: {
      src: "/images/services/contracting.webp",
      alt: "Architectural steel framework and industrial contracting structure in clear natural light",
      width: 1400,
      height: 1050,
      caption: "Division 04 — Contract Execution & Site Project Support",
    },
  },
  {
    id: "transportation",
    index: "05",
    name: "Transportation",
    enquiryLabel: "Transportation",
    shortTitle: "Commercial freight & goods movement",
    isPrimary: false,
    summary:
      "Responsive commercial transportation and coordinated goods movement connecting ports, warehouses, and project sites.",
    overview:
      "Our transportation division provides practical, dependable freight and commercial movement capabilities designed to link seamlessly with warehousing and site operations.",
    operationalFocus:
      "From scheduled route planning to coordinated loading and unloading windows, our focus stays on punctual arrival and cargo integrity.",
    capabilities: [
      "Scalable transportation solutions for commercial and industrial cargo",
      "Dedicated commercial transportation across recurring or ad-hoc routes",
      "Safe, coordinated goods movement between facilities and project sites",
      "Centralised transportation coordination and dispatch scheduling",
      "Integrated logistics transportation support aligned with warehouse teams",
    ],
    ctaLabel: "Discuss Your Transportation Requirements",
    image: {
      src: "/images/services/transportation.webp",
      alt: "Commercial freight trucks positioned at an architectural industrial loading bay",
      width: 1400,
      height: 1050,
      caption: "Division 05 — Commercial Freight & Route Coordination",
    },
  },
];

export function getServiceById(id: string): ServiceDivision | undefined {
  return services.find((service) => service.id === id);
}
