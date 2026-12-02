import type { Locale } from "@/i18n/config";

export type TeamMember = {
  name: string;
  role: Record<Locale, string>;
  /** Optional one-line bio per language. */
  bio?: Record<Locale, string>;
  /** Path under /public, e.g. "/team/abebe.jpg" (square, at least 400×400). Initials are shown when missing. */
  photo?: string;
  linkedin?: string;
  email?: string;
};

// TODO: replace these placeholders with the real team.
export const team: TeamMember[] = [
  {
    name: "Founder One",
    role: { en: "Co-founder & CEO", am: "ተባባሪ መስራችና ዋና ሥራ አስፈጻሚ", fr: "Cofondateur et PDG" },
  },
  {
    name: "Founder Two",
    role: { en: "Co-founder & CTO", am: "ተባባሪ መስራችና የቴክኖሎጂ ኃላፊ", fr: "Cofondateur et CTO" },
  },
  {
    name: "Team Member",
    role: { en: "Lead Engineer", am: "ዋና መሐንዲስ", fr: "Ingénieur principal" },
  },
  {
    name: "Team Member",
    role: { en: "Customer Success", am: "የደንበኞች ድጋፍ", fr: "Réussite client" },
  },
];
