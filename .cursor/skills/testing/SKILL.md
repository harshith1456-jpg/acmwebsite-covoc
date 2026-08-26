---
name: testing
description: >-
  Adds or fixes unit, integration, and e2e tests under tests/ for acm-web. Use
  when covering Server Actions, data helpers, forms, critical UI flows, or
  diagnosing flaky tests.
---

# Testing

## When to use

- Adding tests for a new feature or bugfix
- Choosing unit vs integration vs e2e
- Stabilizing flaky tests

## Read first

- `.cursor/rules/testing.mdc`
- `.cursor/rules/data-fetching.mdc`
- `.cursor/rules/folder-structure.mdc`
- Twin agent: `.cursor/agents/testing.md`

## Workflow

1. Clarify the behavior that must be guaranteed.
2. Choose the layer: `tests/unit`, `tests/integration`, or `tests/e2e`.
3. Prefer behavior and public APIs over implementation details.
4. For Server Actions: assert Zod validation and success/error outcomes; mock `src/data` helpers (not DB internals in components).
5. Keep production logic in `src/`; do not implement product-only logic inside tests.
6. Report what is covered and what remains untested.

## Done when

- [ ] Tests live under the correct `tests/` layer
- [ ] Assertions focus on behavior
- [ ] Naming mirrors the feature when helpful
- [ ] Failing tests are fixed, not skipped to go green

## Do not

- Scatter tests randomly under `src/` unless project-wide co-location is adopted
- Mock past the wrong boundary (e.g. DB in component tests)
- Skip failing tests to “go green”
