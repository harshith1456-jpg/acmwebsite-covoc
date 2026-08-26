---
name: add-mutation
description: >-
  Implements create/update/delete flows for acm-web via Client Component,
  co-located action.ts (auth + Zod), and src/data helpers. Use when adding forms,
  Server Actions, or any mutation that writes to the database or calls write APIs.
---

# Add Mutation

## When to use

- Adding a form that creates, updates, or deletes data
- Introducing a Server Action for writes
- Wiring client UI to validated server mutations

## Read first

- `.cursor/rules/data-fetching.mdc`
- `.cursor/rules/typescript.mdc`
- `.cursor/rules/accessibility.mdc`
- Twin pattern in `AGENTS.md` (mutations section)

## Workflow

1. Define the input shape and success/error UX with the caller (Client Component).
2. Create the client form/UI that gathers typed input and calls the action.
3. Add co-located `action.ts` with `"use server"`:
   - Authenticate first
   - Validate with Zod (`unknown` → parse)
   - Call `src/data` (and/or `src/services` for external HTTP) — no DB queries in the action
4. Implement the DB helper in `src/data/<feature>.ts`; return typed results.
5. Wire labels, errors, and pending UI accessibly (shadcn form primitives when available).
6. Optionally add integration tests under `tests/integration/` mocking `@/data`.

## Layer reminder

```
src/components/<feature>/form.tsx   # "use client" — calls action
src/components/<feature>/action.ts  # "use server" — auth + Zod + orchestrate
src/data/<feature>.ts               # DB helpers only
src/services/...                    # external HTTP only (if needed)
```

## Done when

- [ ] Mutation is a Server Action in co-located `action.ts`
- [ ] Input validated with Zod before business logic
- [ ] DB access only via `src/data`
- [ ] Client Component is the caller
- [ ] No `any` at the boundary

## Do not

- Run `db.insert` / queries inside `action.ts` or components
- Skip Zod at the Server Action boundary
- Put mutation logic in Client Components that talk to the DB
