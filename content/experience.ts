/** Dates are YYYY-MM. Leave `end` out for a current role. */
export type Role = { company: string; title: string; start: string; end?: string; sector?: string; place: string; note?: string; summary?: string; points: string[]; project?: { href: string; label: string } };

export const roles: Role[] = [
  { company: "Innovasol Enterprise", title: "Executive Assistant to the CEO", start: "2026-11", sector: "Travel agency", place: "Lagos, Nigeria", points: [
    "Provide executive and administrative support to the CEO, coordinating priorities, communications and business activities across multiple business units.",
    "Maintain visibility over outstanding tasks, operational deliverables and follow-ups to support executive decision-making and accountability.",
    "Prepare operational updates, maintain business documentation and coordinate internal and external stakeholder communications.",
    "Support business development and operational initiatives across the company’s business portfolio.",
    "Coordinate lead-generation activities and prospect tracking for Rooted Journeys, the company’s travel business.",
    "Designed, tested and published a Zapier workflow connecting customer inquiry responses from Google Sheets to a central inquiry tracker, with automated Gmail notifications to relevant team members.",
  ], project: { href: "/projects/rooted-journeys", label: "Rooted Journeys case study" } },
  { company: "MVG Entertainment", title: "Executive Assistant, Project & Label Operations Support", start: "2025-11", end: "2026-01", place: "Lagos, Nigeria (remote)", note: "Three-month contract", summary: "Supported leadership and creative-project coordination within an entertainment environment where multiple creative, marketing, operational, and external dependencies required structured follow-through.", points: [
    "Supported executive office and label operations through administrative coordination, documentation and project follow-ups.",
    "Assisted with project scheduling, meeting administration, action-item tracking and internal communications.",
    "Supported planning and coordination documentation for music projects, including DIYA’s Control and Balance campaigns.",
    "Contributed to campaign calendars, creative production planning and business development materials.",
    "Coordinated information and deliverables between creative and business stakeholders.",
  ], project: { href: "/projects/mvg-entertainment", label: "MVG Entertainment case study" } },
  { company: "Leisure Sports Park", title: "Operations & Business Development Manager", start: "2025-01", end: "2026-07", sector: "Hospitality, sports and recreation", place: "Lagos, Nigeria", summary: "Managed operational coordination and business development initiatives across an 11-business-unit hospitality and leisure portfolio, supporting leadership priorities and coordinating activities across multiple locations.", points: [
    "Supported business operations and business development across 11 business units within a hospitality and leisure environment.",
    "Coordinated administrative processes, operational follow-ups and communication between management and business units.",
    "Supported the development and use of operational systems to improve task visibility, coordination and accountability.",
    "Contributed to a Google Review QR initiative associated with a 40% improvement in review activity.",
    "Supported customer engagement, business development and operational improvement initiatives.",
  ], project: { href: "/projects/leisure-sports-park", label: "Leisure Sports Park case study" } },
  { company: "CareNestPro", title: "Executive Assistant to Founder & Business Manager", start: "2024-03", end: "2025-02", sector: "Care services and technology", place: "Lagos, Nigeria", summary: "Provided direct executive and business operations support to the founder of a growing care-technology startup, coordinating activities across administration, HR, finance, IT, marketing and business development.", points: [
    "Coordinated administrative workflows, stakeholder communications, business documentation and operational follow-ups.",
    "Supported customer acquisition and enrolment processes, helping manage a pipeline of 166 prospective customers and 120 enrolments, representing a 72.29% conversion rate.",
    "Monitored operational deliverables and supported coordination across business functions.",
    "Assisted with business development, customer-facing processes and product-related operational initiatives.",
  ], project: { href: "/projects/carenestpro-connect", label: "CareNestPro Connect case study" } },
  { company: "Chance 436 Creative Agency", title: "Operations & Virtual Assistant Support", start: "2023-08", end: "2024-06", place: "United States (remote freelance, EST hours)", summary: "Provided remote administrative and operational support to the agency founder, coordinating communications, marketing activities and client-facing deliverables across a US-based creative environment.", points: [
    "Supported administrative operations, business coordination and day-to-day executive support within a creative agency environment.",
    "Coordinated communications, documentation, schedules and assigned operational activities.",
    "Supported creative project administration, stakeholder follow-ups and workflow organisation.",
    "Contributed to operational improvements associated with a 30% improvement in efficiency.",
  ] },
  { company: "BETH Model Management", title: "Operations Executive / Virtual Assistant to CEO", start: "2022-03", end: "2024-02", sector: "Fashion, talent management and events", place: "Lagos, Nigeria", summary: "Supported the founder and operational activities of a creative and talent management business, coordinating administrative, project and event-related responsibilities.", points: [
    "Provided executive and operational support to the founder, coordinating schedules, communications and administrative priorities.",
    "Supported project logistics, stakeholder correspondence, vendor coordination and documentation for fashion, talent and creative initiatives.",
    "Coordinated travel arrangements, itineraries, bookings and event-related administrative requirements.",
    "Supported the planning and coordination of projects and events, including Future Face Global, Privé Events, Tiffany Amber @25, Lanre Da Silva Ajayi SS25 and Maison Privé.",
    "Contributed to operational improvements associated with a 35% improvement in operational efficiency.",
  ], project: { href: "/projects/beth-model-management", label: "BETH Model Management case study" } },
];

export const education = { degree: "BSc Public Health Science", school: "Kwara State University", years: "2018 to 2023", service: "National Youth Service Corps (NYSC), completed" };
