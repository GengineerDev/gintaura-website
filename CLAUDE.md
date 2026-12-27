@AGENTS.md

# GINTAURA website

Filipino natural-products brand rooted in a family farm in San Pablo, Laguna. Customers include older Filipinos, so keep text large and steps simple. First products: Malunggay Capsules, Powder, Flakes and Tea. The brand is not only about malunggay.

Architecture and phases: `docs/ARCHITECTURE.md`. Launch gates: `docs/LAUNCH_CHECKLIST.md`.

## Content and compliance

- Never invent product information, prices, certifications, health claims, testimonials or brand facts. If it is missing, hide the section or ask.
- No claims that a product treats or prevents disease. No "FDA Approved", "Certified Organic", "Chemical-Free" or "Clinically Proven" without evidence on file.
- The Pedeglorio family owns the San Pablo farm; partners run it under the family. Never link anyone’s health to malunggay.
- The farm has reportedly run for about seven years; the GINTAURA brand is new. Never say the brand is seven years old, state the farm's size, or suggest the farm makes finished supplements.
- Call it "the San Pablo farm", never a factory. No manufacturing claims, and no processing footage or photos, until the owner confirms the activities and permits.
- Unapproved text stays `draft`. Only the owner approves changing it to `published`.
- Do not add checkout, payments or order submission until the owner approves.

## Brand

- Logos come only from `src/config/brand-assets.ts`. Never redraw, recolour, crop or edit files in `GINTAURA-Logo-Kit`, and keep decoration clear of logos.
- Colors and fonts are tokens in `src/app/globals.css`. Use `gold` for lines and shapes, `gold-ink` for text. Check changes in both the light and dark theme.
- Never use stock or generated images as if they showed the farm or products.

## Code

- Pages read products only through `src/features/catalog/queries.ts`, other content through `src/features/content/queries.ts`, and media through `src/features/media/queries.ts`.
- Sanity supplies content when `SANITY_PROJECT_ID` is set, with `src/content` as fallback (`docs/CMS_GUIDE.md`). Never read policies, tracking, contact-form or ordering settings from Sanity.
- Prefer Server Components; add `"use client"` only to the smallest interactive part.
- New external hosts must be added to the Content Security Policy in `next.config.ts`.

- Nothing may collect personal data unless `isPrivacyPolicyPublished()` is true. Do not log personal details.
- Fire a tracking event only when the action really happened.

## Workflow

- Work on a feature branch. Merging to `main` publishes the site, so it needs the owner's approval.
- Do not change GoDaddy DNS.
- Before finishing: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
