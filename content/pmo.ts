export const competencies: [string, string[]][] = [
  ["Project documentation and document control", ["Project documentation and records management", "Document registers and filing structures", "Version control and revision tracking", "Correspondence and communication records", "Document distribution and follow-up", "Organised and traceable project records", "Document review and approval workflows"]],
  ["Project coordination and administrative support", ["Meeting scheduling and coordination", "Agenda preparation and meeting minutes", "Action and decision tracking", "Stakeholder, vendor and contractor coordination", "Project correspondence and follow-up", "Monitoring responsibilities and outstanding deliverables", "Communication between project teams and management"]],
  ["Project controls and monitoring support", ["Milestone and deadline monitoring", "Project schedules and activity trackers", "Deliverable tracking", "Progress updates and status reporting", "Outstanding action monitoring", "Schedule variance identification and escalation"]],
  ["PMO governance and reporting", ["Project status reports and management updates", "Project governance support", "Project registers and reporting templates", "Initiation and planning documentation support", "Meeting and decision records", "Reporting consistency and information accuracy", "Adherence to procedures and reporting requirements"]],
  ["Risk, issue and change management support", ["RAID tracking", "Risk and issue registers", "Issue escalation and follow-up", "Change request and change log administration", "Decision and dependency tracking", "Monitoring corrective actions and outstanding concerns", "Risk review and governance processes"]],
  ["HSE, QA/QC and compliance documentation", ["HSE action tracking", "QA/QC documentation follow-up", "Inspection and audit action registers", "Incident and non-conformance documentation support", "Corrective and preventive action (CAPA) tracking", "Document traceability and compliance records"]],
  ["Project lifecycle and close-out support", ["Procurement and vendor documentation follow-up", "Project handover documentation", "Outstanding deliverable tracking", "Close-out documentation and records compilation", "Lessons learned documentation support", "Transition from project execution to closure"]],
];
export const applied: [string, string][] = [
  ["Operations management", "Coordinating activities across multiple business units, maintaining operational records, tracking responsibilities, and supporting management decisions."],
  ["Executive and project support", "Managing schedules, coordinating stakeholders, documenting meetings, monitoring action items, and following up on deliverables."],
  ["Workflow development", "Building structured trackers and automated processes to improve information management, visibility, and operational follow-through."],
  ["Business development and stakeholder coordination", "Managing communication, coordinating external stakeholders, supporting business proposals, and maintaining follow-up records."],
];
export const learning = ["Project management methodologies and lifecycle management", "PMO structures, governance, and reporting frameworks", "Project planning, scheduling, and monitoring fundamentals", "Project risk management and RAID processes", "HSE management systems and industrial safety", "Process safety fundamentals", "HAZID and HAZOP principles", "QA/QC and quality management fundamentals", "SAP EHS exposure", "Oil and gas project execution and contractor coordination fundamentals"];

/** The simulated filing structure: folder, then contents. */
export const folders: [string, string][] = [
  ["01 Project Management", "Project charter / authorisation records, Project Execution Plan, schedule, status reports, dashboard, organisation chart, procedures"],
  ["02 Meetings & Actions", "Agendas, minutes, action registers, decision logs, attendance records, presentations"],
  ["03 Engineering", "Drawings, technical queries, engineering deliverables, technical submissions, review records"],
  ["04 Procurement", "Vendor documentation, material status reports, purchase records, procurement tracker, delivery documentation, material certificates"],
  ["05 Construction", "Work packs, daily reports, progress records, construction documentation, completion records"],
  ["06 HSE", "Risk assessments, JSA / JHA, Permit-to-Work records, toolbox talk records, HSE action registers, incident records, inspection records"],
  ["07 QA/QC", "Inspection records, Inspection and Test Plans, Non-Conformance Reports, NDT reports, material certificates, test reports, quality dossier records"],
  ["08 Correspondence", "Incoming and outgoing communication, client, vendor and contractor correspondence, technical clarifications, submission and transmittal records"],
  ["09 Project Controls & Reporting", "Milestone tracker, deliverables register, RAID log, change log, progress reports, schedule updates, project dashboard"],
  ["10 Close-Out & Handover", "Final project reports, closed registers, punch-list records, handover documents, lessons learned, final documentation package, project archive"],
];
