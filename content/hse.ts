/** The HSE portfolio page. Taken from the HSE portfolio on Notion. Training work is always labelled as training. */
export const notion = "https://app.notion.com/p/EFFIONG-VICTORY-E-3d6ab153408a80ddb480d84b16d70a18";

export const hseGroups = ["Risk assessment", "Inspection and action", "Permits and safety talks", "Emergency response", "Environment and health"];

export const brings: [string, string][] = [
  ["Public health foundation", "Understanding of prevention, occupational health, environmental health and exposure control, from a BSc in Public Health Science."],
  ["Structured HSE training", "Technical development across industrial safety, risk assessment, incident investigation and management systems."],
  ["Operational experience", "Implementing systems, coordinating teams, maintaining documentation and following issues through to resolution."],
  ["Analytical discipline", "Approaching problems through hazard identification, root-cause thinking and structured corrective action."],
  ["Documentation", "Developing trackers, reports, SOPs and structured records."],
  ["Communication", "Coordinating stakeholders and communicating information across different functions."],
];

export const workflow = [
  { name: "Plan", detail: "Understand the task, people, equipment, environment and applicable requirements." },
  { name: "Identify", detail: "Identify hazards, exposures and potential deviations." },
  { name: "Assess", detail: "Evaluate likelihood, severity and existing controls." },
  { name: "Control", detail: "Apply the Hierarchy of Controls." },
  { name: "Communicate", detail: "JSA, toolbox talk, induction, signage or relevant safety communication." },
  { name: "Execute", detail: "Perform work within approved procedures and controls." },
  { name: "Inspect", detail: "Check conditions and compliance." },
  { name: "Report", detail: "Document incidents, near misses, unsafe conditions and deviations." },
  { name: "Correct", detail: "Assign corrective and preventive actions." },
  { name: "Verify", detail: "Confirm actions are effective." },
  { name: "Close and learn", detail: "Close findings and use lessons to prevent recurrence." },
];

/** Competency, current level, evidence, and the training document that shows it. */
export const competencies: [string, string, string, string?][] = [
  ["Hazard identification", "Developing / applied knowledge", "HIRA, HAZID and inspection exercises", "hazid-hydrocarbon-process-area"],
  ["HIRA", "Applied knowledge", "Portfolio HIRA", "hira-oil-gas-facility"],
  ["JSA / JHA", "Applied knowledge", "Pump-maintenance JSA", "jsa-pump-maintenance"],
  ["HAZID", "Applied knowledge", "Process-area HAZID", "hazid-hydrocarbon-process-area"],
  ["HAZOP", "Foundational / applied knowledge", "Transfer-system HAZOP", "hazop-liquid-transfer"],
  ["Safety inspection", "Applied knowledge", "Inspection exercise", "workplace-hse-inspection"],
  ["Incident reporting", "Applied knowledge", "Incident case study", "incident-investigation"],
  ["Root cause analysis", "Applied knowledge", "5 Whys exercise", "incident-investigation"],
  ["CAPA", "Applied knowledge", "Corrective-action register", "capa-register"],
  ["Permit to work", "Awareness", "PTW demonstration", "hot-work-permit"],
  ["LOTO", "Awareness", "JSA and PTW exercises", "jsa-pump-maintenance"],
  ["Industrial hygiene", "Developing", "Exposure assessment", "occupational-exposure-assessment"],
  ["ISO 45001", "Training / knowledge", "Formal training"],
  ["ISO 14001", "Training / knowledge", "Formal training"],
  ["Emergency response", "Developing", "Response plan exercise and training", "emergency-response-plan"],
  ["H₂S", "Awareness", "Training"],
  ["Environmental HSE", "Applied knowledge", "Aspect and impact assessment", "environmental-aspects-impacts"],
  ["Quality / NCR", "Developing", "NCR case study", "non-conformance-report"],
];

/** What I did in operations, and what it corresponds to in HSE. */
export const transfers: [string, string][] = [
  ["Operational checks", "Safety inspections"], ["Issue tracking", "Corrective-action tracking"], ["Process gaps", "Non-conformance identification"], ["Follow-up", "CAPA close-out"],
  ["SOP development", "Safe-work procedures"], ["Operational reporting", "HSE reporting"], ["Cross-functional coordination", "Contractor and stakeholder HSE coordination"],
];

export const placements: { place: string; role: string; points: string[] }[] = [
  { place: "Kwara State Ministry of Health", role: "Public Health SIWES / industrial training, six months", points: ["Occupational and environmental health", "Hazard awareness", "Preventive risk management", "Hygiene", "Health-risk communication", "Structured government documentation"] },
  { place: "Nigerian Navy Reference Hospital", role: "Public health and occupational health observership", points: ["Occupational-health hazards", "PPE and workplace precautions", "Toolbox and safety-awareness activities", "Environmental-health risks", "Emergency preparedness", "Preventive controls"] },
  { place: "Upsillon Care Hospital", role: "Nursing assistant training and clinical internship", points: ["PPE and infection prevention", "Hazard recognition", "Safe handling", "Emergency-response procedures", "Documentation", "Escalation"] },
  { place: "Atlantis Pediatric Hospital", role: "Nursing Assistant, Patient Care Representative", points: ["Safety-critical procedures", "PPE compliance", "Hazard recognition and escalation", "Safe handling", "Accurate records", "Risk communication"] },
];

export const priorities = ["Practical HIRA and JSA application", "PTW systems", "LOTO", "Site inspections", "Incident investigation", "HSE audits", "Contractor HSE", "Emergency-response drills", "Process safety", "Oil and gas operations", "Marine and industrial safety", "Quality and HSE integration"];
export const openTo = ["Graduate trainee programmes", "HSE internships and trainee positions", "Junior HSE or safety officer roles", "Occupational health and safety roles", "Industrial and process safety roles", "Quality and HSE roles"];
