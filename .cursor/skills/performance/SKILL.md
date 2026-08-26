---
name: performance
description: >-
  Improves images, bundles, lazy loading, caching, and RSC strategy for acm-web
  Core Web Vitals. Use when optimizing LCP, JS weight, next/image, dynamic
  imports, Three.js/GSAP cost, or server rendering choices.
---

# Performance

## When to use

- Optimizing images, fonts, or heavy client islands
- Reducing bundle size or improving LCP / TTI
- Choosing static vs dynamic rendering or lazy-loading animation/3D

## Read first

- `.cursor/rules/performance.mdc`
- `.cursor/rules/nextjs.mdc`
- `.cursor/rules/data-fetching.mdc`
- Twin agent: `.cursor/agents/performance.md`

## Workflow

1. Identify the performance goal (LCP, JS weight, TTI, etc.).
2. Inspect current routes, components, and dependencies.
3. Prefer Server Components and `src/data/` reads to shrink client JS.
4. Apply smallest high-impact fixes: `next/image`, `next/font`, dynamic import for heavy client-only UI.
5. Measure before large rewrites; report concrete wins and remaining risks.

## Done when

- [ ] Changes map to a stated metric or bottleneck
- [ ] Images/fonts use Next primitives where appropriate
- [ ] Client boundaries minimized
- [ ] Verification notes included (build, Lighthouse, etc.)

## Do not

- Add `useMemo` / `useCallback` by default without need
- Mark whole pages as client for a small interactive piece
- Optimize blindly without inspecting current code
