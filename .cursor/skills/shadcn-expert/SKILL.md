---
name: shadcn-expert
description: >-
  Selects, installs, and customizes shadcn/ui and Radix primitives for acm-web.
  Use when adding buttons, forms, dialogs, tables, navigation, variants (CVA),
  theming, or checking src/components/ui before new UI.
---

# shadcn Expert

## When to use

- Adding or customizing a shadcn/ui primitive
- Building forms, dialogs, menus, tabs, or tables from Radix/shadcn
- Aligning theme tokens with design or `globals.css`

## Read first

- `.cursor/rules/ui-instructions.mdc`
- `.cursor/rules/accessibility.mdc`
- `.cursor/rules/components.mdc`
- Twin agent: `.cursor/agents/shadcn-expert.md`

## Workflow

1. Inventory `src/components/ui/` for an existing primitive.
2. If missing, add via the project’s shadcn CLI/registry — do not invent a parallel UI kit.
3. Compose feature UI from primitives + Tailwind; keep wrappers thin and preserve accessible APIs.
4. Use CVA variants when extending; prefer CSS variables / theme tokens over one-off colors.
5. Ensure keyboard and focus behavior from Radix/shadcn remain intact.
6. List components added or customized.

## Done when

- [ ] Checked `src/components/ui/` before adding
- [ ] Used registry/CLI for new primitives
- [ ] A11y defaults preserved (labels, focus, keyboard)
- [ ] Figma matched when a design was specified

## Do not

- Build a parallel button/input/dialog system
- Remove focus outlines without an equivalent visible style
- Hardcode palettes that fight the design or theme
