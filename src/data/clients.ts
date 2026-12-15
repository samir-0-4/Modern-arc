import type { Client } from "@/types";
import { isPreviewMode } from "@/lib/utils";

/**
 * Add verified client associations here with `isApproved: true` once written sign-off
 * and official logo files are supplied by the client.
 * Unapproved entries are strictly omitted from public production builds.
 */
export const clients: Client[] = [
  {
    id: "preview-partner-01",
    name: "Preview Partner 01 (Pending Client Approval)",
    logo: "/images/clients/sample-partner-01.svg",
    logoWidth: 160,
    logoHeight: 40,
    description:
      "Development preview slot demonstrating interactive client portfolio specifications prior to official client logo and description approval.",
    industry: "Industrial Operations (Sample Slot)",
    servicesProvided: ["Manpower Supply", "Logistics"],
    isApproved: false,
  },
  {
    id: "preview-partner-02",
    name: "Preview Partner 02 (Pending Client Approval)",
    logo: "/images/clients/sample-partner-02.svg",
    logoWidth: 160,
    logoHeight: 40,
    description:
      "Development preview slot demonstrating interactive client portfolio specifications prior to official client logo and description approval.",
    industry: "Commercial Contracting (Sample Slot)",
    servicesProvided: ["Contracting", "Manpower Supply"],
    isApproved: false,
  },
  {
    id: "preview-partner-03",
    name: "Preview Partner 03 (Pending Client Approval)",
    logo: "/images/clients/sample-partner-03.svg",
    logoWidth: 160,
    logoHeight: 40,
    description:
      "Development preview slot demonstrating interactive client portfolio specifications prior to official client logo and description approval.",
    industry: "Supply Chain & Freight (Sample Slot)",
    servicesProvided: ["Transportation", "Logistics"],
    isApproved: false,
  },
  {
    id: "preview-partner-04",
    name: "Preview Partner 04 (Pending Client Approval)",
    logo: "/images/clients/sample-partner-04.svg",
    logoWidth: 160,
    logoHeight: 40,
    description:
      "Development preview slot demonstrating interactive client portfolio specifications prior to official client logo and description approval.",
    industry: "B2B Distribution (Sample Slot)",
    servicesProvided: ["Trading", "Transportation"],
    isApproved: false,
  },
];

export function getVisibleClients(): {
  items: Client[];
  isPreviewOnly: boolean;
} {
  const approved = clients.filter((client) => client.isApproved);
  if (approved.length > 0) {
    return { items: approved, isPreviewOnly: false };
  }

  if (isPreviewMode()) {
    return { items: clients, isPreviewOnly: true };
  }

  return { items: [], isPreviewOnly: false };
}
