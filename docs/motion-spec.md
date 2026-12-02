# GODCUSBO motion specification

This is the single source of truth for active motion values and reusable motion behavior.

## Brand and layout tokens

| Token | Exact value | Current source |
|---|---|---|
| `--forest` | `#14532d` | Tailwind `green-900` |
| `--action` | `#166534` | Tailwind `green-800` |
| `--action-hover` | `#14532d` | Tailwind `green-900` |
| `--mint` | `#dcfce7` | Tailwind `green-100` |
| `--mint-wash` | `#f0fdf4` | Tailwind `green-50` |
| `--ink` | `#171717` | Tailwind `neutral-900` |
| `--ink-muted` | `#525252` | Tailwind `neutral-600` |
| `--paper` | `#ffffff` | Tailwind white |
| `--line` | `#e5e7eb` | Tailwind `neutral-200` |

Radius, border, z-index, and spacing tokens are defined in `src/app/globals.css:55-92`; their values are additive and do not replace existing utility classes until a later visually verified phase.

## Motion tokens

| Token | Value | Intended use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Reveals and lifts |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Crossfades and route movement |
| `--dur-press` | `120ms` | Press feedback |
| `--dur-hover` | `200ms` | Hover feedback |
| `--dur-reveal` | `280ms` | Small reveal states |
| `--dur-section` | `420ms` | Section motion |
| `--dur-hero` | `520ms` | Hero motion |
| `--stagger` | `60ms` | Stagger, capped at 8 items |
| `--reveal-distance` | `16px` | Reveal rise |
| `--lift-card` | `-4px` | Card hover |
| `--lift-button` | `-2px` | Button hover |
| `--press-scale` | `0.98` | Press state |

The active route system uses `PageTransition`, and viewport content uses `Reveal` from `src/components/motion/Reveal.tsx`. The shared observer reveals each element once at a 16% threshold with an 8% bottom root margin. `ImageReveal` uses the same observer and a 1.04-to-1 image scale for selected editorial photography. `AnimatedHeadline` uses the hero duration and 60ms word stagger.

## Reduced motion

`src/app/globals.css` now disables animation/transition timing, scroll behavior, view transitions, marquees, and network pop motion under `prefers-reduced-motion: reduce`. `src/hooks/use-prefers-reduced-motion.ts` gives JS-driven sliders and counters a runtime signal. Reduced-motion sliders stop autoplay; counters show their final value immediately; CES 70:2017 remains static.

## Prohibited motion

No scroll hijacking, decorative parallax, animated gradients, shadows, floating cards, pulsing badges, continuous marquees, layout-property animation, or loading screens. New motion must use opacity/transform, preserve content without JavaScript, and pass lint, typecheck, build, responsive, and reduced-motion checks.
