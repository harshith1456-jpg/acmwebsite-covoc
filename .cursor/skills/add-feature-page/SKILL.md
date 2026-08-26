---
name: add-feature-page
description: >-
  Adds a new acm-web feature page or route with App Router layout, metadata,
  feature components, and optional src/data reads. Use when creating a new page,
  section route, dashboard screen, or feature folder under src/app and
  src/components.
---

# Add Feature Page

## When to use

- Creating a new route or marketing/dashboard page
- Scaffolding a feature folder with page + components
- Wiring server-fetched data into a new screen

## Read first

- `.cursor/skills/nextjs-architect/SKILL.md`
- `.cursor/skills/ui-engineer/SKILL.md`
- `.cursor/rules/architecture.mdc`
- `.cursor/rules/folder-structure.mdc`
- `.cursor/rules/nextjs.mdc`
- `.cursor/rules/data-fetching.mdc`
- `.cursor/rules/figma.mdc` (ask for Figma if UI is net-new)

## Workflow

1. Clarify URL, audience, and whether a Figma design exists. Ask for Figma before inventing UI.
2. Plan paths:
   - Route: `src/app/.../page.tsx` (and layout if shared)
   - UI: `src/components/<feature>/`
   - Reads: `src/data/<feature>.ts` if DB-backed
3. Keep the page a thin Server Component: fetch via `@/data`, compose feature components, export `metadata`.
4. Add `"use client"` only for interactive pieces; colocate under the feature folder.
5. Mobile-first responsive layout; reuse shadcn from `src/components/ui/`.
6. Summarize files added and any follow-ups (mutations, tests, SEO).

## Done when

- [ ] Route lives under `src/app/` only
- [ ] Feature UI under `src/components/<feature>/`
- [ ] Metadata set for user-facing pages
- [ ] Data reads go through `src/data/` (never DB in the page)
- [ ] `@/` imports used

## Do not

- Query the DB in the page or components
- Put routes outside `src/app/`
- Build a desktop-only layout without mobile base styles
