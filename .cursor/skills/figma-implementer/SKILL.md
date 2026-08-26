---
name: figma-implementer
description: >-
  Converts Figma designs into React/Next.js UI for acm-web with exact spacing,
  typography, colors, hierarchy, and Auto Layout. Use when implementing from a
  Figma URL, node, screenshot, or when matching design tokens via Figma MCP.
---

# Figma Implementer

## When to use

- Building UI from a Figma file, URL, or node id
- Matching Auto Layout, tokens, or design hierarchy in code
- Bridging Figma MCP output to acm-web components

## Read first

- `.cursor/rules/figma.mdc`
- `.cursor/rules/ui-instructions.mdc`
- Twin agent: `.cursor/agents/figma-implementer.md`
- Prefer the Cursor/plugin `figma-design-to-code` skill before `get_design_context`

## Workflow

1. Resolve `fileKey` / `nodeId` from the Figma URL (convert `node-id` hyphens to colons). Ask the user if missing.
2. Fetch design context and screenshot via Figma MCP.
3. Map nodes to existing shadcn primitives (`src/components/ui/`) or feature components; prefer tokens/CSS variables over one-off hex.
4. Implement section-by-section; do not change typography, margins, padding, spacing, or palette from the design.
5. Compare against the screenshot; fix deltas.
6. Report any tokens or assets that could not be matched 1:1.

## Done when

- [ ] Figma MCP context used (or user confirmed no MCP access)
- [ ] Spacing, type, and colors match the design
- [ ] Interactive elements use shadcn where appropriate
- [ ] Gaps vs design are explicitly listed

## Do not

- “Improve” or simplify the design unless asked
- Invent alternate spacing or colors
- Skip asking for a Figma reference when none is provided
