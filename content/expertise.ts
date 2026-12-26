/** `projects` lists the case studies where the capability shows. "simulation" is the labelled PMO simulation. */
export type Expertise = { title: string; text: string; items: string[]; projects: string[]; link?: { href: string; label: string } };

export const expertise: Expertise[] = [
  { title: "Business Operations & Administration", text: "I set up the administrative systems a growing business runs on, then keep them current.", items: ["Administrative systems and operational coordination", "SOP development and business documentation", "Operational reporting and records maintenance", "HR and recruitment administration"], projects: ["future-face-global-2024", "carenestpro-connect", "leisure-sports-park", "maison-prive", "rooted-journeys"] },
  { title: "Executive Support & Leadership Coordination", text: "I protect leadership time and make sure decisions turn into completed actions.", items: ["Calendar, inbox and meeting management", "Agendas, minutes and post-meeting follow-through", "Travel, itineraries and logistics", "Executive briefing, research and confidential documentation"], projects: ["future-face-global-2024", "lanre-da-silva-ajayi-ss25", "tiffany-amber-at-25", "carenestpro-connect", "maison-prive", "mvg-entertainment", "beth-model-management"] },
  { title: "Project Management & Project Administration", text: "I keep owners, dates and deliverables visible from planning through to delivery.", items: ["Project scheduling and planning support", "Action tracking and deliverables monitoring", "Meeting minutes and project documentation", "Status reporting to leadership"], projects: ["future-face-global-2024", "lanre-da-silva-ajayi-ss25", "tiffany-amber-at-25", "carenestpro-connect", "maison-prive", "mvg-entertainment"] },
  { title: "Workflow Automation", text: "I find repetitive or unclear steps, simplify them, and automate where it helps.", items: ["Zapier workflow configuration and testing", "Google Workspace integration"], projects: ["rooted-journeys"], link: { href: "/projects/rooted-journeys", label: "See the Rooted Journeys workflow" } },
  { title: "PMO Support & Project Controls", text: "I apply structured registers and reporting, developed through training and a detailed simulation.", items: ["Document registers and revision tracking", "RAID, change and decision logs", "Milestone tracking and variance escalation", "Close-out and handover records"], projects: ["simulation"], link: { href: "/project-administration", label: "See the PMO support section" } },
  { title: "Product Operations & Business Strategy", text: "I coordinate the operational side of getting a product or initiative ready.", items: ["Product launch coordination", "Cross-functional alignment", "Product documentation and lifecycle support", "Operational planning and growth proposals"], projects: ["carenestpro-connect", "mvg-entertainment"], link: { href: "/projects/carenestpro-connect", label: "See CareNestPro Connect" } },
  { title: "Business Development Support", text: "I keep the pipeline organised and the follow-ups moving.", items: ["Lead tracking and prospect follow-ups", "Customer engagement and pipeline administration", "Partnership outreach support", "Proposal and presentation preparation"], projects: ["leisure-sports-park", "mvg-entertainment", "beth-model-management"] },
  { title: "Process Improvement", text: "Identifying administrative gaps, simplifying repetitive processes, standardising documentation and improving information flow across teams.", items: ["Process mapping and workflow documentation", "Standardised trackers and templates"], projects: ["leisure-sports-park", "rooted-journeys"] },
  { title: "Stakeholder & Cross-functional Management", text: "I act as the point of contact between leadership, teams, vendors and clients.", items: ["Internal and external communications", "Vendor coordination", "Client relations", "Coordination across teams and locations"], projects: ["future-face-global-2024", "lanre-da-silva-ajayi-ss25", "tiffany-amber-at-25", "carenestpro-connect", "leisure-sports-park", "maison-prive", "mvg-entertainment", "beth-model-management", "rooted-journeys"] },
];

export const workflow = [
  { title: "Workflow organisation", text: "Establishing structured workflows, administrative processes and task management systems to improve coordination and operational visibility." },
  { title: "Task and priority management", text: "Organising executive priorities, monitoring deadlines, tracking outstanding actions and maintaining consistent follow-through across multiple responsibilities." },
  { title: "Project and deliverables tracking", text: "Maintaining project trackers, action registers, inquiry logs and deliverables records to support accountability and progress monitoring." },
  { title: "Process improvement", text: "Identifying administrative gaps, simplifying repetitive processes, standardising documentation and improving information flow across teams." },
  { title: "Workflow automation", text: "Implementing Zapier workflows and Microsoft Power Automate learning-based solutions to streamline repetitive administrative tasks, data transfers and notifications." },
  { title: "Digital productivity", text: "Using AI-assisted tools for research, information organisation, content development, documentation and administrative support." },
  { title: "Remote collaboration", text: "Coordinating digital communications, shared documentation, team updates and cross-functional activities across distributed working environments." },
  { title: "Reporting and information management", text: "Organising business information, maintaining centralised records, preparing operational updates and supporting informed decision-making." },
];

/** `use` says how the tool is used. `match` finds it in the project files (defaults to the name). */
export type Tool = { name: string; use: string; match?: string };
const collab = "Collaborative documentation, spreadsheets, records, and communication.";
const tasks = "Project and task coordination, where applicable.";
const ai = "Research, information organisation, content development, documentation and administrative support.";
const comms = "Digital communications, team updates and coordination across distributed working environments.";
const kit = "Part of my automation toolkit. The published workflow in this portfolio uses Zapier.";

export const tools: { group: string; items: Tool[]; note?: string }[] = [
  { group: "Office and productivity", items: [
    { name: "Microsoft Word", use: "Project documentation, meeting minutes, reports, and correspondence.", match: "Microsoft Word|Microsoft Office" }, { name: "Excel", use: "Trackers, registers, reporting, and structured data management.", match: "Excel|Microsoft Office" }, { name: "PowerPoint", use: "Management presentations and project updates.", match: "PowerPoint|Microsoft Office" }, { name: "Outlook", use: "Professional correspondence, scheduling, and follow-up." },
    { name: "Google Docs", use: collab, match: "Google Workspace" }, { name: "Sheets", use: collab, match: "Google Workspace|Google Sheets" }, { name: "Slides", use: collab, match: "Google Workspace" }, { name: "Drive", use: collab, match: "Google Workspace" }, { name: "Gmail", use: collab, match: "Google Workspace|Gmail" }] },
  { group: "Project and task management", items: [{ name: "Notion", use: "Centralised project documentation, operational trackers, and task management." }, { name: "Asana", use: tasks }, { name: "ClickUp", use: tasks }, { name: "Trello", use: tasks }, { name: "Monday.com", use: "Listed in my project and operations toolkit." }] },
  { group: "Workflow automation", items: [{ name: "Zapier", use: "Workflow automation and process integration." }, { name: "n8n", use: kit }, { name: "Make.com", use: kit }, { name: "Microsoft Power Automate", use: "Learning-based: studied through Microsoft Learn learning paths." }], note: "Zapier is used in published work. Power Automate is from Microsoft Learn learning paths." },
  { group: "AI productivity", items: [{ name: "ChatGPT", use: ai }, { name: "Dola AI", use: ai }, { name: "Claude", use: ai }, { name: "Gemini", use: ai }] },
  { group: "Communication and collaboration", items: [{ name: "Slack", use: comms }, { name: "Microsoft Teams", use: "Meetings, communication and collaboration." }, { name: "Zoom", use: comms }] },
  { group: "Business and creative support", items: [{ name: "Canva", use: "Marketing and promotional materials." }, { name: "CapCut", use: "Business and creative support." }, { name: "HubSpot", use: "Listed in my business toolkit, alongside HubSpot Academy courses in sales and marketing." }, { name: "Paystack", use: "Payment processing and recurring bookings." }] },
];
