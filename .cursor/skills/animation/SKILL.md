---
name: animation
description: >-
  Adds GSAP motion, transitions, and micro-interactions for acm-web while
  respecting prefers-reduced-motion and Figma layout. Use when animating
  sections, hovers, loading states, page transitions, or Three.js-related motion.
---

# Animation

## When to use

- Adding or refining motion on home or feature sections
- Hover, loading, or enter/exit transitions
- Coordinating GSAP (or Three.js) with React Client Components

## Read first

- `.cursor/rules/animation.mdc`
- `.cursor/rules/accessibility.mdc`
- `.cursor/rules/performance.mdc`
- Twin agent: `.cursor/agents/animation.md`
- Reuse patterns under `src/components/home/` when applicable

## Workflow

1. Identify the interaction or section to animate; keep Figma spacing intact.
2. Prefer GSAP (installed). Use Framer Motion only if the user asks or it is added as a dependency.
3. Keep animation in Client Components; leave data fetching on the server.
4. Prefer `transform` and `opacity`; avoid layout thrashing.
5. Ship 2–3 intentional effects, not decorative noise; add reduced-motion fallbacks.
6. Summarize animations added and libraries used.

## Done when

- [ ] Motion lives in a Client Component island
- [ ] Transform/opacity preferred
- [ ] `prefers-reduced-motion` handled
- [ ] Layout/Figma fidelity preserved

## Do not

- Animate the whole page as client for one tween
- Break spacing/layout for animation’s sake
- Default to Framer Motion in this repo
