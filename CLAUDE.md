@AGENTS.md

# GINTAURA website

Architecture and phases: `docs/ARCHITECTURE.md`. Asset handling: `docs/ASSETS.md`.

- Never invent product information, prices, certifications, health claims, testimonials or brand facts. If it is missing, hide the section or ask.
- Pages read products only through `src/features/catalog/queries.ts`.
- Prefer Server Components; add `"use client"` only to the smallest interactive part.
- Do not configure production deployment or DNS until asked.
- Before finishing: `npm run lint`, `npm run typecheck`, `npm run build`.
