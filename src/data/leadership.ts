import type { LeadershipMember } from "@/types";
import { isPreviewMode } from "@/lib/utils";

/**
 * Founder profile remains strictly hidden from public production builds until
 * verified biographical details and an authentic photograph are provided.
 */
export const founderProfile: LeadershipMember = {
  id: "founder",
  name: "Founder Name Pending",
  designation: "Founder & Managing Director",
  experience: "Verified leadership background pending client submission.",
  background:
    "Placeholder development layout — replace with verified founder biography, operational background, and industry credentials upon client sign-off.",
  roleInOrganisation:
    "Overall strategic direction, operational standards, and executive client stewardship.",
  message:
    "Leadership quote pending client approval. No fabricated executive quote is published on the production site.",
  photo: null,
  isApproved: false,
};

/**
 * Management personnel remain hidden until verified names, roles, and authentic
 * portraits are provided by Modern-Arc.
 */
export const managementTeam: LeadershipMember[] = [];

export function getVisibleFounder(): {
  member: LeadershipMember | null;
  isPreviewOnly: boolean;
} {
  if (founderProfile.isApproved) {
    return { member: founderProfile, isPreviewOnly: false };
  }

  if (isPreviewMode()) {
    return { member: founderProfile, isPreviewOnly: true };
  }

  return { member: null, isPreviewOnly: false };
}

export function getVisibleManagementTeam(): LeadershipMember[] {
  return managementTeam.filter((member) => member.isApproved);
}
