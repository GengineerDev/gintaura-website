# gintaura-website

Official website of GINTAURA, a Filipino natural-products brand. The current
version is informational: the four malunggay products are shown as Coming Soon,
and there is no cart, checkout, payment or order submission.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

Environment variables are optional and described in `.env.example`.

## Updating content

Once Sanity is connected, the team edits everything below except policies in Sanity (see `docs/CMS_GUIDE.md`). These files then serve as the fallback.

| To change | Edit |
| --- | --- |
| Contact details, social links | `src/content/business.ts` |
| Story, farm, mission and vision text | `src/content/pages.ts` |
| Products, prices, availability | `src/content/products.ts` |
| FAQs | `src/content/faqs.ts` |
| Policies | `src/content/policies.ts` |
| Photos and videos | `src/content/media.ts` |

Text marked `draft` is hidden from the public until it is changed to `published`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Brand assets](docs/ASSETS.md)
- [Photos and videos](docs/MEDIA_GUIDE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Launch checklist](docs/LAUNCH_CHECKLIST.md)
