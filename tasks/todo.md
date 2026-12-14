# Plan: Animated Moving Lines Background

## Context Anchoring (Existing Codebase)
- [src/app/layout.tsx](file:///c:/Users/NASYAPH1/Documents/GitHub/Portfolio2/src/app/layout.tsx): Sets `<body className="bg-bg-light dark:bg-bg-dark ...">`.
- [src/app/globals.css](file:///c:/Users/NASYAPH1/Documents/GitHub/Portfolio2/src/app/globals.css): Defines Tailwind v4 `@theme inline` tokens (`--color-secondary: #94a684`, `--color-primary: #64748b`, `--color-accent-sage: #a3b18a`, `--color-bg-light: #f1f5f9`, `--color-bg-dark: #12181b`) and `@layer utilities` keyframes.
- [src/app/page.tsx](file:///c:/Users/NASYAPH1/Documents/GitHub/Portfolio2/src/app/page.tsx): Renders `<SmoothScroll>`, `<Navbar />`, and `<main className="relative overflow-x-hidden">` containing `<Hero />`, `<Summary />`, `<Skills />`, `<Experience />`, `<Projects />`, and `<Footer />`.
- Section surfaces in `Summary.tsx`, `Skills.tsx`, `Experience.tsx`, and `Footer.tsx` already use translucent backgrounds (`bg-slate-100/60 dark:bg-white/[0.02]`, `dark:bg-[#12181b]/20`, etc.) while content cards use opaque surfaces (`bg-white dark:bg-surface-dark`), allowing a fixed background layer behind `<main>` to show subtly throughout the page without harming text contrast.

## Architectural & Design Plan
- **Component**: Create a dedicated presentational component `src/components/MovingLinesBackground.tsx` (single-responsibility, `pointer-events-none`, `aria-hidden="true"`).
- **Visual Style (Recommended: Architectural Grid + Traveling Light Beams)**:
  - Subtle fixed grid pattern using existing `--color-primary` / `--color-secondary` tokens at low opacity (calibrated separately for light and dark mode so WCAG contrast on all text remains unaffected).
  - Multiple GPU-composited (`transform: translate3d(...)`) glowing line beams (horizontal & vertical traces in `--color-secondary` / `--color-accent-sage` / `--color-primary` gradients) moving smoothly at varied speeds, lengths, and staggered delays.
  - Radial vignette mask (`mask-image: radial-gradient(...)`) so the grid and moving lines softly fade toward the viewport edges.
- **Performance & Accessibility**:
  - Pure CSS `@keyframes` transforms on composited layers (zero `requestAnimationFrame` JS loop overhead, smooth 60fps on mobile and desktop).
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling beam animations while keeping the subtle static backdrop.
  - Responsive track density (fewer/cleaner lines on mobile vs. desktop).
- **Integration**:
  - Mount `<MovingLinesBackground />` in `src/app/page.tsx` inside `<SmoothScroll>` behind `<main className="relative z-10 overflow-x-hidden">` (and ensure background z-index sits cleanly above `body` background without overlapping foreground content).
  - Add reusable `@keyframes` and reduced-motion rules in `src/app/globals.css`.

## Checklist
- [x] Confirm visual style preference with user (Grid + Traveling Light Beams vs. Diagonal Streaming Lines vs. Flowing Wave Lines)
- [x] Add CSS keyframes and reduced-motion utilities to `src/app/globals.css`
- [x] Create `src/components/MovingLinesBackground.tsx` anchored to theme CSS variables
- [x] Mount `MovingLinesBackground` in `src/app/page.tsx` with clean z-index layering
- [x] Verify with `npx eslint`, `npx tsc --noEmit`, and `npm run build`
- [x] Record review & verification results below

## Review
- **Design & Craft**: Implemented an architectural `64px` grid (`bg-arch-grid`) with radial edge masking and 12 staggered GPU-composited (`translate3d`) horizontal & vertical light beams aligned strictly to the `64px` grid tracks using existing `--color-secondary` (`#94a684`), `--color-accent-sage` (`#a3b18a`), and `--color-primary` (`#64748b`) theme tokens.
- **Responsive & Accessible**: 5 beams marked `desktopOnly` (`hidden md:block`) so mobile viewports stay uncluttered; `aria-hidden="true"`, `pointer-events-none`, and `@media (prefers-reduced-motion: reduce)` disable beam motion for reduced-motion users.
- **Verification Proof**:
  - `npx eslint src/components/MovingLinesBackground.tsx src/app/page.tsx`: passed (0 errors, 0 warnings).
  - `npx tsc --noEmit`: passed (0 errors).
  - `npm run build`: Next.js `16.2.2` Turbopack production build compiled and prerendered `/` and `/_not-found` with exit code 0.
