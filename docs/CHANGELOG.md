# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- **Node.js Runtime:** Require Node.js 24.x for local installs and the next Vercel deployment; log `process.version` before builds.
- **Test Execution:** Add the `npm test` command for the existing gate and eval suites.

## [1.3.1] - 2026-08-23

### Fixed
- **Vercel Output Directory**: Added `vercel.json` specifying `"framework": "nextjs"` to prevent Vercel CLI from searching for legacy Vite `dist` output.

## [1.3.0] - 2026-08-23

### Added
- **Incident Command Deck (`WriteupSidebar.tsx`)**: Quick-metrics summary card, live reading progress bar, active TOC scrollspy with `IntersectionObserver`, and action deck (Download Markdown, Print to PDF, Share link).
- **Categorized IoC Explorer**: Multi-category filter tabs with 1-click clipboard copy and accessible feedback states.
- **Visual Timeline Stream**: Event progression nodes with timestamps and phase tags.
- **Print / PDF Stylesheet**: Dedicated `@media print` rules in `globals.css` with page-break avoidance.
- **Comprehensive Documentation Suite**: Added `PRD.md`, `TRD.md`, `APP_FLOW.md`, `UI_UX.md`, `BACKEND_SCHEMA.md`, `IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`, `DECISIONS.md`, and `IMPLEMENTATION_REPORT.md` in `docs/`.

### Changed
- **Writeup Page Layout**: Transformed `/cybersecurity/writeups/[slug]` from a narrow single-column layout to a `max-w-7xl` 12-column desktop grid (`lg:grid-cols-12`).
- **Section Rendering**: Refactored `WriteupRenderer.tsx` from a monolithic text block into modular, elevated section cards.
- **Mobile Card Ergonomics**: Updated responsive card containers with `min-w-0` to eliminate horizontal overflow.
- **AGENTS.md Standards**: Codified Responsive Design, Mobile Card, Long-Form Report, and Security Content standards.

### Fixed
- **Terminal & Hydration Warnings**: Resolved root HTML hydration mismatch and Framer Motion non-static container scroll calculation warnings.
