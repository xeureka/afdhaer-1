---
name: motion-design
description: >
  Applies the GODCUSBO global motion system when adding or reviewing scroll
  reveals, image reveals, headings, route entrances, carousels, menus, or
  interactive transitions.
---

# GODCUSBO motion design

Use the existing primitives in `src/components/motion/` and the tokens in `src/app/globals.css`. The motion language is calm, editorial, and short; motion supports comprehension and interaction rather than decorating empty space.

## Approved system

- Standard reveal: opacity 0 to 1 and translateY 16px to 0, `--dur-section` with `--ease-out`.
- Image reveal: the shared reveal plus a restrained 1.04 to 1 scale on the image; keep fixed dimensions and never crop a client image solely for motion.
- Heading reveal: use the existing `AnimatedHeadline`/heading treatment for selected major headings only. Never split Amharic characters or use typewriter/scramble effects.
- Route entrance: use `PageTransition` around route content. It is an entrance enhancement; do not freeze navigation to force an exit animation.
- Stagger: apply to logical groups only, normally 60–100ms, never to every word, table cell, or gallery tile.
- Slider motion: keep pause-on-hover/focus, pause controls, visibility handling, swipe behavior, and no autoplay under reduced motion.

## Implementation rules

- Use `Reveal` for sections and meaningful content groups. It has one shared observer and reveals once.
- Use `ImageReveal` for major editorial photography, not every thumbnail.
- Animate only `opacity` and `transform` unless a native control requires a state-specific color transition.
- Keep header, logo, theme, language, and accessibility controls immediately usable.
- Do not add Lenis, GSAP, Motion, or another dependency unless existing primitives cannot express the interaction and the bundle/performance cost is measured.
- Do not use shadows, gradients, blur filters, animated gradients, floating cards, pulsing badges, continuous marquees, scroll hijacking, or decorative loading screens.

## Reduced motion and performance

- Test `prefers-reduced-motion: reduce` on every new effect. Content must render fully without waiting for an observer or animation.
- Avoid independent scroll listeners. Use the shared observer or CSS transitions.
- Avoid `will-change` unless a measured performance issue justifies it.
- Reserve image dimensions, keep the hero image prioritized, and verify no horizontal overflow or layout shift.

## Review checklist

Before committing motion changes, verify: the effect has a user-facing purpose; the content is visible without JavaScript; duration/easing use tokens; reduced motion disables movement; keyboard focus and autoplay pause behavior remain intact; English and Amharic wrapping is safe; lint, typecheck, build, and representative browser checks pass.
