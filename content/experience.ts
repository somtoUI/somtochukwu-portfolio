
/**
 * YOUR EXPERIENCE AND SKILLS
 * `dates` and `description` may be left empty.
 */
export type Role = {
  role: string;
  organisation: string;
  dates: string;
  description: string;
};

export const experience: Role[] = [
  {
    role: "IT Assistant to the Chairman",
    organisation: "Fiscal Responsibility Commission, Abuja",
    dates: "2025",
    description: "Provided IT support within the Chairman's office.",
  },
  {
    role: "UI/UX Design Tutor",
    organisation: "Charis Digital Hub",
    dates: "2026",
    description:
      "Taught UI/UX and mobile app design, guiding learners through design principles, Figma workflows, wireframing, interface design and prototyping.",
  },
  {
    role: "Freelance UI/UX Designer",
    organisation: "FUTAID – Student Healthcare App",
    dates: "2025",
    description:
      "Designed a student-focused healthcare app, translating product requirements into user flows, information architecture, high-fidelity interfaces and an interactive Figma prototype.",
  },
  {
    role: "Digital Entrepreneur",
    organisation: "Self-employed",
    dates: "2021–2024",
    description:
      "Worked across affiliate marketing and digital entrepreneurship, developing digital products, creating marketing content, building sales strategies and generating over ₦1 million in cumulative earnings. Created and taught a Faceless Video Creation Course, including curriculum development, lesson production and live student sessions.",
  },
  {
    role: "Graphic Designer",
    organisation: "Freelance",
    dates: "2021–Present",
    description:
      "Created visual communication materials and graphics for independent clients and projects.",
  },
];

export const leadership: Role[] = [
  {
    role: "Technical Team Lead and Pianist",
    organisation: "AfroCanto Concert",
    dates: "2025–2026",
    description:
      "Coordinated technical preparations, musicians and rehearsals while contributing as a pianist.",
  },
  {
    role: "Director of Welfare",
    organisation: "FUTO Computer Science Department",
    dates: "2024",
    description:
      "Served in a departmental leadership role, supporting student welfare activities.",
  },
];

export const volunteering: Role[] = [
  {
    role: "Social Media Team Volunteer",
    organisation: "SM Fest 2024",
    dates: "2024",
    description:
      "Volunteered with the event's social media team.",
  },
  {
    role: "Volunteer",
    organisation: "Pass It On Project",
    dates: "2025",
    description:
      "Contributed to a community initiative focused on feeding orphans.",
  },
];

export const skillGroups = [
  {
    name: "UX research and strategy",
    skills: [
      "User research",
      "Survey design",
      "Competitive analysis",
      "User personas",
      "User journey mapping",
      "Information architecture",
      "User flows",
      "Design thinking",
    ],
  },
  {
    name: "Product and interface design",
    skills: [
      "Wireframing",
      "UI design",
      "Visual design",
      "Interactive prototyping",
      "Design systems",
      "Usability principles",
      "Responsive design",
    ],
  },
  {
    name: "AI tools and workflows",
    skills: [
      "ChatGPT",
      "Claude",
      "Google Gemini",
      "AI-assisted research and ideation",
      "Prompt engineering",
      "AI-assisted product design",
      "AI-assisted web development",
    ],
  },
  {
    name: "Web technologies and platforms",
    skills: [
      "HTML and CSS fundamentals",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Git and GitHub",
      "Vercel",
      "WordPress (Basic)",
      "Framer",
      "Lovable",
      "Supabase",
    ],
  },
  {
    name: "Design and productivity tools",
    skills: [
      "Figma",
      "FigJam",
      "Microsoft Office",
      "Google Workspace",
    ],
  },
  {
    name: "Additional capabilities",
    skills: [
      "Graphic design",
      "Copywriting",
      "Content strategy",
      "Video editing",
      "Digital marketing",
      "Affiliate marketing",
      "Sales",
      "UI/UX instruction",
    ],
  },
];
