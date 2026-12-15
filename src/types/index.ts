export type ApprovalStatus = "approved" | "draft" | "pending";

export type ServiceId = "manpower" | "logistics" | "trading" | "contracting" | "transportation";

export type EnquiryServiceOption =
  | "Manpower Supply"
  | "Logistics"
  | "Trading"
  | "Contracting"
  | "Transportation"
  | "Multiple Services"
  | "General Enquiry";

export interface ServiceCapabilityGroup {
  title: string;
  items: string[];
}

export interface ServiceDivision {
  id: ServiceId;
  index: string;
  name: string;
  enquiryLabel: EnquiryServiceOption;
  shortTitle: string;
  isPrimary: boolean;
  summary: string;
  overview: string;
  operationalFocus: string;
  capabilities: string[];
  capabilityGroups?: ServiceCapabilityGroup[];
  engagementModels?: string[];
  ctaLabel: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  description: string;
  industry: string;
  servicesProvided: string[];
  website?: string;
  isApproved: boolean;
}

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
}

export interface CoreValue {
  index: string;
  title: string;
  description: string;
  status: ApprovalStatus;
}

export interface CompanyMilestone {
  year: string;
  title: string;
  description: string;
  isApproved: boolean;
}

export interface LeadershipMember {
  id: string;
  name: string;
  designation: string;
  experience: string;
  background: string;
  roleInOrganisation: string;
  message?: string;
  photo: {
    src: string;
    alt: string;
  } | null;
  isApproved: boolean;
}

export interface OrganisationUnit {
  code: string;
  title: string;
  scope: string;
  children?: OrganisationUnit[];
}

export interface NavItem {
  label: string;
  href: string;
  index: string;
  hasDropdown?: boolean;
}

export interface ContactConfig {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  location: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
}

export interface SocialLinksConfig {
  linkedin: string;
  instagram: string;
  facebook: string;
}

export interface CompanyConfig {
  name: string;
  legalName: string;
  tagline: string;
  establishedYear: number | null;
  description: string;
  heroHeadline: string;
  heroSubheadline: string;
  introHeadline: string;
  introParagraphs: string[];
  aboutHeroHeadline: string;
  aboutStoryParagraphs: string[];
  vision: {
    statement: string;
    status: ApprovalStatus;
  };
  mission: {
    statement: string;
    status: ApprovalStatus;
  };
  contact: ContactConfig;
  socialLinks: SocialLinksConfig;
}
