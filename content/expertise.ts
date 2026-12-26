export const expertise = [
  { title: "Business Operations & Administration", text: "I set up the administrative systems a growing business runs on, then keep them current.", items: ["Administrative systems and operational coordination", "SOP development and business documentation", "Operational reporting and records maintenance", "HR and recruitment administration"] },
  { title: "Executive Support & Leadership Coordination", text: "I protect leadership time and make sure decisions turn into completed actions.", items: ["Calendar, inbox and meeting management", "Agendas, minutes and post-meeting follow-through", "Travel, itineraries and logistics", "Executive briefing, research and confidential documentation"] },
  { title: "Project Management & Project Administration", text: "I keep owners, dates and deliverables visible from planning through to delivery.", items: ["Project scheduling and planning support", "Action tracking and deliverables monitoring", "Meeting minutes and project documentation", "Status reporting to leadership"] },
  { title: "PMO Support & Project Controls", text: "I apply structured registers and reporting, developed through training and a detailed simulation.", items: ["Document registers and revision tracking", "RAID, change and decision logs", "Milestone tracking and variance escalation", "Close-out and handover records"], link: { href: "/project-administration", label: "See the PMO support section" } },
  { title: "Workflow Automation & Process Improvement", text: "I find repetitive or unclear steps, simplify them, and automate where it helps.", items: ["Zapier workflow configuration and testing", "Google Workspace integration", "Process mapping and workflow documentation", "Standardised trackers and templates"], link: { href: "/projects/rooted-journeys", label: "See the Rooted Journeys workflow" } },
  { title: "Product Operations & Business Strategy", text: "I coordinate the operational side of getting a product or initiative ready.", items: ["Product launch coordination", "Cross-functional alignment", "Product documentation and lifecycle support", "Operational planning and growth proposals"], link: { href: "/projects/carenestpro-connect", label: "See CareNestPro Connect" } },
  { title: "Stakeholder & Cross-functional Management", text: "I act as the point of contact between leadership, teams, vendors and clients.", items: ["Internal and external communications", "Vendor coordination", "Client relations", "Coordination across teams and locations"] },
  { title: "Business Development Support", text: "I keep the pipeline organised and the follow-ups moving.", items: ["Lead tracking and prospect follow-ups", "Customer engagement and pipeline administration", "Partnership outreach support", "Proposal and presentation preparation"] },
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

/** `note` is shown beside a group where exposure differs from daily use. */
export const tools: { group: string; items: string[]; note?: string }[] = [
  { group: "Office and productivity", items: ["Microsoft Word", "Excel", "PowerPoint", "Outlook", "Google Docs", "Sheets", "Slides", "Drive", "Gmail"] },
  { group: "Project and task management", items: ["Notion", "Asana", "ClickUp", "Trello", "Monday.com"] },
  { group: "Workflow automation", items: ["Zapier", "n8n", "Make.com", "Microsoft Power Automate"], note: "Zapier is used in published work. Power Automate is from Microsoft Learn learning paths." },
  { group: "AI productivity", items: ["ChatGPT", "Dola AI", "Claude", "Gemini"] },
  { group: "Communication and collaboration", items: ["Slack", "Microsoft Teams", "Zoom"] },
  { group: "Business and creative support", items: ["Canva", "CapCut", "HubSpot", "Paystack"] },
];
