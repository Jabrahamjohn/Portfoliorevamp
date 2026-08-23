# Implementation Plan & Build Sequence (IMPLEMENTATION_PLAN.md)

## 1. Project Phases

### Phase 1: Architecture & Audit (Completed)
- Audited Next.js App Router, Tailwind CSS tokens, and component tree.
- Resolved Hydration mismatch via `suppressHydrationWarning` on `app/layout.tsx`.
- Cut `feature/card-stacking-and-report-ux` branch from `dev`.

### Phase 2: Incident Command Deck & 2-Column Desktop Grid (Completed)
- Implemented `WriteupSidebar.tsx` with Quick-Metrics, live reading progress bar, active TOC scrollspy, and action deck (Download MD, Print PDF, Share Link).
- Expanded writeup page to `max-w-7xl` 12-column grid (`lg:grid-cols-12`).

### Phase 3: Modular Report Card System (Completed)
- Refactored `WriteupRenderer.tsx` into scannable elevated section cards.
- Integrated Categorized IoC Explorer (`IoCExplorer`) with multi-category filter tabs.
- Integrated Visual Timeline Stream with status markers and phase badges.
- Built copyable code blocks with clipboard error handling and visual feedback.

### Phase 4: Mobile & Tablet Responsiveness (Completed)
- Designed collapsible navigation drawer for mobile and tablet views.
- Verified zero horizontal overflow across 375px, 768px, and 1440px viewports.

### Phase 5: Print Stylesheet & Standards Codification (Completed)
- Added `@media print` rules in `globals.css` with page-break protection.
- Codified Responsive, Mobile Card, Report, and Security standards into `AGENTS.md`.
- Completed multi-tier documentation in `docs/`.
