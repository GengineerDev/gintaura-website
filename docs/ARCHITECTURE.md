# Architecture

Next.js App Router, TypeScript (strict) and Tailwind CSS.

```
src/
  app/            Routes, layouts and metadata only; kept thin
  components/     Shared UI and layout (added when first needed)
  config/         Site-wide settings
  features/       Business areas, each with its own types, data and UI
    catalog/      Products (cart, checkout, etc. join later)
public/           Logos, photos and video posters
docs/             Architecture and asset guide
```

## Decisions

- **Features own business logic.** Routes compose features; they do not hold data rules.
- **Replaceable product source.** Pages call `features/catalog/queries.ts`, so the catalog can move to a CMS or commerce platform later.
- **Unknown stays unknown.** An unconfirmed price is `null` and not purchasable. Claims and certifications require an evidence reference.
- **Money is integer centavos** in PHP. Checkout must recalculate totals on the server and never trust browser prices.
- **Server-first rendering.** Cache Components is on: catalog content can be cached while cart and stock stay live.
- **Design tokens** live in `src/app/globals.css`, so brand colors and fonts change in one place.
- **Not indexed by default.** `SITE_INDEXABLE=true` is needed before search engines may list the site.

## Phases

1. **Foundation** - project setup, structure, catalog types, asset locations.
2. **Brand and layout** - design tokens, header, footer, shared UI, image and video handling.
3. **Content pages** - home, story, farm, contact and policies, using supplied copy.
4. **Catalog** - product listing and detail pages with confirmed data.
5. **Commerce** - cart, checkout, payments, shipping, orders and emails.
6. **Launch readiness** - SEO, accessibility, performance, security, analytics and privacy.
7. **Launch** - Vercel and gintaura.com, only when approved.

## Open decisions

- Commerce backend: hosted platform or custom-built (before Phase 4)
- Payment methods and provider, and shipping coverage (before Phase 5)
- Video hosting (Phase 2)
- Who edits content, and whether a CMS is needed (before Phase 3)
