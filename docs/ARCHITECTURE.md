# System Architecture (ARCHITECTURE.md)

## 1. Directory Structure
```
Portfoliorevamp/
├── app/                              # Next.js App Router root
│   ├── layout.tsx                    # Root layout with theme provider & meta
│   ├── page.tsx                      # Home page
│   ├── globals.css                   # Global styles & print rules
│   ├── cybersecurity/
│   │   ├── page.tsx                  # Cybersecurity overview
│   │   ├── writeups/[slug]/
│   │   │   ├── page.tsx              # 2-column writeup host page (SSG)
│   │   │   ├── WriteupSidebar.tsx    # Command Deck sidebar component
│   │   │   └── WriteupRenderer.tsx   # Modular section cards renderer
│   │   └── labs/[slug]/page.tsx      # Lab journal view (SSG)
│   ├── engineering/page.tsx          # Software engineering showcase
│   ├── certifications/page.tsx       # Credentials directory
│   ├── cv/page.tsx                   # Curriculum Vitae
│   └── ajnetworks/page.tsx           # AJNetworks entity details
├── src/components/                   # Shared UI components (Projects, CaseStudies)
├── content/                          # Static JSON content contracts
├── docs/                             # Project documentation suite
├── AGENTS.md                         # Non-negotiable engineering standards
└── .agents/                          # Agent workspace configuration & skills
```

## 2. Component Hierarchy: Incident Report
```
app/cybersecurity/writeups/[slug]/page.tsx (Server Component)
│
├── Executive Header Banner
│
└── Main Responsive Grid (max-w-7xl lg:grid-cols-12)
    │
    ├── Column 1 (lg:col-span-4): WriteupSidebar (Client Component)
    │   ├── Incident Quick-Metrics Card
    │   ├── Reading Progress Bar (role="progressbar")
    │   ├── Table of Contents (IntersectionObserver Scrollspy)
    │   └── Action Deck (Download MD, Print to PDF, Share Link)
    │
    └── Column 2 (lg:col-span-8): WriteupRenderer (Client Component)
        ├── Modular Elevated Section Cards
        ├── Interactive Categorized IoC Explorer
        ├── Visual Timeline Stream
        ├── Copyable Terminal Code Blocks
        └── Incident Verdict Callout
```
