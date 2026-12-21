export type TeamDepartment =
  | "Faculty & Advisory"
  | "Executive Board"
  | "Events & Creative Direction"
  | "Content, Media & Post-Production";

export interface TeamMember {
  id: string;
  creditNumber: string;
  fullName: string;
  designation: string;
  department: TeamDepartment;
  intro: string;
  portraitSrc: string;
  note?: string; // Optional internal flag for items needing spelling verification
}

export const TEAM_DEPARTMENTS: TeamDepartment[] = [
  "Faculty & Advisory",
  "Executive Board",
  "Events & Creative Direction",
  "Content, Media & Post-Production",
];

/**
 * CORE TEAM ROSTER
 * Names, roles, and poster artwork extracted directly from the supplied Film Society Core 2026–27 artboards.
 * No identities, bios, or roles have been fabricated.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  // Faculty & Advisory
  {
    id: "dr-kabilan",
    creditNumber: "CREDIT 01",
    fullName: "Dr. Kabilan",
    designation: "Faculty Coordinator",
    department: "Faculty & Advisory",
    intro: "Film Society · VIT Chennai",
    portraitSrc: "/images/team/dr-kabilan.jpg",
  },
  {
    id: "tharun-kumar",
    creditNumber: "CREDIT 02",
    fullName: "Tharun Kumar",
    designation: "Advisory",
    department: "Faculty & Advisory",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/tharun-kumar.jpg",
  },
  {
    id: "sivabalan",
    creditNumber: "CREDIT 03",
    fullName: "Sivabalan",
    designation: "Advisory",
    department: "Faculty & Advisory",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/sivabalan.jpg",
  },

  // Executive Board
  {
    id: "hari-ganesh-shanmugam",
    creditNumber: "CREDIT 04",
    fullName: "Hari Ganesh Shanmugam",
    designation: "Chairperson",
    department: "Executive Board",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/hari-ganesh-shanmugam.jpg",
  },
  {
    id: "vamika-giridhar",
    creditNumber: "CREDIT 05",
    fullName: "Vamika Giridhar",
    designation: "Vice Chairperson",
    department: "Executive Board",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/vamika-giridhar.jpg",
  },
  {
    id: "roshan-sabarish",
    creditNumber: "CREDIT 06",
    fullName: "Roshan Sabarish",
    designation: "Secretary",
    department: "Executive Board",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/roshan-sabarish.jpg",
  },
  {
    id: "nisha-anandi",
    creditNumber: "CREDIT 07",
    fullName: "Nisha Anandi",
    designation: "Vice Secretary",
    department: "Executive Board",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/nisha-anandi.jpg",
  },

  // Events & Creative Direction
  {
    id: "harshita",
    creditNumber: "CREDIT 08",
    fullName: "Harshita",
    designation: "Event Management Head",
    department: "Events & Creative Direction",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/harshita.jpg",
  },
  {
    id: "aadhi",
    creditNumber: "CREDIT 09",
    fullName: "Aadhi",
    designation: "Event Management Head",
    department: "Events & Creative Direction",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/aadhi.jpg",
  },
  {
    id: "deeksha-rajan",
    creditNumber: "CREDIT 10",
    fullName: "Deeksha Rajan",
    designation: "Artistic Direction Lead",
    department: "Events & Creative Direction",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/deeksha-rajan.jpg",
  },
  {
    id: "rishi-parthiban",
    creditNumber: "CREDIT 11",
    fullName: "Rishi Parthiban",
    designation: "Artistic Direction Co-Lead",
    department: "Events & Creative Direction",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/rishi-parthiban.jpg",
  },

  // Content, Media & Post-Production
  {
    id: "jagadesan",
    creditNumber: "CREDIT 12",
    fullName: "Jagadesan",
    designation: "Content Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/jagadesan.jpg",
  },
  {
    id: "mohhuul",
    creditNumber: "CREDIT 13",
    fullName: "Mohhuul",
    designation: "Content Co-Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/mohhuul.jpg",
  },
  {
    id: "makil",
    creditNumber: "CREDIT 14",
    fullName: "Makil",
    designation: "Social Media Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/makil.jpg",
  },
  {
    id: "kaviyasri",
    creditNumber: "CREDIT 15",
    fullName: "Kaviyasri",
    designation: "Social Media Co-Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/kaviyasri.jpg",
  },
  {
    id: "rishab-karthik",
    creditNumber: "CREDIT 16",
    fullName: "Rishab Karthik",
    designation: "Cinematography Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/rishab-karthik.jpg",
  },
  {
    id: "sharath-goyal",
    creditNumber: "CREDIT 17",
    fullName: "Sharath Goyal",
    designation: "Editing Lead",
    department: "Content, Media & Post-Production",
    intro: "Core 26–27 · Film Society, VIT Chennai",
    portraitSrc: "/images/team/sharath-goyal.jpg",
  },
];
