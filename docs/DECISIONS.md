# Engineering Decisions Log (DECISIONS.md)

## ADR-001: 2-Column Desktop Grid for Long-Form Technical Reports
- **Context:** Previous single-column centered layouts left excessive blank gutters on desktop monitors while cramming content on smaller viewports.
- **Decision:** Implement a `max-w-7xl` 12-column grid on desktop (`lg:grid-cols-12`) with a 4-column sticky Command Deck sidebar and 8-column modular section cards.
- **Trade-offs:** Requires responsive breakpoints for tablet and mobile, converting the sidebar into a compact collapsible drawer.
- **Outcome:** Vastly improved visual density, orientation, and scannability without sacrificing reading comfort.

## ADR-002: Progressive Stacking as an Option, Not a Universal Mandate
- **Context:** Universal sticky card stacking caused content occlusion, scroll trapping, and accessibility friction on mobile devices.
- **Decision:** Codify progressive stacking as a presentation option for visual card collections rather than an absolute rule for all UI elements. Sequential readable cards are preferred for dense analytical reports.
- **Outcome:** Clean, accessible mobile reading experience with zero scroll trapping.

## ADR-003: Client-Side IoC Filtering & Categorization
- **Context:** Long-form writeups containing 20+ forensic indicators were previously dumped into a single Markdown table.
- **Decision:** Build a client-side categorized IoC explorer with filter pills (`ALL`, `IPv4`, `File Path`, `Registry`, `Compromised Account`) and accessible copy actions.
- **Outcome:** Instant filtering without page reload and reduced cognitive load during threat analysis.
