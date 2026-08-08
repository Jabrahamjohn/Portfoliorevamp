import projectImg1 from "../assets/logistics.png";
import greenremedies from "../assets/greenremedies.png";
import projectImg2 from "../assets/audiophile.png";
import projectImg3 from "../assets/crappo.png";
import projectImg4 from "../assets/foodex.png";
import projectImg5 from "../assets/compressed/sirigurusinghsabha.png";
import compressedImg1 from "../assets/compressed/logisticsBlur.jpg";
import compressedImg2 from "../assets/compressed/audiophile.jpg";
import compressedImg3 from "../assets/compressed/crappo.jpg";
import compressedImg4 from "../assets/compressed/foodex.jpg";
import compressedImg5 from "../assets/compressed/sirigurusinghsabha.png";
import projectImg6 from "../assets/compressed/racnyali.png";
import projectImg7 from "../assets/compressed/bli.png";

import type {
  ProjectData,
  SkillCategory,
  CertificationData,
  EducationData,
  LabData,
} from "./types";

// ─── Navigation ─────────────────────────────────────────────

export const navMenu = [
  { id: 1, title: "Home", link: "#" },
  { id: 2, title: "About", link: "#about" },
  { id: 3, title: "Skills", link: "#skills" },
  { id: 4, title: "Projects", link: "#projects" },
  { id: 5, title: "Labs", link: "#labs" },
  { id: 6, title: "Writeups", link: "#writeups" },
  { id: 7, title: "Certifications", link: "#certifications" },
  { id: 8, title: "Contact", link: "#contact" },
] as const;

// ─── Skills (Grouped) ──────────────────────────────────────

export const skillCategories: SkillCategory[] = [
  {
    title: "Security & Analysis",
    skills: [
      "Security Analysis",
      "Network Security",
      "Vulnerability Assessment",
      "Security Auditing",
      "Access Control & IAM",
      "Authentication & Authorization",
      "Incident Response",
      "Compliance-Aware Design",
      "Secure Systems Architecture",
    ],
  },
  {
    title: "Systems & Infrastructure",
    skills: [
      "Linux Administration",
      "Networking & DNS",
      "Nginx",
      "Cloud Infrastructure",
      "Deployment & CI/CD",
      "Cloudflare",
      "Server Hardening",
      "DevSecOps",
    ],
  },
  {
    title: "Development",
    skills: [
      "Python (Django / DRF)",
      "React & TypeScript",
      "SQL (PostgreSQL / MySQL)",
      "REST API Design",
      "Git / GitHub",
      "HTML / CSS / JavaScript",
    ],
  },
];

// ─── Projects ───────────────────────────────────────────────

export const projectsData: ProjectData[] = [
  {
    projectName: "SGSS Medical Fund Portal",
    category: "security",
    status: "live",
    description:
      "A governance-driven medical claims management system with role-based access control, committee workflow enforcement, financial controls, and full audit trail capabilities.",
    problem:
      "A community medical fund needed a secure, transparent system to manage member contributions, claims processing, and committee governance — replacing manual paper-based workflows vulnerable to fraud and accountability gaps.",
    securityContext:
      "Required strict separation between member, committee, and admin roles. Financial transactions demanded audit trails. Committee decisions required multi-step approval workflows with governance guards against self-approval and unauthorized adjudication.",
    approach:
      "Built a full-stack system with Django REST Framework backend and React TypeScript frontend. Implemented django-fsm for rigid state machine transitions on claims lifecycle. Created an immutable GovernanceAuditLog for all state changes. Enforced mode-based access control (Member / Committee / Admin / System contexts).",
    outcome:
      "Deployed to production serving a real community organization. All governance workflows enforced programmatically. Complete audit trail for financial and administrative actions.",
    stackUsed: [
      "Django",
      "DRF",
      "React",
      "TypeScript",
      "PostgreSQL",
      "django-fsm",
      "RBAC",
    ],
    imageUrl: "",
    compressedImg: "",
    url: "",
    github: "",
    writeup: true,
  },
  {
    projectName: "Green Remedies",
    category: "professional",
    status: "completed",
    description:
      "An open-source e-commerce web application for herbal products, built collaboratively with product managers, designers, and developers during an Enoverlab internship.",
    stackUsed: ["React", "TailwindCSS", "Figma", "AOS library", "Kinde Auth"],
    imageUrl: greenremedies,
    url: "https://thegreenremedies.com",
    compressedImg: "",
  },
  {
    projectName: "Gurdwara Siri Guru Singh Sabha Mombasa",
    category: "professional",
    status: "live",
    description:
      "A production community website for a Sikh temple, providing information about events, services, and community activities.",
    stackUsed: ["React", "TailwindCSS", "TypeScript"],
    imageUrl: projectImg5,
    url: "https://sirigurusinghsabha.vercel.app/",
    compressedImg: compressedImg5,
    github: "https://github.com/Jabrahamjohn/sikh-temple-website",
  },
  {
    projectName: "Rotaract Nyali",
    category: "professional",
    status: "live",
    description:
      "A nonprofit organization website for the Rotaract Nyali group, showcasing community service projects and activities.",
    stackUsed: ["React", "TailwindCSS", "TypeScript"],
    imageUrl: projectImg6,
    url: "https://rotaractnyali.org/",
    compressedImg: projectImg6,
  },
  {
    projectName: "Bada Language Institute",
    category: "professional",
    status: "live",
    description:
      "A learning management system and school website for the Bada Language Institute.",
    stackUsed: ["Wix Studio"],
    imageUrl: projectImg7,
    url: "https://www.badaglobal-bli.com/",
    compressedImg: projectImg7,
  },
  {
    projectName: "Transit Flow Logistics",
    category: "demonstration",
    status: "completed",
    description:
      "A fully responsive landing page for a logistics company demonstrating frontend engineering skills.",
    stackUsed: ["React", "TailwindCSS", "Figma"],
    imageUrl: projectImg1,
    url: "https://transit-flow-logistics.netlify.app",
    compressedImg: compressedImg1,
  },
  {
    projectName: "Audiophile E-commerce",
    category: "demonstration",
    status: "completed",
    description:
      "A fully responsive and functional e-commerce website for audio equipment with dynamic routing and cart functionality.",
    stackUsed: ["React", "TailwindCSS", "Framer Motion", "Figma"],
    imageUrl: projectImg2,
    url: "https://audiophile-estore.netlify.app",
    compressedImg: compressedImg2,
  },
  {
    projectName: "Crappo Cryptocurrency",
    category: "demonstration",
    status: "completed",
    description: "A responsive landing page for a cryptocurrency platform.",
    stackUsed: ["HTML", "CSS", "JavaScript"],
    imageUrl: projectImg3,
    url: "https://crappo-crypto-page.netlify.app",
    compressedImg: compressedImg3,
  },
  {
    projectName: "FoodEx Restaurant",
    category: "demonstration",
    status: "completed",
    description:
      "A responsive static restaurant landing page featuring menus, chefs, and blog posts.",
    stackUsed: ["HTML", "CSS", "JavaScript"],
    imageUrl: projectImg4,
    url: "https://foodex-restaurant.netlify.app",
    compressedImg: compressedImg4,
  },
];

// ─── Certifications ─────────────────────────────────────────

export const certificationsData: CertificationData[] = [
  // ── Cybersecurity & Software ──
  {
    id: "cybershujaa-30days",
    title: "CyberShujaa — 30 Days to Hire Challenge",
    issuer: "CyberShujaa",
    category: "Cybersecurity & Software",
    status: "Currently Participating",
    year: "2026",
    details: "Structured cybersecurity career development, practical hands-on security challenges & portfolio building.",
  },
  {
    id: "alx-se-backend",
    title: "ALX Software Engineering Programme (Back-end)",
    issuer: "ALX / Holberton School",
    category: "Cybersecurity & Software",
    status: "Verified",
    year: "2024",
    credentialUrl: "https://intranet.alxswe.com/certificates/TsF68zxfnL",
    pdfUrl: "/certificates/alx-software-engineering-backend.pdf",
    previewImgUrl: "/certificates/previews/alx-software-engineering-backend.png",
    details: "12 Month intensive Software Engineering program specializing in Back-end systems architecture.",
  },
  {
    id: "alx-ai-starter-kit",
    title: "ALX AI Starter Kit",
    issuer: "ALX Africa",
    category: "Cybersecurity & Software",
    status: "Verified",
    year: "2025",
    credentialUrl: "https://savanna.alxafrica.com/certificates/ehERZrSFm7",
    pdfUrl: "/certificates/alx-ai-starter-kit.pdf",
    previewImgUrl: "/certificates/previews/alx-ai-starter-kit.png",
    details: "Certificate of Achievement for artificial intelligence fundamentals, prompt engineering & practical AI workflows.",
  },
  {
    id: "ec-council-ethical-hacking",
    title: "EC Council Ethical Hacking Essentials",
    issuer: "Cyber Shujaa / USIU-Africa / Serianu",
    category: "Cybersecurity & Software",
    status: "Completed",
    year: "2024",
    certNumber: "CS2024-DN2408221639195486",
    distinction: "With Distinction",
    pdfUrl: "/certificates/cybershujaa-ec-council-ethical-hacking.pdf",
    previewImgUrl: "/certificates/previews/cybershujaa-ec-council-ethical-hacking.png",
    details: "Ethical hacking principles, threat identification, network reconnaissance, and vulnerability exploitation.",
  },
  {
    id: "moh-his-security",
    title: "Health Information Systems Security Management",
    issuer: "Ministry of Health Virtual Academy & UoN",
    category: "Cybersecurity & Software",
    status: "Completed",
    year: "2023",
    certNumber: "Serial 5019634385AJ",
    pdfUrl: "/certificates/moh-health-information-systems-security.pdf",
    previewImgUrl: "/certificates/previews/moh-health-information-systems-security.png",
    details: "Healthcare security governance, access management, regulatory compliance, and risk mitigation.",
  },
  {
    id: "cisco-ethical-hacker",
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    category: "Cybersecurity & Software",
    status: "Completed",
    year: "2024",
    pdfUrl: "/certificates/cisco-ethical-hacker.pdf",
    previewImgUrl: "/certificates/previews/cisco-ethical-hacker.png",
    details: "Penetration testing methodologies, vulnerability assessments, exploitation, and security report generation.",
  },

  // ── Networking & Systems ──
  {
    id: "cisco-ccnav7-intro",
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    category: "Networking & Systems",
    status: "Completed",
    year: "2024",
    pdfUrl: "/certificates/cisco-ccnav7-introduction-to-networks.pdf",
    previewImgUrl: "/certificates/previews/cisco-ccnav7-introduction-to-networks.png",
    details: "Switching & routing configurations, IPv4/IPv6 subnetting, OSI model protocols, and network troubleshooting.",
  },
  {
    id: "cisco-network-defense",
    title: "Network Defense",
    issuer: "Cisco Networking Academy",
    category: "Networking & Systems",
    status: "Completed",
    year: "2023",
    pdfUrl: "/certificates/cisco-network-defense.pdf",
    previewImgUrl: "/certificates/previews/cisco-network-defense.png",
    details: "Network security posture, simulated firewall implementation, identity lifecycle management, and PKI.",
  },
  {
    id: "ndg-linux-unhatched",
    title: "NDG Linux Unhatched",
    issuer: "Network Development Group & Cisco",
    category: "Networking & Systems",
    status: "Completed",
    year: "2023",
    pdfUrl: "/certificates/ndg-linux-unhatched.pdf",
    previewImgUrl: "/certificates/previews/ndg-linux-unhatched.png",
    details: "Linux operating system command line interface, user administration, file permissions, and shell utilities.",
  },

  // ── Professional & Experience ──
  {
    id: "alx-virtual-assistant",
    title: "ALX Virtual Assistant Programme",
    issuer: "ALX - The Room",
    category: "Professional & Experience",
    status: "Verified",
    year: "2022",
    credentialUrl: "https://www.virtualbadge.io/certificate-validator?credential=cer-d9b296b2-19c7-4741-ae7e-fb996834",
    certNumber: "cer-d9b296b2-19c7-4741-ae7e-fb996834",
    pdfUrl: "/certificates/alx-virtual-assistant.pdf",
    previewImgUrl: "/certificates/previews/alx-virtual-assistant.png",
    details: "Administrative workflows, professional communications, client management, and productivity toolsuites.",
  },
  {
    id: "rotary-develop-a-speech",
    title: "Develop a Speech",
    issuer: "Rotary International",
    category: "Professional & Experience",
    status: "Verified",
    year: "2026",
    credentialUrl: "https://rotary.org/learn",
    pdfUrl: "/certificates/rotary-develop-a-speech.pdf",
    previewImgUrl: "/certificates/previews/rotary-develop-a-speech.png",
    details: "Leadership development, speech writing, public speaking, and impactful presentation strategies.",
  },
  {
    id: "cisco-discovering-entrepreneurship",
    title: "Discovering Entrepreneurship",
    issuer: "Cisco Networking Academy",
    category: "Professional & Experience",
    status: "Completed",
    year: "2023",
    pdfUrl: "/certificates/cisco-discovering-entrepreneurship.pdf",
    previewImgUrl: "/certificates/previews/cisco-discovering-entrepreneurship.png",
    details: "Business opportunity research, value proposition design, pitch development, and lean startup frameworks.",
  },
  {
    id: "alx-peer-reviewer-letter",
    title: "Volunteer Peer-Reviewer Recognition",
    issuer: "ALX Software Engineering Program",
    category: "Professional & Experience",
    status: "Completed",
    year: "2024",
    distinction: "Graduation Score: 106.16%",
    pdfUrl: "/certificates/alx-se-volunteer-peer-reviewer.pdf",
    previewImgUrl: "/certificates/previews/alx-se-volunteer-peer-reviewer.png",
    details: "Formal recognition for evaluating Foundations Portfolio Projects and mentoring fellow developers.",
  },
  {
    id: "sgs-kenya-it-attachment",
    title: "IT Department Industrial Attachment",
    issuer: "SGS Kenya Limited",
    category: "Professional & Experience",
    status: "Completed",
    year: "2024",
    pdfUrl: "/certificates/sgs-kenya-it-attachment-confirmation.pdf",
    previewImgUrl: "/certificates/previews/sgs-kenya-it-attachment-confirmation.png",
    details: "OS deployments, Intune hardware hash extraction, desktop hardware maintenance, and network support.",
  },

  // ── Academic Qualifications ──
  {
    id: "kcse-education-cert",
    title: "Kenya Certificate of Secondary Education (KCSE)",
    issuer: "Kenya National Examinations Council (KNEC)",
    category: "Academic Qualifications",
    status: "Completed",
    year: "2019",
    distinction: "Mean Grade B (Plain)",
    pdfUrl: "/certificates/kcse-secondary-education-certificate.pdf",
    previewImgUrl: "/certificates/previews/kcse-secondary-education-certificate.png",
    details: "Limyoungsim Good People Mission School • Computer Studies (Grade A), Mathematics (A-), Kiswahili (B), English (B-).",
  },
  {
    id: "kcpe-education-cert",
    title: "Kenya Certificate of Primary Education (KCPE)",
    issuer: "Kenya National Examinations Council (KNEC)",
    category: "Academic Qualifications",
    status: "Completed",
    year: "2015",
    distinction: "371 / 500 Marks",
    pdfUrl: "/certificates/kcpe-primary-education-certificate.pdf",
    previewImgUrl: "/certificates/previews/kcpe-primary-education-certificate.png",
    details: "St. Patricks Neema Academy • Kiswahili (Grade A), English (B+), Mathematics (B+), Social Studies & RE (A-).",
  },
];

// ─── Education ──────────────────────────────────────────────

export const educationData: EducationData[] = [
  {
    institution: "ALX / Holberton School",
    degree: "Software Engineering",
    status: "Completed",
  },
  // CONTENT_REQUIRED: Add verified education here.
  // Example: BSc Mathematics & Computer Science — TUM
];

// ─── Security Labs ──────────────────────────────────────────

export const labsData: LabData[] = [
  {
    platform: "CyberShujaa",
    description:
      "Participating in the 30 Days to Hire Challenge — structured cybersecurity career development program covering practical skills, portfolio building, and interview preparation.",
    status: "Active",
  },
  {
    platform: "TryHackMe",
    description:
      "Hands-on cybersecurity training covering penetration testing fundamentals, network security, and defensive security concepts.",
    status: "Ongoing",
  },
  {
    platform: "Hack The Box",
    description:
      "Practical penetration testing labs and challenges for developing offensive and defensive security skills.",
    status: "Ongoing",
  },
];

// ─── Writeup Data ───────────────────────────────────────────

export const writeupData = {
  title:
    "Security Hardening & Governance Controls in the SGSS Medical Fund Portal",
  date: "August 2026",
  category: "Application Security & Governance",
  summary:
    "A technical writeup examining the security architecture, governance controls, and hardening measures implemented in a production medical fund management system.",
  sections: [
    {
      heading: "Context",
      content:
        "The SGSS Medical Fund Portal is a production system built for a community organization to manage medical claims, member contributions, and committee governance. The system replaced manual paper-based workflows that were vulnerable to fraud, accountability gaps, and inconsistent decision-making. It serves real users with real financial transactions, making security a first-order concern rather than an afterthought.",
    },
    {
      heading: "Security Problem",
      content:
        "The system handles sensitive financial data (member contributions, claim payouts, fund balances) and governance decisions (committee approvals, member admissions). Key risks identified:\n\n• Unauthorized access to financial operations\n• Self-approval of claims by committee members (governance breach)\n• Inconsistent claim lifecycle transitions bypassing required approvals\n• Lack of accountability for administrative decisions\n• Missing audit trail for financial transactions\n• Context confusion between member and committee operations",
    },
    {
      heading: "Threat / Risk Analysis",
      content:
        "The threat model considered:\n\n• Insider threats: Committee members approving their own claims or accessing unauthorized data\n• Privilege escalation: Members accessing committee-level operations through direct URL manipulation\n• State manipulation: Claims bypassing required governance workflow steps\n• Financial integrity: Duplicate payment submissions or unauthorized fund disbursements\n• Audit gaps: Actions taken without traceable accountability",
    },
    {
      heading: "Architecture",
      content:
        "The system uses a Django REST Framework backend with a React TypeScript frontend. PostgreSQL handles persistent storage. The architecture enforces security at multiple layers:\n\n• Backend: Django permission classes, django-fsm state machines, custom governance guards\n• API: Token-based authentication, role-based serializers, context-aware viewsets\n• Frontend: Mode-based UI rendering, route guards, context isolation\n• Database: Row-level permission checks, immutable audit log table",
    },
    {
      heading: "Security Controls Implemented",
      content:
        "Mode-Based Access Control (MBAC)\nThe system enforces strict context separation between four operational modes: Member, Committee, Admin, and System. Each mode has its own navigation, permitted actions, and API scope. A user operating in Member mode cannot access Committee operations even if they hold committee-level permissions — they must explicitly switch context, creating a clear audit signal.\n\nClaim Lifecycle State Machine (django-fsm)\nAll claims follow a rigid, programmatically enforced lifecycle: Draft → Submitted → Under Review → Approved/Rejected → Paid/Appealed. Transitions are guarded by permission checks and cannot be bypassed. Invalid state transitions (e.g., jumping from Draft to Paid) are structurally impossible.\n\nGovernance Guards\nHard-coded backend protections prevent self-approval (a committee member cannot approve their own claim), enforce quorum requirements for financial decisions, and validate that the adjudicating user has the correct committee role.\n\nImmutable Audit Log (GovernanceAuditLog)\nEvery state change, financial transaction, and governance decision is recorded in an append-only audit log with: timestamp, acting user, action type, previous state, new state, and contextual metadata. This log cannot be modified or deleted through the application.",
    },
    {
      heading: "Access Control Deep Dive",
      content:
        "Roles and permissions are handled through Django's permission framework extended with custom committee-specific permissions:\n\n• Members: Can submit claims, view own contribution history, download statements\n• Committee Members: Can review claims, vote on approvals, view fund summaries\n• Treasurer: Additional permissions for payment processing and financial reconciliation\n• Admin: System configuration, user management, audit log access\n\nEach API endpoint validates both the user's role AND their current operating context (mode). Route-level guards on the frontend prevent direct URL access to unauthorized sections, but all enforcement is duplicated on the backend — the frontend is treated as an untrusted client.",
    },
    {
      heading: "Remediation & Hardening",
      content:
        "During development, several security weaknesses were identified and addressed:\n\n• CSRF token handling was hardened for all state-changing API requests\n• Frontend governance guards were synchronized with backend enforcement to prevent UI/backend drift\n• Duplicate payment submission prevention was implemented\n• Role-based verification restrictions were tightened\n• Committee reconciliation workflows were enhanced with notification deep-linking\n• Financial transparency features (share capital exposure, KPI dashboard) were added to support governance oversight",
    },
    {
      heading: "Validation",
      content:
        "Security controls were validated through:\n\n• Automated Django test suites verifying governance rule enforcement\n• React component tests verifying mode-based UI isolation\n• Manual testing of privilege escalation scenarios (direct URL access, API manipulation)\n• Verification that self-approval is blocked at both frontend and backend layers\n• Audit log completeness checks ensuring all state transitions are recorded",
    },
    {
      heading: "Lessons Learned",
      content:
        '1. Security enforcement must be duplicated at every layer — frontend guards are UX, not security\n2. State machines (django-fsm) transform business rules from "guidelines" into structurally enforced constraints\n3. Audit logging should be designed as immutable from day one — retrofitting is far more complex\n4. Mode-based access control prevents the most common governance breach: context confusion\n5. Financial systems require explicit anti-patterns (no self-approval, no duplicate payments) to be coded as hard guards, not soft warnings',
    },
  ],
  tools: [
    "Django",
    "Django REST Framework",
    "django-fsm",
    "React",
    "TypeScript",
    "PostgreSQL",
  ],
  relatedProject: "SGSS Medical Fund Portal",
};
