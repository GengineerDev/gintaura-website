# Content editing with Sanity

The team edits products, photos, videos, story and farm text, FAQs, contact details and social links in Sanity. Changes appear on the website by themselves, usually within 5 to 10 minutes, once someone visits the page.

Policies, tracking, the contact form and ordering are **not** in Sanity. The website never reads them from there.

## Rules for editors

- **Publish means public.** Drafts stay in Sanity until someone presses Publish.
- **Upload approved material only.** On the Free plan, anyone who has a file's address can open it, even before publishing. Do not upload processing or production footage until it is cleared.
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

## Connecting the project (once)

1. Create a Sanity project on the Free plan with a **public** dataset named `production`.
2. Put the project ID in `studio/project.ts`. It is not secret.
3. On a computer with Node.js 22.21 or newer, signed in to Sanity by an administrator:

   ```bash
   npm run cms:seed
   cd studio
   npm install
   npx sanity login
   npx sanity datasets import seed.ndjson production
   npm run deploy
   ```

   Import once only, before anyone edits. It copies in the website's current content.
4. Test on a Vercel preview: set `SANITY_PROJECT_ID` for the Preview environment only.
5. After approval, set `SANITY_PROJECT_ID` for Production and redeploy.

To disconnect, remove `SANITY_PROJECT_ID` and redeploy.
