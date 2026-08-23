# Application Flow Document (APP_FLOW.md)

## 1. Top-Level Navigation Map

```
Portfolio App (/)
│
├── Home / Overview (/)
│   ├── Hero & Identity (AJ)
│   ├── Core Domains Grid (Cybersecurity, Software Engineering, AJNetworks)
│   ├── Featured Projects & Case Studies
│   └── Contact & Resume CTA
│
├── Cybersecurity Domain (/cybersecurity)
│   ├── Incident Writeups Directory
│   │   └── Writeup Detail (/cybersecurity/writeups/[slug])
│   │       ├── Incident Command Deck Sidebar (Sticky TOC, Progress, Metrics, Actions)
│   │       ├── Executive Header
│   │       ├── Modular Forensic Section Cards
│   │       ├── Interactive Categorized IoC Explorer
│   │       ├── Visual Timeline Stream
│   │       └── Clean vs. Rebuild Verdict Card
│   │
│   └── Interactive Lab Journals Directory
│       └── Lab Detail (/cybersecurity/labs/[slug])
│
├── Software Engineering Domain (/engineering)
│   ├── Architecture Case Studies
│   └── Technical Systems & Microservices
│
├── Certifications (/certifications)
│   └── Verifiable Credentials & Badges
│
├── Curriculum Vitae (/cv)
│   └── Professional Experience & Academic Background
│
└── AJNetworks Entity (/ajnetworks)
    └── Engineering Principles, Infrastructure & Standards
```

## 2. Long-Form Writeup User Flow
1. **Landing & Orientation:** User enters `/cybersecurity/writeups/[slug]`. Sticky command deck presents high-level severity (`SEV-1`), target environment, and total sections.
2. **Scannable Reading:** Desktop users can browse the Table of Contents with live highlight tracking; mobile users can toggle the compact top drawer to jump directly to sections.
3. **Evidence Inspection:** User clicks through IoC category filter tabs (`IPv4`, `File Path`, `Registry`, `Compromised Account`) and clicks copy icons to copy forensic indicators.
4. **Export & Sharing:** User clicks "Download .MD" for raw investigation markdown, "Print / PDF" for clean report generation, or "Share" to copy the direct URL.
