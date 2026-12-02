# Frontend design audit and anti-slop cleanup

Date: 2026-12-02

## Scope

The active application is a small Next.js App Router site centered on `src/components/GodcusboSite.tsx`, with shared slider, gallery, network, mobile navigation, and form components. Confirmed-dead legacy UI had already been removed in `a48f631`; this audit covered the remaining active source, global CSS, package dependencies, routes, and responsive behavior.

## Findings

| Finding | Severity | Evidence | Decision |
|---|---|---|---|
| Glass header/action surface | P1 | `backdrop-blur-xl`, translucent white backgrounds in `GodcusboSite.tsx` and `StickyActionBar.tsx` | Removed blur/transparency; retained solid white header/action surfaces and borders. |
| Decorative motion | P1 | reveal provider, headline rise, network marquee/pop, gallery pulse/scale, card/button lifts, slider zoom | Removed decorative reveal/marquee/lift/pulse/zoom behavior. Retained slider crossfade and menu interaction behavior. |
| Network strip duplication | P1 | `NetworkSlider.tsx` duplicated every location to support an animated marquee | Replaced with one static, responsive list; content and locations unchanged. |
| Gallery loader | P2 | `animate-pulse`, translate reveal, hover image scale | Replaced with flat stable mint placeholder and stable image rendering. |
| Radius/card density | P2 | Many nested rounded-3xl panels and pill controls | Reduced the highest-noise gallery radius and removed decorative card movement. Existing content grouping and brand controls remain. |
| Shared styling | P2 | Effects were spread across component classes and global CSS | Kept existing tokens and removed effects at shared source points rather than adding page overrides. |
| CSS package overhead | P2 | `tw-animate-css` was imported globally but no longer needed | Removed dependency and global import. |
| Narrow viewport | P0 | Home headline previously produced 438px scroll width at 360px | Added a mobile heading size/wrap rule; representative routes now report 360px content width at 360px. |

## Intentional exceptions

- The product slider retains crossfade, swipe, pause/play, keyboard labels, and hover/focus pausing because these communicate image selection and are interactive state changes.
- Solid borders remain on cards, controls, and frames where they separate independent content or provide focus/structure.
- The existing green brand palette remains; arbitrary category colors and gradients were not introduced.
- Existing image assets include gradient definitions in unused SVG artwork; no active CSS/component gradients remain.
- Legal pages and existing factual copy were not rewritten as part of this visual cleanup.

## Verification

- `pnpm lint` passed.
- `pnpm exec tsc --noEmit` passed.
- `pnpm build` passed after cleanup.
- Playwright checked `/`, `/about`, `/products`, `/invest`, `/gallery`, `/quote`, and `/contact` at 360px and 1280px.
- All checked routes reported `scrollWidth === clientWidth`; home was corrected from 438px overflow to 360px.
- Mobile menu opened and was visible through its accessible dialog control.
- Browser scan found no active `backdrop-filter` usage.
- Active `src/app` and `src/components` scan found no gradient, shadow, drop-shadow, text-shadow, or pulsing-animation matches.

## Permanent standards

The reusable rules are in [`.agents/skills/frontend-design-standards/SKILL.md`](../.agents/skills/frontend-design-standards/SKILL.md). Repository-wide discovery is enforced through [`AGENTS.md`](../AGENTS.md).
