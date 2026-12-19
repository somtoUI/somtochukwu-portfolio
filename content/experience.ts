/**
 * YOUR EXPERIENCE AND SKILLS
 * `dates` and `description` may be left empty.
 */
export type Role = { role: string; organisation: string; dates: string; description: string };

export const experience: Role[] = [
  {
    role: "IT Assistant to the Chairman",
    organisation: "Fiscal Responsibility Commission, Abuja",
    dates: "",
    description: "IT support in the Chairman’s office.",
  },
  {
    role: "UI/UX Design Tutor",
    organisation: "Charis Digital Hub",
    dates: "",
    description: "Teaching UI/UX design.",
  },
  {
    role: "Graphic Designer",
    organisation: "Freelance",
    dates: "",
    description: "Independent graphic design work.",
  },
];

export const leadership: Role[] = [
  { role: "Technical Team Lead and Pianist", organisation: "AfroCanto Concert", dates: "", description: "" },
  { role: "Director of Welfare", organisation: "FUTO Computer Science Department", dates: "", description: "" },
];

/** Add volunteering roles here, in the same shape as above. */
export const volunteering: Role[] = [];

export const skillGroups = [
  { name: "Research and structure", skills: ["UX research", "Competitive analysis", "Information architecture", "User flows"] },
  { name: "Design and testing", skills: ["Wireframing", "UI design", "Interactive prototyping", "Usability testing"] },
  { name: "Tools", skills: ["Figma", "Microsoft Office", "Google Workspace"] },
  { name: "Also", skills: ["Graphic design", "IT support", "UI/UX instruction"] },
];
