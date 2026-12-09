# Abraham John — Technology Founder & Cybersecurity Analyst Portfolio

Welcome to the repository for Abraham John's personal engineering and cybersecurity incident reporting platform. Built on Next.js 16+ App Router and TypeScript, this platform showcases full-stack systems engineering, interactive threat detection journals, and high-impact incident response writeups.

🔗 **Live Website:** [abrahamjohn.dev](https://github.com/Jabrahamjohn/Portfoliorevamp)

---

## 🚀 Technology Stack

- **Framework:** [Next.js 16+](https://nextjs.org/) (App Router with Turbopack bundler)
- **Language:** [TypeScript 5.x](https://www.typescriptlang.org/) (Strict typing)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & Vanilla CSS with CSS custom properties
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (with reduced motion accessibility support)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/)
- **Data Architecture:** Static typed JSON content models (`content/`) with SSG pre-rendering across all routes
- **Documentation Suite:** Full PRD, TRD, App Flow, UI/UX design tokens, and ADR logs in `docs/`

---

## ✨ Key Features & Architecture

- **Wide 2-Column Incident Command Deck:** `max-w-7xl` 12-column layout for long-form cybersecurity reports with sticky metrics, live reading progress, and interactive scrollspy TOC.
- **Categorized IoC Explorer:** Interactive threat indicator filtering (IPs, file paths, registry keys, accounts) with one-click copy actions.
- **Visual Chronological Timeline:** Incident progression stream with status nodes and timestamp callouts.
- **Mobile-First Responsive Ergonomics:** Zero horizontal overflow, touch-friendly card layouts, and non-intrusive collapsible navigation drawers.
- **Print & PDF Export:** Dedicated `@media print` stylesheet with page-break avoidance for clean document generation.
- **Zero Runtime Warnings:** Clean console and verified static builds across all 15 routes.

---

## 🛠️ Local Development & Setup

### Prerequisites
Make sure you have [Node.js 24.x](https://nodejs.org/) installed.

### Installation & Run
```bash
# 1. Clone the repository
git clone https://github.com/Jabrahamjohn/Portfoliorevamp.git
cd Portfoliorevamp

# 2. Install dependencies
npm install

# 3. Run development server (Turbopack)
npm run dev

# 4. Run production build
npm run build

# 5. Run gate tests and evals
npm test
```

Open your browser and navigate to `http://localhost:3000`.

---

## 📂 Project Structure

```text
├── app/                              # Next.js App Router root
│   ├── layout.tsx                    # Root layout with theme provider & meta
│   ├── page.tsx                      # Home page
│   ├── globals.css                   # Global styles & print stylesheet
│   ├── cybersecurity/
│   │   ├── page.tsx                  # Cybersecurity overview & writeup list
│   │   ├── writeups/[slug]/
│   │   │   ├── page.tsx              # 2-column writeup host page (SSG)
│   │   │   ├── WriteupSidebar.tsx    # Command Deck sidebar component
│   │   │   └── WriteupRenderer.tsx   # Modular section cards renderer
│   │   └── labs/[slug]/page.tsx      # Lab journal view (SSG)
│   ├── engineering/page.tsx          # Software engineering showcase
│   ├── certifications/page.tsx       # Credentials directory
│   ├── cv/page.tsx                   # Curriculum Vitae
│   └── ajnetworks/page.tsx           # AJNetworks entity details
├── content/                          # Static typed JSON content models
├── docs/                             # Engineering documentation suite
│   ├── PRD.md                        # Product Requirements
│   ├── TRD.md                        # Technical Requirements
│   ├── APP_FLOW.md                   # Application Flow & Navigation
│   ├── UI_UX.md                      # UI/UX & Card Stacking Standards
│   ├── BACKEND_SCHEMA.md             # Content Schema & Contracts
│   ├── IMPLEMENTATION_PLAN.md        # Build Phases
│   ├── ARCHITECTURE.md               # System Architecture
│   ├── DECISIONS.md                  # Decision Log (ADRs)
│   ├── CHANGELOG.md                  # Release History
│   └── IMPLEMENTATION_REPORT.md      # Detailed Implementation Report
├── src/components/                   # Shared UI components
├── AGENTS.md                         # Non-negotiable engineering standards
└── package.json                      # Project manifest
```

---

## 📜 Engineering Standards

This project follows the **AJNETWORKS Engineering Standard** codified in [`AGENTS.md`](./AGENTS.md). All pull requests must pass gate tests (`npm run build`, `npx tsc --noEmit`), follow Conventional Commits format, and preserve strict forensic and architectural integrity.
