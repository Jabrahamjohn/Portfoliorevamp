# UI/UX & Design System Document (UI_UX.md)

## 1. Visual Philosophy & Design Principles
- **Editorial Precision:** Cybersecurity reports should look like high-tier threat intelligence briefs (Mandiant, CrowdStrike, DFIR reports).
- **Legibility Over Novelty:** Content readability is paramount. Animations are subtle and enhance orientation rather than distracting.
- **Dark/Light Mode Harmony:** High-contrast neutral palettes with cybernetic accent colors (Cyan `#06b6d4`, Blue `#3b82f6`, Emerald `#10b981`, Amber `#f59e0b`, Red `#ef4444`).

## 2. Responsive Layout System
- **Desktop ($\ge 1024\text{px}$):** `max-w-7xl` container with 12-column grid:
  - Left `lg:col-span-4`: Sticky Command Deck Sidebar with incident metrics, progress bar, interactive TOC, and action buttons.
  - Right `lg:col-span-8`: Modular elevated section cards.
- **Tablet ($768\text{px} - 1023\text{px}$):** Single-column hybrid layout with a compact top reading bar and collapsible section jump drawer.
- **Mobile ($< 768\text{px}$):** Single-column stream with touch-friendly cards, zero horizontal overflow (`w-full max-w-full min-w-0`), and 44x44px touch targets.

## 3. Card Standards & Stacking Policy
- **Progressive Stacking as an Option:** Progressive sticky card stacking is a presentation option for mobile/tablet collections, not a rigid requirement for every card.
- **No Content Occlusion:** A card stack must never cover unread text or trap user scrolling. If sticky positioning introduces occlusion, the layout must fall back to normal sequential cards.
- **Accessibility:** Respect `prefers-reduced-motion: reduce` by disabling smooth scrolling and scale transforms.
