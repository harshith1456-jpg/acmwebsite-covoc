---
name: ui-engineer
description: >-
  Implements pixel-perfect layouts, responsive Tailwind UI, and shadcn/ui
  composition for acm-web. Use when building or refining screens, sections,
  components, responsive breakpoints, or visual consistency with existing pages.
---

# UI Engineer

## When to use

- Implementing or polishing a screen/section layout
- Fixing responsive (mobile → tablet → laptop → desktop) issues
- Composing feature UI from shadcn primitives
- Matching visual consistency with `src/components/` and `src/app/`

## Read first

- `.cursor/rules/ui-instructions.mdc`
- `.cursor/rules/figma.mdc`
- `.cursor/rules/responsive-design.mdc`
- `.cursor/rules/tailwind.mdc`
- `.cursor/rules/components.mdc`
- Twin agent: `.cursor/agents/ui-engineer.md`

## Workflow

1. Confirm the target screen/component and any Figma reference. If UI work needs a design and none is attached, ask for a Figma link/node before inventing layout.
2. Inventory `src/components/ui/` and existing feature components before adding new UI.
3. Implement with Tailwind utilities + shadcn composition; keep Server Components by default.
4. Write mobile-first base styles, then enhance at `sm` / `md` / `lg` / `xl`.
5. Verify both narrow and wide layouts.
6. Summarize what changed and any unresolved design gaps.

## Done when

- [ ] Used shadcn primitives or a thin wrapper only
- [ ] Spacing/typography match Figma when a design was specified
- [ ] Mobile and desktop layouts checked
- [ ] No parallel custom presentational component system

## Do not

- Invent UI when a Figma design should drive the work
- Duplicate existing shadcn or feature components
- Add `"use client"` unless interactivity, browser APIs, or animation require it
