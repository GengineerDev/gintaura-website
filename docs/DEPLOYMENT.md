# Deployment

The site runs on Vercel. `main` is the production branch: every merge into `main`
publishes automatically. There is no separate staging site.

## First deployment

1. Merge the approved branch into `main`.
2. In Vercel, choose **Add New > Project** and import `GengineerDev/gintaura-website`.
3. Keep the detected settings (Next.js, repository root). No environment variables are needed.
4. Select **Deploy**, then open the address Vercel shows.

Check in the project's Git settings that the production branch is `main`.

## Environment variables

| Name | When to set it |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://gintaura.com`, when the domain is connected |
| `SITE_INDEXABLE` | `true`, only at public launch |
| `SHOW_DRAFT_CONTENT` | `true`, only while reviewing drafts. Anyone with the address can then read them |
| `META_PIXEL_ID` | The number of the Meta Pixel |
| `GA_MEASUREMENT_ID` | The GA4 ID that starts with `G-` |
| `CONTACT_FORM_ENABLED` | `true`, only after a test message has arrived. The form stays hidden without it |
| `RESEND_API_KEY` | API key from resend.com. Mark it as sensitive |
| `INQUIRY_FROM_EMAIL` | Sender on a domain verified in Resend, such as `website@gintaura.com` |
| `INQUIRY_TO_EMAIL` | Inbox that receives customer messages |

Redeploy after changing a variable. Enter keys only in Vercel, never in Git or chat.

## Turning on tracking and the contact form

Both stay off until the privacy policy is `published` in `policies.ts`, even when
the variables are set. This is deliberate: they handle personal data.

- **Google Analytics:** in the data stream's Enhanced measurement settings, turn off
  page changes based on browser history events. The site sends its own page views,
  so leaving it on counts pages twice.
- **Meta:** use Meta's test events tool to confirm PageView, ViewContent, Contact and
  Lead. Automatic event collection is switched off in the code.
- **Contact form:** verifying the sender domain in Resend needs new DNS records in
  GoDaddy. Get the owner's approval, and do not alter existing email records.
- **Testing the form:** set `CONTACT_FORM_ENABLED=true` for Vercel's Preview environment
  only, send a message from a preview deployment, confirm it arrives and that replying
  works, then set it for Production.
- The form limits repeat messages per server only. If spam appears, add a Vercel
  Firewall rate limit for `/contact`.

## Connecting gintaura.com (after approval)

1. In the Vercel project's domain settings, add `gintaura.com` and `www.gintaura.com`.
2. Make `gintaura.com` the main address and redirect `www` to it.
3. Vercel shows the exact DNS records. Enter only those in GoDaddy.
4. **Do not change MX, TXT or other email records, and do not change nameservers.** Take a screenshot of the existing records first.
5. Wait for Vercel to report the domain as valid. It then sets up HTTPS.
6. Set `NEXT_PUBLIC_SITE_URL`, redeploy, and check both addresses.

## After each deployment

- Open the homepage, a product page and the mobile menu on a phone.
- If something is wrong, use Vercel's rollback to return to the previous deployment.
