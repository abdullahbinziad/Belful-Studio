import type { StaticImageData } from "next/image";
import portrait from "../../public/images/production/ai-summit-portrait.webp";

export type TeamMember = {
  id: string;
  name: string;
  designation: string;
  image?: StaticImageData | string;
  imagePosition?: string;
  pending?: boolean;
};

/** Add confirmed team members here. Both the home carousel and /team use this roster. */
export const teamMembers: TeamMember[] = [];

// Clearly-labelled layout previews shown until the actual team roster is supplied.
// The supplied Renoun Studio portrait is reused without assigning an unconfirmed job title.
const previewMembers: TeamMember[] = [
  {
    id: "profile-preview",
    name: "Abdullah Bin Ziad",
    designation: "Designation to be confirmed",
    image: portrait,
    imagePosition: "50% 35%",
    pending: true,
  },
  ...Array.from({ length: 4 }, (_, i): TeamMember => ({
    id: `pending-${i + 1}`,
    name: "Team member",
    designation: "Profile coming soon",
    pending: true,
  })),
];

export const isTeamPreview = teamMembers.length === 0;
export const displayTeamMembers = isTeamPreview ? previewMembers : teamMembers;
