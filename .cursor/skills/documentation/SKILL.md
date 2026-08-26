---
name: documentation
description: >-
  Updates README, AGENTS.md, Cursor rules, and architecture docs for acm-web
  with accuracy over volume. Use when docs drift from src/, setup instructions
  change, or agent/rule guidance needs correcting.
---

# Documentation

## When to use

- README or setup docs are wrong or incomplete
- `AGENTS.md`, `.cursor/rules/`, or `.cursor/agents/` need alignment
- Documenting architecture or conventions after a structural change

## Read first

- `AGENTS.md`
- `.cursor/rules/folder-structure.mdc`
- `.cursor/rules/data-fetching.mdc`
- Twin agent: `.cursor/agents/documentation.md`

## Workflow

1. Identify the audience (contributor, agent, reviewer).
2. Verify against the real tree under `src/` — do not invent features.
3. Update only docs that are wrong or missing; prefer short, actionable text.
4. Keep examples matching current paths (`src/data`, `src/services`, co-located `action.ts`).
5. Link to canonical rules instead of duplicating long essays.
6. Summarize doc changes.

## Done when

- [ ] Docs match current code paths
- [ ] Examples are copy-paste accurate
- [ ] No invented APIs or folders
- [ ] Links to data-fetching / UI rules where relevant

## Do not

- Write long essays when a short checklist suffices
- Edit plan files under `.cursor/plans/` unless asked
- Document aspirational structure as if it already exists
