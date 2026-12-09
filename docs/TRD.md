# Technical Requirements Document (TRD)

## 1. Technology Stack
- **Framework:** Next.js 16.3+ (App Router architecture with Turbopack bundler)
- **Runtime:** Node.js 24.x (enforced by `package.json`; Vercel adopts it on the next deployment)
- **Language:** TypeScript 5.x (Strict type safety)
- **Styling:** Tailwind CSS 3.4+ & Vanilla CSS with CSS custom properties for dark/light theme switching
- **Animation & Motion:** Framer Motion (respecting `prefers-reduced-motion: reduce`)
- **Icons:** React Icons (`fa6`, `si`, `hi2`, `bs`)
- **Hosting & Deployment:** Vercel / Static Web Server (fully SSG pre-rendered)

## 2. Technical Constraints & Invariants
- **Zero Client-Side Secrets:** No external inference keys or credentials embedded in client bundles.
- **Static Generation (SSG):** All dynamic routes (`/cybersecurity/writeups/[slug]`, `/cybersecurity/labs/[slug]`) implement `generateStaticParams()` to pre-render full HTML.
- **DOM & Hydration Safety:** Root layout uses `suppressHydrationWarning` on `<html>` to support theme injection without layout shift or hydration mismatch.
- **Motion Boundaries:** All Framer Motion `useScroll({ target: ref })` hooks are wrapped in explicit non-static container blocks (`relative w-full min-w-0`).

## 3. Print & PDF Export Architecture
- Defined `@media print` rules in `app/globals.css`:
  - Strips interactive sidebars, header bars, mobile drawer toggles, and copy buttons.
  - Expands modular section cards to 100% width with clean borders and background fills.
  - Implements `break-inside: avoid;` on section cards, code blocks, and markdown tables.

## 4. Build & Gate Verification
- **Static Build:** `npm run build` generates 15 static HTML routes.
- **Type Checking:** `npx tsc --noEmit` validates clean TypeScript code.
- **Tests and evals:** `npm test` runs the Vitest suites under `tests/`.
- **Build runtime trace:** the `prebuild` lifecycle logs `process.version` for local and Vercel build verification.
- **Runtime Standards:** Zero unhandled promise rejections, zero console errors.

## 5. Deployment Configuration
- **Vercel Manifest:** `vercel.json` with `"framework": "nextjs"` to explicitly instruct the Vercel build pipeline to deploy the native `.next` output.

