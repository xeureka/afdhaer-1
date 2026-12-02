---
name: frontend-design-standards
description: >
  Enforces intentional, accessible, consistent, production-grade frontend
  design. Use when creating, modifying, redesigning, reviewing, or
  refactoring any user interface, component, page, layout, form,
  dashboard, navigation element, modal, or design system.
---

# Frontend design standards

Apply these standards to every frontend change in this repository. Preserve business logic, routes, permissions, API contracts, existing workflows, brand identity, and accessibility. Reuse current tokens and components before adding abstractions.

## Anti-slop rules

- Use solid, semantic colors. Do not add gradients, glows, neon effects, rainbow palettes, decorative transparency, or radial background effects.
- Keep color roles intentional: neutral surfaces first, supporting tones second, brand accent only for meaningful emphasis. Never color cards or icons arbitrarily.
- Do not add decorative badges, fake live/verified states, pulsing indicators, emoji-based UI, fingernail borders, corner ornaments, or floating shapes. A status must be real, useful, data-backed, and actionable.
- Avoid glassmorphism, backdrop blur, translucent cards, decorative shadows, and artificial depth. Use solid surfaces, structural borders, typography, alignment, and whitespace.
- Do not make every item a card. Prefer sections, lists, tables, dividers, toolbars, and inline groups. Cards are only for independent content groups.
- Use the existing radius scale. Small controls should have restrained radii; pills are reserved for compact tags or controls with a clear reason.
- Use the existing typeface and type scale. Avoid arbitrary display sizes, excessive bold, uppercase labels, tracking decoration, technical prefixes, or monospace except for technical content. Use tabular numerals for aligned figures.
- Every user-facing sentence must help the user complete a task or understand meaningful context. Remove prompt-derived, redundant, promotional, or obvious copy.
- Use one predictable button hierarchy: primary, secondary, tertiary, and destructive. Do not create competing primary actions or decorative button icons.

## Motion

- Animate only meaningful state changes: focus, loading, opening/closing, selection, or a real data update.
- Do not add decorative entrance reveals, hover lifts/scales, floating elements, pulsing indicators, autoplay background motion, animated gradients, or layout-shifting transitions.
- Keep transitions short and restrained. Animate transform/opacity only when motion is justified. Respect `prefers-reduced-motion` and expose pause controls for autoplay.
- Reuse the repository motion primitives under `src/components/motion/` for route entrance, viewport reveals, and photography. Use the shared CSS tokens in `globals.css`; do not create one-off durations or easings.
- Scroll reveals run once, use one shared `IntersectionObserver`, and keep content visible when JavaScript is unavailable. Reduced motion shows content immediately and disables transforms, autoplay, and smooth scrolling.
- Prefer opacity and transform. Do not animate layout properties, use scroll hijacking, add decorative parallax, or introduce a new animation library when the shared primitives are sufficient.

## Layout and responsive behavior

- Align content to shared container and text axes. Use the existing spacing tokens and a 4px-based rhythm: 4, 8, 12, 16, 20, 24, 32, 40, 48px.
- Do not use fragile absolute positioning, arbitrary negative margins, or wrapper nesting to repair alignment.
- Preserve touch target size, predictable control dimensions, readable line length, and stable loading geometry at mobile, tablet, and desktop widths.

## Icons and copy

- Use the existing `lucide-react` icon system consistently; do not introduce another icon library or emoji UI.
- Icon-only controls require an accessible name. Keep size, stroke, alignment, and spacing consistent.
- Prefer direct labels such as “Users”, “Reports”, “Request a quote”, or “Call us” over marketing phrases such as “Elevate”, “Seamless”, “Unlock”, “Next-generation”, or “Experience the power of”.

## Accessibility

- Preserve or improve WCAG AA contrast, semantic HTML, native labels, keyboard access, visible focus, accessible names, error recovery, dialog focus management, and reduced-motion behavior.
- Never communicate important state by color alone. Do not remove focus indicators for visual reasons.

## Decision framework

Before retaining or adding a visual element, answer: what purpose does it serve; does it improve task completion; does it communicate meaningful information; is it consistent with the system; can spacing/type do the job more simply; is it accessible and useful at every breakpoint; would an experienced product designer intentionally include it? If not, remove it.

## Required checks

Before implementation: inspect the existing tokens, shared components, route behavior, and agent instructions; identify the smallest shared source-of-truth change.

After implementation: run lint, typecheck, build, and available tests; inspect representative desktop/mobile screens; verify keyboard focus, semantic labels, reduced motion, contrast, overflow, loading/error states, and unchanged workflows. Report limitations instead of claiming checks that were not run.
