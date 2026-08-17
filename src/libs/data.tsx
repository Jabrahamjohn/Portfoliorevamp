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
  MethodologyStage,
  CaseStudyData,
  SecurityCapabilityGroup,
  LabJournalEntry,
  TimelineItem,
} from "./types";

// ─── Navigation ─────────────────────────────────────────────

export const navMenu = [
  { id: 1, title: "Home", link: "#" },
  { id: 2, title: "About", link: "#founder" },
  { id: 3, title: "Methodology", link: "#how-i-think" },
  { id: 4, title: "Why Security", link: "#why-security" },
  { id: 5, title: "Case Studies", link: "#case-studies" },
  { id: 6, title: "Security Practice", link: "#security-practice" },
  { id: 7, title: "Lab Journal", link: "#labs" },
  { id: 8, title: "Writeups", link: "#writeups" },
  { id: 9, title: "AJNETWORKS", link: "#ajnetworks" },
  { id: 10, title: "Experience", link: "#timeline" },
  { id: 11, title: "Certifications", link: "#certifications" },
  { id: 12, title: "Contact", link: "#contact" },
] as const;

// ─── SYSTEM 02: Methodology Data (How I Think) ──────────────────────────

export const methodologyData: MethodologyStage[] = [
  {
    stepNumber: "01",
    name: "Discover",
    summary: "Business Problem & Risk Assessment",
    details:
      "Understand the organizational problem, target users, operational constraints, regulatory compliance requirements, technical environment, and potential threat vectors before proposing solutions.",
    iconName: "Search",
  },
  {
    stepNumber: "02",
    name: "Architect",
    summary: "System & Governance Design",
    details:
      "Design resilient application architecture, cloud/server infrastructure, API boundary contracts, role-based access control policies, data schemas, and immutable audit logs.",
    iconName: "DraftingCompass",
  },
  {
    stepNumber: "03",
    name: "Build",
    summary: "Engineering & Implementation",
    details:
      "Develop robust solutions using modern engineering practices, clean code standards, typed interfaces (Django DRF, React, TypeScript, PostgreSQL), and deterministic tooling.",
    iconName: "Code",
  },
  {
    stepNumber: "04",
    name: "Secure",
    summary: "Controls, Auditing & Hardening",
    details:
      "Integrate programmatic security guards, state machine transition enforcement (django-fsm), authentication, authorization, session controls, and vulnerability remediation.",
    iconName: "ShieldCheck",
  },
  {
    stepNumber: "05",
    name: "Deploy",
    summary: "Production Release & Pipeline Operations",
    details:
      "Deploy applications to controlled production environments utilizing Nginx reverse proxies, SSL/TLS encryption, DNS management, and server hardening controls.",
    iconName: "Server",
  },
  {
    stepNumber: "06",
    name: "Support",
    summary: "Monitoring, Scalability & Continuous Defense",
    details:
      "Continuously monitor infrastructure, conduct periodic security audits, maintain system uptime, analyze operational logs, and scale features securely as organizations grow.",
    iconName: "Activity",
  },
];

// ─── Why Security + Systems Differentiator Data ──────────────────────

export const whySecurityFlow = [
  {
    step: "01",
    title: "HOW THE SYSTEM WAS BUILT",
    desc: "Understanding source code, frameworks, and database structures.",
  },
  {
    step: "02",
    title: "HOW COMPONENTS CONNECT",
    desc: "Mapping API boundaries, network protocols, and service integrations.",
  },
  {
    step: "03",
    title: "WHERE TRUST EXISTS",
    desc: "Identifying implicit assumptions, session boundaries, and privilege models.",
  },
  {
    step: "04",
    title: "WHERE CONTROLS CAN FAIL",
    desc: "Pinpointing state bypasses, governance loopholes, and unvalidated inputs.",
  },
  {
    step: "05",
    title: "WHAT THE BUSINESS RISK IS",
    desc: "Quantifying financial loss, data compromise, and operational impact.",
  },
  {
    step: "06",
    title: "HOW THE SYSTEM CAN BE IMPROVED",
    desc: "Engineering programmatic guards, immutability, and defense-in-depth.",
  },
] as const;

// ─── SYSTEM 03: Featured Case Studies (Evidence-Driven) ────────────────

export const caseStudiesData: CaseStudyData[] = [
  {
    id: "sgss-portal",
    title: "SGSS Medical Fund Portal",
    category: "Security & Systems Engineering",
    statusLabel: "Delivered",
    problem:
      "A community medical fund needed a secure, transparent digital platform to manage member contributions, claims processing, and committee governance — replacing manual paper workflows vulnerable to fraud, lost records, and self-approval accountability gaps.",
    role: "Lead Systems Architect & Security Engineer",
    analysis:
      "Analyzed claims lifecycle vulnerabilities. Identified high-risk vectors: self-approval of claims by adjudicators, out-of-order state jumps (e.g. Draft directly to Paid), untracked financial payouts, and lack of tamper-proof audit trails.",
    approach:
      "Modeled Mode-Based Access Control (MBAC) to separate operational contexts (Member, Committee, Admin, System). Designed a deterministic claims lifecycle state machine and append-only audit trail.",
    architecture:
      "Django REST Framework backend connected to PostgreSQL, serving a React TypeScript single-page application. Implemented django-fsm for rigid state transitions and custom permission classes for context isolation.",
    security:
      "Programmatic governance guards block self-approval on claims. Built an append-only GovernanceAuditLog table capturing acting user, timestamp, state delta, and context. CSRF token protection and role-based serializers.",
    stackUsed: [
      "Django",
      "DRF",
      "React",
      "TypeScript",
      "PostgreSQL",
      "django-fsm",
      "RBAC",
      "Nginx",
    ],
    outcome:
      "Deployed to live production serving active community members. Programmatically eliminated self-approval fraud opportunities. 100% of financial and administrative state transitions recorded in immutable audit logs.",
    evidenceText:
      "Deployed live production system. Full technical security writeup published in portfolio.",
    imageUrl: projectImg5,
    url: "https://sirigurusinghsabha.vercel.app/",
    github: "https://github.com/Jabrahamjohn/sikh-temple-website",
    writeupSlug: "sgss-medical-fund-security",
  },
  {
    id: "bada-language-institute",
    title: "Bada Language Institute Digital Platform",
    category: "Software Engineering / LMS & Digital Operations",
    statusLabel: "Delivered",
    problem:
      "An international language institute lacked a centralized digital infrastructure for student onboarding, course information dissemination, application processing, and institutional branding.",
    role: "Technology Lead & Principal Developer",
    analysis:
      "Evaluated student journey bottlenecks, application form conversion rates, cross-device responsiveness, and content management workflows.",
    approach:
      "Architected a responsive learning institute portal and management platform optimizing admissions pipelines and student communication channels.",
    architecture:
      "Designed modern responsive layout with Wix Studio architecture, integrated admissions forms, event calendars, and multi-language support assets.",
    security:
      "SSL/TLS security enforcement, form validation, spam protection, and role-based administrative content access.",
    stackUsed: [
      "Wix Studio",
      "Custom CSS",
      "Form Automation",
      "Analytics",
      "SEO",
    ],
    outcome:
      "Streamlined student inquiries and enrollment workflows. Established a professional digital presence for international student recruitment.",
    evidenceText: "Live web application accessible at badaglobal-bli.com.",
    imageUrl: projectImg7,
    url: "https://www.badaglobal-bli.com/",
  },
  {
    id: "rotaract-nyali",
    title: "Rotaract Club of Nyali Platform",
    category: "Software Engineering / Digital Operations",
    statusLabel: "Delivered",
    problem:
      "A non-profit community service organization needed a centralized portal to showcase community service initiatives, streamline event registration, manage member engagement, and publish public impact reports.",
    role: "Full-Stack Developer & Operations Consultant",
    analysis:
      "Identified friction points in volunteer onboarding, event attendance tracking, and public fundraising transparency.",
    approach:
      "Built a modern, responsive web application highlighting community service projects, leadership structures, and event participation features.",
    architecture:
      "React TypeScript frontend styled with TailwindCSS, utilizing dynamic motion components for enhanced user engagement.",
    security:
      "Secure HTTPS deployment, client-side input validation, and privacy-respecting contact forms.",
    stackUsed: ["React", "TailwindCSS", "TypeScript", "Framer Motion"],
    outcome:
      "Increased volunteer participation visibility, digitized event promotion, and established a centralized information hub for community partners.",
    evidenceText: "Live non-profit platform accessible at rotaractnyali.org.",
    imageUrl: projectImg6,
    url: "https://rotaractnyali.org/",
  },
  {
    id: "transit-flow",
    title: "Transit Flow Logistics System",
    category: "Software Engineering / Demonstration Platform",
    statusLabel: "Delivered",
    problem:
      "Demonstrating high-performance frontend architecture, responsive layout engineering, and modern component design for supply chain and logistics operations.",
    role: "Frontend Engineer",
    analysis:
      "Analyzed mobile responsiveness benchmarks, asset loading performance, and UI layout hierarchy for complex enterprise dashboards.",
    approach:
      "Engineered a modular React UI codebase demonstrating responsive UI patterns, micro-interactions, and accessible styling.",
    architecture:
      "React with TailwindCSS and custom asset compression pipelines for sub-second page loads.",
    security:
      "Client-side route guards, secure asset delivery, and validated user input fields.",
    stackUsed: ["React", "TailwindCSS", "JavaScript", "Figma"],
    outcome:
      "Successfully demonstrated frontend software engineering capabilities with responsive design benchmarks.",
    evidenceText: "Live application deployed on Netlify.",
    imageUrl: projectImg1,
    url: "https://transit-flow-logistics.netlify.app",
  },
];

// ─── SYSTEM 04: Security Practice Capabilities ───────────────────────

export const securityPracticeData: SecurityCapabilityGroup[] = [
  {
    title: "Security Analysis & Assessment",
    items: [
      "Vulnerability Assessment & Penetration Testing",
      "Network Security Architecture & Auditing",
      "Access Control & IAM Governance (MBAC / RBAC)",
      "Compliance-Aware Systems Design",
      "Incident Analysis & Threat Identification",
      "Security Controls Verification",
      "Secure Software Development Lifecycle (SSDLC)",
      "Risk Mitigation & Threat Modeling",
    ],
  },
  {
    title: "Security Engineering & Systems Hardening",
    items: [
      "Secure Application Architecture (Django / React)",
      "Authentication & Session Hardening",
      "Programmatic State Machine Transition Enforcement",
      "Immutable Governance & Transaction Audit Logging",
      "Linux Server Administration & Hardening",
      "Nginx Reverse Proxy & Firewall Configuration",
      "Intune Autopilot & Endpoint Identity Management",
      "Public Key Infrastructure (PKI) & TLS Encryption",
    ],
  },
];

// ─── SYSTEM 04: Security Lab Journal Entries ─────────────────────────

export const labJournalData: LabJournalEntry[] = [
  {
    id: "lab-01",
    title: "Network Reconnaissance & Vulnerability Assessment",
    date: "August 2026",
    category: "Vulnerability Assessment",
    objective:
      "Identify open ports, running services, and misconfigurations on a simulated target environment.",
    environment: "CyberShujaa Practical Lab Network",
    tools: ["Nmap", "Wireshark", "OpenVAS", "Metasploit"],
    evidence:
      "Scan logs, packet capture files (.pcap), and structured risk assessment report.",
    analysis:
      "Executed SYN stealth scans to map network topology. Discovered unpatched service versions and insecure cleartext protocol usage.",
    findings:
      "Identified outdated service ports vulnerable to remote code execution and unencrypted credentials on HTTP endpoints.",
    recommendation:
      "Enforce TLS 1.3 encryption across all internal services, restrict unused ports with firewall rules, and apply security patches.",
    lessonsLearned:
      "Automated vulnerability scanners produce false positives — manual verification with Nmap and manual inspection is essential.",
  },
  {
    id: "lab-02",
    title: "Access Control & State Machine Hardening in Web Applications",
    date: "July 2026",
    category: "Application Security",
    objective:
      "Prevent privilege escalation and illegal state jumps in multi-role governance workflows.",
    environment: "Django DRF & PostgreSQL Test Environment",
    tools: ["Python", "Django", "django-fsm", "Postman", "Burp Suite"],
    evidence:
      "Automated Django test suite output and HTTP request logs attempting direct endpoint parameter tampering.",
    analysis:
      "Simulated self-approval attacks where a committee user attempts to approve their own claim payout via direct API parameter modification.",
    findings:
      "Unprotected API endpoints relying solely on frontend state could be manipulated. Backend state machine guards successfully blocked illegal state jumps.",
    recommendation:
      "Implement django-fsm state machine transitions with explicit backend governance guards enforcing context isolation.",
    lessonsLearned:
      "Frontend access controls are user experience enhancements, not security boundaries — backend enforcement is mandatory.",
  },
  {
    id: "lab-03",
    title: "Linux Server Hardening & Nginx Reverse Proxy Configuration",
    date: "May 2026",
    category: "Network Security",
    objective:
      "Harden Ubuntu Linux server instance and configure secure Nginx reverse proxy with TLS/SSL encryption.",
    environment: "Linux VM (Ubuntu Server) / Nginx / Cloudflare",
    tools: ["UFW Firewall", "Nginx", "Certbot", "OpenSSH"],
    evidence: "SSLLabs A+ rating verification and hardened sshd_config file.",
    analysis:
      "Configured UFW firewall rules permitting only 80, 443, and non-standard SSH ports. Disabled SSH root login and password authentication in favor of ED25519 SSH keys.",
    findings:
      "Default Linux server deployments expose vulnerable default ports and weak SSH cipher suites.",
    recommendation:
      "Apply baseline security benchmarks (CIS Level 1), restrict SSH to key-based auth, and implement rate limiting on web servers.",
    lessonsLearned:
      "Default configurations favor compatibility over security. Hardening must be applied immediately upon provisioning.",
  },
];

// ─── SYSTEM 05: AJNETWORKS Bridge Data ───────────────────────────────

export const ajnetworksData = {
  companyName: "AJNETWORKS",
  tagline: "Technology Consulting & Engineering Delivery",
  description:
    "AJNETWORKS is Abraham John's technology practice for helping organizations turn complex business problems into secure, scalable digital systems.",
  methodology: [
    "Discover",
    "Architect",
    "Build",
    "Secure",
    "Deploy",
    "Support",
  ],
  services: [
    "Systems Architecture & Engineering",
    "Cybersecurity Assessment & Auditing",
    "Full-Stack Web Application Development",
    "Cloud Infrastructure & Server Hardening",
    "Digital Operations & Process Automation",
  ],
  url: "https://ajnetworks.org",
};

// ─── FOUNDER TIMELINE DATA ───────────────────────────────────────────

export const founderTimelineData: TimelineItem[] = [
  {
    year: "2021",
    title: "Founded AJNETWORKS",
    organization: "AJNETWORKS",
    description:
      "Established technology consulting practice focusing on systems architecture, web development, and digital operations for local organizations.",
  },
  {
    year: "2023",
    title: "Systems Engineering & Health IT Security",
    organization: "Ministry of Health Virtual Academy / UoN",
    description:
      "Developed expertise in health information systems security management, data privacy compliance, and infrastructure hardening.",
  },
  {
    year: "2024",
    title: "Software Engineering Specialization & IT Attachment",
    organization: "ALX / Holberton School & SGS Kenya",
    description:
      "Graduated 12-month intensive ALX Software Engineering program (Back-end). Served as Volunteer Peer-Reviewer (Score: 106.16%). Executed IT attachment at SGS Kenya.",
  },
  {
    year: "2024–Present",
    title: "Institutional Technology Leadership",
    organization: "Bada Language Institute / Community Projects",
    description:
      "Led digital platform development for Bada Language Institute and community non-profit portals, managing end-to-end engineering pipelines.",
  },
  {
    year: "2026",
    title: "Consulting-Led Practice & Security Analyst Focus",
    organization: "AJNETWORKS & CyberShujaa",
    description:
      "Advancing cybersecurity specialization through CyberShujaa 30 Days to Hire Challenge while delivering secure systems architecture via AJNETWORKS.",
  },
];

// ─── Legacy Projects Data (Kept for compatibility) ───────────────────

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

// ─── Certifications ─────────────────────────────────────────

export const certificationsData: CertificationData[] = [
  {
    id: "ai-social-media",
    title: "AI Social Media Marketing",
    issuer: "ALX Africa",
    category: "Professional & Experience",
    status: "Verified",
    year: "2026",
    pdfUrl: "/certificates/CERTIFICATE-AI-Social-Media-Marketing-Course.pdf",
    details: "Certificate of Completion for AI Social Media Marketing Course.",
  },
  // ── Cybersecurity & Software ──
  {
    id: "cybershujaa-30days",
    title: "CyberShujaa — 30 Days to Hire Challenge",
    issuer: "CyberShujaa",
    category: "Cybersecurity & Software",
    status: "Currently Participating",
    year: "2026",
    details:
      "Structured cybersecurity career development, practical hands-on security challenges & portfolio building.",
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
    previewImgUrl:
      "/certificates/previews/alx-software-engineering-backend.png",
    details:
      "12 Month intensive Software Engineering program specializing in Back-end systems architecture.",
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
    details:
      "Certificate of Achievement for artificial intelligence fundamentals, prompt engineering & practical AI workflows.",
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
    previewImgUrl:
      "/certificates/previews/cybershujaa-ec-council-ethical-hacking.png",
    details:
      "Ethical hacking principles, threat identification, network reconnaissance, and vulnerability exploitation.",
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
    previewImgUrl:
      "/certificates/previews/moh-health-information-systems-security.png",
    details:
      "Healthcare security governance, access management, regulatory compliance, and risk mitigation.",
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
    details:
      "Penetration testing methodologies, vulnerability assessments, exploitation, and security report generation.",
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
    previewImgUrl:
      "/certificates/previews/cisco-ccnav7-introduction-to-networks.png",
    details:
      "Switching & routing configurations, IPv4/IPv6 subnetting, OSI model protocols, and network troubleshooting.",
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
    details:
      "Network security posture, simulated firewall implementation, identity lifecycle management, and PKI.",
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
    details:
      "Linux operating system command line interface, user administration, file permissions, and shell utilities.",
  },

  // ── Professional & Experience ──
  {
    id: "alx-virtual-assistant",
    title: "ALX Virtual Assistant Programme",
    issuer: "ALX - The Room",
    category: "Professional & Experience",
    status: "Verified",
    year: "2022",
    credentialUrl:
      "https://www.virtualbadge.io/certificate-validator?credential=cer-d9b296b2-19c7-4741-ae7e-fb996834",
    certNumber: "cer-d9b296b2-19c7-4741-ae7e-fb996834",
    pdfUrl: "/certificates/alx-virtual-assistant.pdf",
    previewImgUrl: "/certificates/previews/alx-virtual-assistant.png",
    details:
      "Administrative workflows, professional communications, client management, and productivity toolsuites.",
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
    details:
      "Leadership development, speech writing, public speaking, and impactful presentation strategies.",
  },
  {
    id: "cisco-discovering-entrepreneurship",
    title: "Discovering Entrepreneurship",
    issuer: "Cisco Networking Academy",
    category: "Professional & Experience",
    status: "Completed",
    year: "2023",
    pdfUrl: "/certificates/cisco-discovering-entrepreneurship.pdf",
    previewImgUrl:
      "/certificates/previews/cisco-discovering-entrepreneurship.png",
    details:
      "Business opportunity research, value proposition design, pitch development, and lean startup frameworks.",
  },
];

// ─── Education ──────────────────────────────────────────────

export const educationData: EducationData[] = [
  {
    institution: "ALX / Holberton School",
    degree: "Software Engineering",
    status: "Completed",
  },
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

export const writeupsData = [
  {
    title: "Incident Report: PCAP Network Intrusion Analysis",
    date: "August 2026",
    category: "Network Security & Incident Response",
    summary:
      "A technical incident report detailing a multi-stage intrusion involving a malicious ZIP archive, first-stage command-and-control, and Cobalt Strike deployment.",
    sections: [
      {
        heading: "Executive Summary",
        content:
          "A user Eric was subjected to a phishing email leading to a compromised workstation. The multi-stage intrusion began with the download of a malicious ZIP archive from an external server (attirenepal.com), followed by a burst of TLS connections to three additional external domains (finejewels.com.au, thietbiagt.com, new.americold.com) used to stage further malicious files, then check-in traffic to a first-stage command-and-control (C2) domain, and culminating in the deployment of two Cobalt Strike C2 request. These Cobalt Strike IP addresses used during this session were independently confirmed as known C2 infrastructure via VirusTotal community intelligence. This workstation represents a full macro-to-C2 compromise chain and, if left unmitigated, would have given the attacker persistent remote access to the host.",
      },
      {
        heading: "Scope & Objective",
        content:
          "• Data source analyzed: carnage.pcap\n• Tools used: Wireshark (Follow TCP Stream, Conversations, TLS/HTTP filters), VirusTotal Community\n• Objective: Identify the delivery mechanism, first-stage C2 channel, and Cobalt Strike infrastructure used in the intrusion, extract IOCs, map behavior to MITRE ATT&CK.",
      },
      {
        heading: "Technical Findings",
        content:
          "1. Initial Access / Delivery: The victim host retrieved a ZIP archive from an external server containing a malicious document (chart-1530076591.xls).\n2. First-Stage C2 Channel: Shortly after, the host began issuing regular HTTP POST requests to maldivehost.net, consistent with a shell script used for periodic C2 check-ins.\n3. Cobalt Strike Deployment: Traffic pivoted to two additional external hosts, confirmed as active Cobalt Strike C2 servers (survmeter.live, securitybusinpuff.com).\n4. Secondary Malicious File Downloads: The host established TLS connections to three additional external domains confirmed as involved in malicious file download activity.\n5. Workstation I.P Scanning: The malware identified the compromised machine via api.ipify.org and attempted to spread spam using an SMTP connection to 185.125.204.174:8080.",
      },
      {
        heading: "Impact Assessment",
        content:
          "The identification of live, confirmed Cobalt Strike traffic indicates that the attacker had created an active command channel to the host. Cobalt Strike is often employed for post-exploitation activities, including credential harvesting, lateral movement, and the staging of ransomware or additional payloads. The 12-minute delay between the initial execution of the document and the full Cobalt Strike suggests a swift, likely automated staging chain instead of manual hands-on-keyboard actions at this point in the capture.",
      },
      {
        heading: "Recommendations",
        content:
          "1. Immediate: Immediately block all identified C2 IPs/domains at the perimeter firewall and DNS resolver.\n2. Short-term: Alert on HTTP requests where the Host header does not match the IP's identity.\n3. Long-term: Restrict execution of macros in Office documents originating from the internet, and sandbox all attachments containing Macro Office files before delivery to end users. Mandatory training on unsolicited document downloads from unknown sources.",
      },
    ],
    tools: [
      "Wireshark",
      "Network Analysis",
      "Splunk (SIEM)",
      "Wireshark / PCAP Analysis",
      "Network Miner",
      "Brim",
      "OSINT",
      "Incident Response",
    ],
    relatedProject: "TryHackMe Carnage",
    pdfUrl: "/writeups/Carnage-Incident-Report.md",
  },
  {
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
  },
];

export const writeupData = writeupsData[1];

