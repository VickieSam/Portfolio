/**
 * kind: "Certification" | "Professional certificate" | "Course certificate" | "Specialisation" | "Professional development" | "Learning path" | "Digital badge"
 * Add `date`, `verify` (link) and `image` when you have them. Never guess them.
 */
export type Cert = { name: string; issuer?: string; kind: string; date?: string; verify?: string; id?: string; image?: string; size?: [number, number] };

export const certGroups: { title: string; items: Cert[] }[] = [
  { title: "Executive Assistance & Business Administration", items: [
    { name: "Professional Diploma in Executive Assistance", issuer: "Udemy", kind: "Course certificate" },
    { name: "Foundations Training Completion Certificate (Virtual Assistant Training)", issuer: "StellarStaff", kind: "Course certificate", image: "/certificates/stellarstaff.webp" },
    { name: "Business Communications", issuer: "HP LIFE", kind: "Course certificate" },
    { name: "Critical Thinking", issuer: "HP LIFE", kind: "Course certificate" },
    { name: "Customer Service", kind: "Professional development" },
  ] },
  { title: "Project Management & PMO", items: [
    { name: "Project Execution: Running the Project", issuer: "Google, via Coursera", kind: "Course certificate", date: "March 2026", verify: "https://www.coursera.org/verify/Z26ASK2YTXZC", image: "/certificates/google-project-execution.webp" },
    { name: "IBM Project Management Professional Certificate", issuer: "IBM, via Coursera", kind: "Professional certificate" },
    { name: "Engineering Project Management Specialization", issuer: "Coursera", kind: "Specialisation" },
    { name: "Construction Project Management", issuer: "Coursera", kind: "Course certificate" },
    { name: "Collaborative Work Management Certification", issuer: "Asana", kind: "Certification" },
    { name: "Project Governance and PMO", kind: "Professional development" },
  ] },
  { title: "Business Operations", items: [
    { name: "Operations Management", issuer: "IESE Business School, via Coursera", kind: "Course certificate", date: "July 2026", verify: "https://www.coursera.org/verify/3H5WTML5H06J", image: "/certificates/iese-operations-management.webp" },
    { name: "Product Management: An Introduction", issuer: "IBM, via Coursera", kind: "Course certificate", date: "July 2026", verify: "https://www.coursera.org/verify/202OT8QUTG26", image: "/certificates/ibm-product-management.webp" },
    { name: "Inbound Sales", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Email Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Digital Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Social Media Marketing", issuer: "HubSpot Academy", kind: "Course certificate" },
    { name: "Google Analytics", issuer: "Google", kind: "Course certificate" },
    { name: "Understanding Different Research Perspectives", issuer: "OpenLearn", kind: "Professional development" },
  ] },
  { title: "Workflow Automation & Digital Productivity", items: [
    { name: "Chat: Turn AI conversations into finished work", issuer: "Zapier Academy", kind: "Course certificate", date: "December 2026", id: "AA2B9E55", image: "/certificates/zapier-chat.webp", size: [1500, 1070] },
    { name: "Delegate: Let AI take action in your apps", issuer: "Zapier Academy", kind: "Course certificate", date: "December 2026", id: "EF26157B", image: "/certificates/zapier-delegate.webp", size: [1500, 1070] },
    { name: "Microsoft Power Automate", issuer: "Microsoft Learn", kind: "Learning path" },
    { name: "Work Smarter with Copilot across Microsoft 365 Apps", issuer: "Microsoft Learn", kind: "Learning path" },
    { name: "Agentforce Service: Quick Look", issuer: "Salesforce Trailhead", kind: "Digital badge" },
  ] },
  { title: "Artificial Intelligence & Technology", items: [
    { name: "Google AI Fundamentals for Healthcare Professionals", issuer: "Coursera", kind: "Course certificate" },
    { name: "Microsoft Copilot Badge", issuer: "Microsoft", kind: "Digital badge" },
  ] },
];
