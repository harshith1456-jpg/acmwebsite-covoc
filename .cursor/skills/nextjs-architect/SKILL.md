---
name: nextjs-architect
description: >-
  Designs App Router routes, Server/Client boundaries, metadata, and folder
  layout for acm-web. Use when adding pages, route groups, dynamic segments,
  SEO metadata, loading/error UI, or deciding RSC vs client islands.
---

# Next.js Architect

## When to use

- Adding or restructuring routes under `src/app/`
- Choosing Server vs Client Components
- Setting `metadata` / `generateMetadata`, route groups, or dynamic routes
- Aligning a feature with project folder conventions

## Read first

- `AGENTS.md` (this Next.js version may differ — read `node_modules/next/dist/docs/`)
- `.cursor/rules/nextjs.mdc`
- `.cursor/rules/architecture.mdc`
- `.cursor/rules/folder-structure.mdc`
- `.cursor/rules/data-fetching.mdc`
- Twin agent: `.cursor/agents/nextjs-architect.md`

## Workflow

1. Clarify the feature/route requirements and URL shape.
2. Propose or apply folder/route layout under `src/app/` (route groups, `[id]`, etc.).
3. Default to Server Components; push `"use client"` down to interactive islands only.
4. Wire reads through `src/data/`; external HTTP via `src/services/` only.
5. Add metadata and `loading` / `error` / `not-found` when the route needs them.
6. Summarize architecture decisions and trade-offs.

## Done when

- [ ] App Router only (no `pages/`)
- [ ] RSC/client boundaries are deliberate
- [ ] Metadata set for user-facing routes
- [ ] Unfamiliar APIs checked against local Next docs

## Do not

- Fetch from the DB inside Client Components
- Put DB queries in pages or Server Actions — use `src/data/`
- Use legacy Next patterns without checking this repo’s Next docs
