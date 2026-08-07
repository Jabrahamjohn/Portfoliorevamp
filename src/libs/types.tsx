import { navMenu } from "../libs/data";

export type SectionNameType = (typeof navMenu)[number]["title"];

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

export type CertificationData = {
  title: string;
  issuer: string;
  status: "Completed" | "In Progress" | "Currently Participating";
  year?: string;
  credentialUrl?: string;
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
