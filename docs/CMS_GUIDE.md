# Content editing with Sanity

**Editing site:** https://gintaura.sanity.studio (sign in with an invited Sanity account)

The team edits products, photos, videos, story and farm text, FAQs, contact details and social links in Sanity. Changes appear on the website by themselves, usually within about 10 minutes. If a page still looks old, wait a little and reload it twice.

Policies, tracking, the contact form and ordering are **not** in Sanity. The website never reads them from there.

## Rules for editors

- **Publish means public.** Drafts stay in Sanity until someone presses Publish.
- **Upload approved material only.** On the Free plan, anyone who has a file's address can open it, even before publishing. Do not upload processing or production footage until it is cleared.
- **Leave unapproved text as a draft.** Turning off "Show on the website" hides it from the site, but published text can still be read directly from Sanity.
- **Do not publish unconfirmed prices or details,** even on a Coming Soon product. The website hides them, but published entries can be read by others directly from Sanity.
- Everyone who can edit can also publish on the Free plan, so invite only people trusted to approve content.
- Sanity blocks "FDA Approved", "Certified Organic", "Chemical-Free" and "Clinically Proven", and warns about medical words. This helps, but it does not replace a review.

## Common tasks

- **Social links:** Contact and social links → paste the address → Publish. An empty box hides the button everywhere on the site.
- **Product:** choose Hidden, Coming Soon or Full details. Full details also needs the approval box ticked.
- **Photo or video on a page:** Photos and videos on pages → choose where it appears → add the file and a description. Videos also need a cover photo.
- **Story and farm text, FAQs:** turn on "Show on the website" only after approval.

## If Sanity is missing or down

- Not configured, or not yet filled: the site uses the content in `src/content`.
- Down: the pages already published stay up as they are, and update again once Sanity is back.
- Down during a new deployment: that deployment starts with the content in `src/content`, then switches back to Sanity by itself. Keep `src/content/business.ts` up to date with the current social links for this reason.

## Reviewing new wording before it goes into Sanity

While `reviewBuiltInContent` in `src/config/content-review.ts` is `true`, Vercel previews of that branch show the text in `src/content`, not Sanity. Production is not affected. After the wording is approved:

1. Update or add the matching entries in Sanity. New since the first import: the `approach`, `farmOrigins`, `wholesaleTeaser`, `wholesaleNextSteps` and `wholesaleNotice` texts, and seven questions. Also add the email address.
2. Set `reviewBuiltInContent` to `false`.

Do this before turning Sanity on in Production. Otherwise the older wording in Sanity replaces the approved text.

## Setup

- Project ID `fllgm1o9`, public dataset `production`. Neither is secret.
- The starting content was imported on 24 December 2026. **Do not import it again.**
- Vercel needs two variables, first for Preview and, after approval, for Production. Redeploy after adding them:

  ```
  SANITY_PROJECT_ID=fllgm1o9
  SANITY_DATASET=production
  ```

- The website needs no Sanity token. Never add one to Vercel or GitHub.
- To disconnect, remove `SANITY_PROJECT_ID` and redeploy.

After changing anything in `studio/`, publish the editing site again from a computer with Node.js 22.21 or newer:

```bash
cd studio
npm install
npx sanity login
npm run deploy
```

For a new, empty Sanity project only: run `npm run cms:seed`, then in `studio/` run `npx sanity datasets import seed.ndjson --dataset production --missing`. `--missing` skips entries that already exist.
