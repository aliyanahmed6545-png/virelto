import type { TeamMember } from "@/types/content";

/** Placeholders. Real people are added only when they agree to show their photo and links. */
export const team: TeamMember[] = [1, 2, 3].map((n) => ({
  id: `team-placeholder-${n}`,
  name: `Team member ${n}`,
  role: "Role to be added",
  about: "A few words about this person go here.",
  photo: "",
  whatsapp: "",
  instagram: "",
  facebook: "",
  placeholder: true,
}));
