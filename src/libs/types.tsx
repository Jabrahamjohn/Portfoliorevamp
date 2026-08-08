import { navMenu } from "../libs/data";

export type SectionNameType = (typeof navMenu)[number]["title"] | "Projects" | "Labs" | "Skills";

export type UserDetailsType = {
  name: string;
  email: string;
  message: string;
};

export type ProjectCategory =
  | "security"
  | "security-engineering"
  | "professional"
  | "demonstration";

export type ProjectStatus = "live" | "completed" | "in-progress";

export type ProjectData = {
  projectName: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  problem?: string;
  securityContext?: string;
  approach?: string;
  outcome?: string;
  stackUsed: readonly string[];
  imageUrl: string;
  compressedImg: string;
  url?: string;
  github?: string;
  writeup?: boolean;
};

export type SkillCategory = {
  title: string;
  skills: readonly string[];
};

export type MethodologyStage = {
  stepNumber: string;
  name: "Discover" | "Architect" | "Build" | "Secure" | "Deploy" | "Support";
  summary: string;
  details: string;
  iconName: string;
};

export type CaseStudyData = {
  id: string;
  title: string;
  category: string;
  statusLabel: "Delivered" | "Rebuild / In Progress";
  problem: string;
  role: string;
  analysis: string;
  approach: string;
  architecture: string;
  security: string;
  stackUsed: readonly string[];
  outcome: string;
  evidenceText: string;
  imageUrl?: string;
  url?: string;
  github?: string;
  writeupSlug?: string;
};

export type SecurityCapabilityGroup = {
  title: string;
  items: readonly string[];
};

export type LabJournalEntry = {
  id: string;
  title: string;
  date: string;
  category:
    | "SOC / Monitoring"
    | "Network Security"
    | "Vulnerability Assessment"
    | "Incident Analysis"
    | "Threat Detection"
    | "Application Security"
    | "Security Governance"
    | "CTF / Lab";
  objective: string;
  environment: string;
  tools: readonly string[];
  evidence: string;
  analysis: string;
  findings: string;
  recommendation: string;
  lessonsLearned: string;
  githubUrl?: string;
  writeupUrl?: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  organization: string;
  description: string;
};

export type CertificationCategory =
  | "All"
  | "Cybersecurity & Software"
  | "Networking & Systems"
  | "Professional & Experience";

export type CertificationData = {
  id: string;
  title: string;
  issuer: string;
  category: "Cybersecurity & Software" | "Networking & Systems" | "Professional & Experience";
  status: "Completed" | "In Progress" | "Currently Participating" | "Verified";
  year?: string;
  pdfUrl?: string;
  previewImgUrl?: string;
  credentialUrl?: string;
  certNumber?: string;
  distinction?: string;
  details?: string;
};

export type EducationData = {
  institution: string;
  degree: string;
  status: "Completed" | "In Progress";
  year?: string;
};

export type LabData = {
  platform: string;
  description: string;
  profileUrl?: string;
  status: "Active" | "Ongoing";
};
