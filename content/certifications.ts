/**
 * kind: "Certification" | "Professional certificate" | "Course certificate" | "Specialisation" | "Professional development" | "Learning path" | "Digital badge" | "Certificate of completion" | "Statement of participation"
 * Add `date`, `verify` (link) and `image` when you have them. Never guess them.
 */
export type Cert = { name: string; issuer?: string; kind: string; date?: string; verify?: string; id?: string; image?: string; size?: [number, number] };

export type CertGroup = { id: string; title: string; note?: string; items: Cert[] };

export const certGroups: CertGroup[] = [
  { id: "administration", title: "Executive Assistance & Business Administration", items: [
    { name: "Professional Diploma in Executive Assistance", issuer: "Udemy", kind: "Course certificate" },
    { name: "Foundations Training Completion Certificate (Virtual Assistant Training)", issuer: "StellarStaff", kind: "Course certificate", image: "/certificates/stellarstaff.webp" },
    { name: "Business Communications", issuer: "HP LIFE", kind: "Course certificate" },
    { name: "Critical Thinking", issuer: "HP LIFE", kind: "Course certificate" },
    { name: "Customer Service", kind: "Professional development" },
  ] },
  { id: "project-management", title: "Project Management & PMO", items: [
    { name: "Project Execution: Running the Project", issuer: "Google, via Coursera", kind: "Course certificate", date: "March 2026", verify: "https://www.coursera.org/verify/Z26ASK2YTXZC", image: "/certificates/google-project-execution.webp" },
    { name: "IBM Project Management Professional Certificate", issuer: "IBM, via Coursera", kind: "Professional certificate" },
    { name: "Engineering Project Management Specialization", issuer: "Coursera", kind: "Specialisation" },
    { name: "Construction Project Management", issuer: "Coursera", kind: "Course certificate" },
    { name: "Collaborative Work Management Certification", issuer: "Asana", kind: "Certification" },
    { name: "Project Governance and PMO", kind: "Professional development" },
  ] },
  { id: "operations", title: "Business Operations", items: [
    { name: "Operations Management", issuer: "IESE Business School, via Coursera", kind: "Course certificate", date: "July 2026", verify: "https://www.coursera.org/verify/3H5WTML5H06J", image: "/certificates/iese-operations-management.webp" },
    { name: "Product Management: An Introduction", issuer: "IBM, via Coursera", kind: "Course certificate", date: "July 2026", verify: "https://www.coursera.org/verify/202OT8QUTG26", image: "/certificates/ibm-product-management.webp" },
    { name: "Inbound Sales", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Email Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Digital Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Social Media Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Google Analytics", issuer: "Google", kind: "Course certificate" },
    { name: "Understanding Different Research Perspectives", issuer: "OpenLearn", kind: "Professional development" },
  ] },
  { id: "automation", title: "Workflow Automation & Digital Productivity", items: [
    { name: "Chat: Turn AI conversations into finished work", issuer: "Zapier Academy", kind: "Course certificate", date: "December 2026", id: "AA2B9E55", image: "/certificates/zapier-chat.webp", size: [1500, 1070] },
    { name: "Delegate: Let AI take action in your apps", issuer: "Zapier Academy", kind: "Course certificate", date: "December 2026", id: "EF26157B", image: "/certificates/zapier-delegate.webp", size: [1500, 1070] },
    { name: "Engineer: Build AI systems that work reliably at scale", issuer: "Zapier Academy", kind: "Course certificate", date: "January 2027", id: "E770FE66", image: "/certificates/zapier-engineer.webp", size: [1500, 1071] },
    { name: "Microsoft Power Automate", issuer: "Microsoft Learn", kind: "Learning path" },
    { name: "Agentforce Service: Quick Look", issuer: "Salesforce Trailhead", kind: "Digital badge" },
  ] },
  { id: "digital", title: "Digital, AI & Business Systems", items: [
    { name: "Introduction to SAP Environment, Health & Safety (SAP EHS)", issuer: "SAP Learning, course completed", kind: "Professional development" },
    { name: "Work Smarter with Copilot across Microsoft 365 Apps", issuer: "Microsoft Learn", kind: "Learning path" },
    { name: "Google AI Fundamentals", kind: "Course certificate" },
    { name: "Google AI Fundamentals for Healthcare Professionals", issuer: "Coursera", kind: "Course certificate" },
    { name: "Microsoft Copilot Badge", issuer: "Microsoft", kind: "Digital badge" },
  ] },
  { id: "hse", title: "HSE, Occupational Safety & Energy", items: [
    { name: "IOSH Managing Safely", issuer: "IOSH", kind: "Course certificate" },
    { name: "HSE 123 Professional Certificate Programme", kind: "Professional certificate" },
    { name: "Industrial Safety Engineering", issuer: "L&T EduTech, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/85UII5O654DU" },
    { name: "Introduction to HSE Engineering", issuer: "Khalifa University, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/CPZ72XIV9CG7" },
    { name: "Introduction to OSHA: Safety Standards and Compliance", issuer: "Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/H61Y56X6NFLH" },
    { name: "Oil & Gas Industry Operations and Markets", issuer: "Duke University, via Coursera", kind: "Course certificate", date: "September 2026", verify: "https://www.coursera.org/account/accomplishments/verify/Q156DQWV16YC" },
    { name: "Assessing Risk in Engineering, Work and Life", issuer: "OpenLearn, The Open University", kind: "Statement of participation", date: "September 2026", image: "/certificates/openlearn-assessing-risk.webp", size: [800, 1131] },
    { name: "ISO 45001: Occupational Health & Safety Management Systems", kind: "Professional development" },
    { name: "ISO 14001: Environmental Management Systems", kind: "Professional development" },
    { name: "HAZID: Hazard Identification", kind: "Professional development" },
    { name: "Incident Investigation & Root Cause Analysis", kind: "Professional development" },
  ] },
  { id: "health", title: "Emergency Response, Public Health & Healthcare", note: "These show completed training. They are not a licence to practise.", items: [
    { name: "Disaster Preparedness", issuer: "University of Pittsburgh, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/JS7ATR4XE11S" },
    { name: "EMT Foundations", issuer: "University of Colorado System, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/H37NQEFRV67J" },
    { name: "Prepare for the EMT Certification Test", issuer: "University of Colorado System, via Coursera", kind: "Course certificate", date: "September 2026", verify: "https://www.coursera.org/account/accomplishments/verify/X7PXJFF8NS9A" },
    { name: "Quality and Safety in Ambulatory Healthcare Management", issuer: "Johns Hopkins University, via Coursera", kind: "Course certificate", date: "September 2026", verify: "https://www.coursera.org/account/accomplishments/verify/XCR24XG30YIH" },
    { name: "Introduction to Ambulatory Healthcare Management", issuer: "Johns Hopkins University, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/1A8N6Y89B1E0" },
    { name: "Data and Electronic Health Records", issuer: "Johns Hopkins University, via Coursera", kind: "Course certificate", date: "September 2026", verify: "https://www.coursera.org/account/accomplishments/verify/VRL68C2WGWAT" },
    { name: "Electronic Health Records", issuer: "MedCerts, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/XNJ8DAHJ7ZQK" },
    { name: "Medical Terminology I", issuer: "Rice University, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/0O30BOZAZVQ5" },
    { name: "Medical Administrative Assistants and Office Procedures", issuer: "MedCerts, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/EVALBYCYLYS4" },
    { name: "Reimbursement", issuer: "MedCerts, via Coursera", kind: "Course certificate", date: "August 2026", verify: "https://www.coursera.org/account/accomplishments/verify/JR1K6Y70Y30Q" },
    { name: "Nursing Assistant Certificate", issuer: "Upsillon Consult", kind: "Certificate of completion", date: "August 2023", image: "/certificates/upsillon-nursing-assistant.webp", size: [800, 536] },
  ] },
];
