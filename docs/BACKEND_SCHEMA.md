# Content Architecture & Data Schema (BACKEND_SCHEMA.md)

## 1. Overview
The portfolio operates on structured static JSON content stored in `content/`, providing decoupled content management, type safety, and fast static site generation (SSG).

## 2. Content Schemas

### A. Cybersecurity Writeup (`content/cybersecurity.json`)
```typescript
interface WriteupSection {
  heading: string;
  content: string; // Markdown formatted text, tables, IoC lists, or Sigma rules
  phase?: string;  // Forensic phase tag (e.g., 'Phase 1: Initial Discovery')
  timestamp?: string; // e.g., '2019-03-02 08:14 UTC'
}

interface Writeup {
  slug: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  incidentId?: string;
  severity?: "SEV-1 CRITICAL" | "SEV-2 HIGH" | "SEV-3 MEDIUM" | "SEV-4 LOW";
  relatedProject?: string;
  verdict?: "HOST REBUILD" | "CLEAN & MONITOR" | "CONTAIN & PATCH";
  tools?: string[];
  sections: WriteupSection[];
}
```

### B. Cybersecurity Lab Journal (`content/cybersecurity.json`)
```typescript
interface LabJournal {
  slug: string;
  title: string;
  scenario: string;
  objective: string;
  environment: string;
  methodology: string;
  findings: string;
  lessonsLearned: string;
  sections: WriteupSection[];
}
```
