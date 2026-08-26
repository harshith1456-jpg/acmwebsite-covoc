<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Data fetching & mutations

Follow `.cursor/rules/data-fetching.mdc`:

- **Reads:** Server Components + helpers in `src/data/` (never query the DB in components or actions).
- **External HTTP:** `src/services/` only (no DB).
- **Mutations:** Client Component → co-located `action.ts` (auth + Zod) → `src/data` helpers.

# UI components

Follow `.cursor/rules/ui-instructions.mdc`:

- Prefer shadcn/ui primitives from `src/components/ui/`; no parallel presentational systems.
- When a Figma design is specified, match typography, spacing, and colors exactly.

# Project rules

Always-on rules live in `.cursor/rules/` (one concern each):

| Rule | Concern |
| --- | --- |
| `architecture.mdc` | App Router, feature-first, layers, clean imports |
| `folder-structure.mdc` | Canonical `src/` layout |
| `data-fetching.mdc` | RSC reads, `src/data` / `src/services`, Server Actions + Zod |
| `nextjs.mdc` | RSC/client, metadata, route groups, dynamic routes |
| `figma.mdc` | Exact Figma fidelity; never invent UI |
| `ui-instructions.mdc` | shadcn/ui primitives; no parallel UI systems |
| `components.mdc` | Composition, single responsibility, no duplicated JSX |
| `tailwind.mdc` | Utility-first, mobile-first, no inline CSS |
| `responsive-design.mdc` | Mobile → tablet → laptop → desktop |
| `typescript.mdc` | Strict types, no `any`, Zod at boundaries |
| `accessibility.mdc` | Semantic HTML, labels, keyboard, alt text |
| `performance.mdc` | `next/image`, `next/font`, lazy load, code splitting |
| `animation.mdc` | GSAP preferred, reduced motion |
| `testing.mdc` | `tests/unit`, `integration`, `e2e` |
| `git.mdc` | Commit only when asked; safe history |
| `code-review.mdc` | Severity-ranked review against these rules |

# Project agents

Specialists live in `.cursor/agents/`. Delegate via Task when the work matches:

| Agent | Use for |
| --- | --- |
| `ui-engineer` | Pixel-perfect UI, responsive layout, Tailwind |
| `figma-implementer` | Figma → code (MCP), tokens, Auto Layout |
| `nextjs-architect` | App Router, RSC/client, routes, SEO |
| `shadcn-expert` | shadcn/ui, Radix, theming |
| `animation` | Motion (prefer GSAP in this repo) |
| `performance` | Images, bundles, caching, SSR |
| `code-reviewer` | Read-only review (architecture, bugs, duplication) |
| `testing` | Unit / integration / e2e under `tests/` |
| `documentation` | README, AGENTS, rules accuracy |
| `release-manager` | Ship readiness, changelogs, PR notes |

# Project skills

Playbooks live in `.cursor/skills/<name>/SKILL.md`. They auto-apply from context (no `disable-model-invocation`). Prefer skills for step-by-step workflows; prefer agents for Task delegation.

| Skill | Use for |
| --- | --- |
| `ui-engineer` | Pixel-perfect UI, responsive layout, Tailwind |
| `figma-implementer` | Figma → code (MCP), tokens, Auto Layout |
| `nextjs-architect` | App Router, RSC/client, routes, SEO |
| `shadcn-expert` | shadcn/ui, Radix, theming |
| `animation` | Motion (prefer GSAP in this repo) |
| `performance` | Images, bundles, caching, SSR |
| `code-reviewer` | Read-only review (architecture, bugs, duplication) |
| `testing` | Unit / integration / e2e under `tests/` |
| `documentation` | README, AGENTS, rules accuracy |
| `release-manager` | Ship readiness, changelogs, PR notes |
| `implement-figma-screen` | End-to-end Figma screen → App Router + shadcn |
| `add-feature-page` | New route, feature folder, RSC page + metadata |
| `add-mutation` | Client form → `action.ts` + Zod → `src/data` |
