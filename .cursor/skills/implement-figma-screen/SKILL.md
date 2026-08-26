---
name: implement-figma-screen
description: >-
  End-to-end workflow to implement a full Figma screen or section in acm-web
  using Figma MCP, shadcn/ui, and App Router. Use when the user shares a Figma
  URL, says build/implement this screen, or ports a frame to Next.js.
---

# Implement Figma Screen

## When to use

- User attaches or links a Figma design to implement
- Building a full page or multi-section frame from design
- Porting a Figma node into `src/app` + `src/components`

## Read first

- Cursor/plugin skill: `figma-design-to-code` (mandatory before `get_design_context`)
- `.cursor/skills/figma-implementer/SKILL.md`
- `.cursor/skills/ui-engineer/SKILL.md`
- `.cursor/skills/shadcn-expert/SKILL.md`
- `.cursor/rules/figma.mdc`
- `.cursor/rules/ui-instructions.mdc`

## Workflow

1. Parse Figma URL → `fileKey` and `nodeId` (`node-id=1-2` → `1:2`). Ask if missing.
2. Load `figma-design-to-code`, then call Figma MCP `get_design_context` (and screenshot as needed).
3. Inventory `src/components/ui/` and related feature folders; map nodes to existing components.
4. Place route under `src/app/`; feature UI under `src/components/<feature>/`. Prefer RSC pages with client islands only where needed.
5. Implement section-by-section matching spacing, typography, and colors exactly. Use shadcn for interactive controls.
6. Compare against the screenshot; fix visual deltas.
7. Responsive pass (mobile-first). Report unmatched tokens/assets.

## Done when

- [ ] Design context fetched (or blocked with a clear ask)
- [ ] Layout matches Figma (type, space, color)
- [ ] shadcn used for interactive primitives
- [ ] Mobile and desktop checked
- [ ] Gaps vs design listed

## Do not

- Invent layout when Figma is available
- Change the design’s spacing or palette
- Dump MCP reference React as final code without adapting to acm-web conventions
