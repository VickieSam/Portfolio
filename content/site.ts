/** Personal details, navigation and page copy. Edit here to update the site. */
export const site = {
  name: "Effiong Victory Edikan",
  headline: ["Business Operations", "Executive Support", "Project Management", "Workflow Automation"],
  intro:
    "I support business leaders and growing organisations by bringing structure to operations, coordinating projects, improving workflows and implementing practical systems that make work more organised, visible and efficient.",
  /** Set NEXT_PUBLIC_CONTACT_EMAIL in the hosting settings. The address is not kept in the code. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  phone: "+234 706 393 9822",
  location: "Lagos, Nigeria",
  linkedin: "https://www.linkedin.com/in/vickie-e-e-2a370624b",
  cv: "/cv",
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/project-administration", label: "PMO support" },
  { href: "/hse", label: "HSE" },
  { href: "/expertise", label: "Expertise" },
  { href: "/experience", label: "Experience" },
  { href: "/certifications", label: "Certifications" },
  { href: "/about", label: "About" },
];

/** Areas used by the project index. A project's `areas` list uses these ids. */
export const areas = [
  { id: "operations", label: "Operations" },
  { id: "executive", label: "Executive support" },
  { id: "projects", label: "Project coordination" },
  { id: "bizdev", label: "Business development" },
  { id: "workflow", label: "Workflow systems" },
] as const;

export const pillars = [
  { title: "Business Operations", text: "Administrative systems, operational coordination, process improvement, business documentation and reporting." },
  { title: "Executive Support", text: "Executive coordination, calendar and meeting management, correspondence, priority tracking and confidential documentation." },
  { title: "Project Management", text: "Project scheduling, action tracking, deliverables monitoring, meeting minutes, project documentation and status reporting." },
  { title: "Workflow Automation", text: "Workflow documentation, process organisation, automation with Zapier, and operational tracking." },
];

export const evidence = [
  { figure: "11", label: "business units coordinated across a hospitality and leisure portfolio", source: "Leisure Sports Park" },
  { figure: "120", label: "enrolments supported from a pipeline of 166 prospective customers", source: "CareNestPro" },
  { figure: "40%", label: "improvement in review activity associated with a Google Review QR initiative", source: "Leisure Sports Park" },
  { figure: "9", label: "inquiry fields captured automatically by a published Zapier workflow", source: "Rooted Journeys" },
];
