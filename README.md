# ACM Web

Next.js App Router skeleton with feature-ready folder structure.

## Stack

- Next.js + TypeScript + Tailwind CSS
- shadcn/ui, GSAP, Three.js
- Axios, TanStack Query, Zustand, Zod

## Scripts

```bash
npm install
npm run dev
```

## Structure

See `src/` for the App Router layout, shared layers, and empty `modules/` for feature domains.

Data layers:

- `src/data/` — database helpers only (used by Server Components and Server Actions)
- `src/services/` — external HTTP/API clients only (no DB)
- Co-located `action.ts` — Server Actions next to the Client Component that calls them (Zod-validated; delegate DB work to `src/data`)

See `.cursor/rules/data-fetching.mdc` and `AGENTS.md` for full conventions.
