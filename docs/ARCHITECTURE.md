# Architecture

Next.js App Router, TypeScript (strict) and Tailwind CSS.

```
scripts/          Makes the first Sanity import file
studio/           Sanity Studio, where the team edits content (separate package)
src/
  app/            Routes, layouts and metadata only; kept thin
  components/     Shared UI and layout
  config/         Site settings, navigation and approved logo paths
  content/        Editable text, products, policies and media lists
  features/       Business areas, each with its own types, data and UI
    catalog/      Products
    content/      Text, FAQs, policies and business details
    media/        Photos and videos
    cms/          Reads and checks content from Sanity
    analytics/    Consent, Meta Pixel, GA4 and campaign labels
    inquiries/    Contact form
public/           Logos, photos and video posters
docs/             Guides
```

## Decisions

- **Features own business logic.** Routes compose features; they do not hold data rules.
- **Content comes from Sanity, with a built-in fallback.** Pages only call the query functions, which use Sanity when `SANITY_PROJECT_ID` is set and `src/content` otherwise. See `CMS_GUIDE.md`.
- **Editors cannot reach the sensitive switches.** Policies, tracking, the contact form and ordering are never read from Sanity.
- **Draft by default.** Unapproved text is marked `draft`, and Coming Soon products have their details removed on the server, so neither can reach a visitor.
- **Unknown stays unknown.** An unconfirmed price is `null` and not purchasable. Claims and certifications require an evidence reference.
- **Money is integer centavos** in PHP. Checkout must recalculate totals on the server and never trust browser prices.
- **Server-first rendering.** Cache Components is on: catalog content can be cached while cart and stock stay live.
- **Design tokens** live in `src/app/globals.css`, so brand colors and fonts change in one place.
- **Dark theme changes colors only.** It overrides tokens in `globals.css`. A color used both for text and for backgrounds has a token for each use. Light is the default, and the choice stays in the visitor's browser, apart from cookie consent.
- **Not indexed by default.** `SITE_INDEXABLE=true` is needed before search engines may list the site.

## Phases

1. **Foundation** - done.
2. **Brand and layout** - done.
3. **Informational pages, SEO and media structure** - done.
4. **Content management** - Sanity project connected and filled. Goes live when `SANITY_PROJECT_ID` is set in Vercel.
5. **Contact form and analytics** - built and switched off. See `DEPLOYMENT.md` for what turns them on. Meta events for carts and purchases arrive with phase 6.
6. **Commerce** - cart, order requests, shipping, payments and order management. Needs the approvals in `LAUNCH_CHECKLIST.md`.

## Known behaviour

- An unknown product address shows the not-found page with `noindex`, but Next.js returns status 200, because Cache Components sends the page shell first. Other unknown addresses return 404.

## Open decisions

- Commerce backend: hosted platform or custom-built
- Payment provider and shipping coverage
- Video hosting
