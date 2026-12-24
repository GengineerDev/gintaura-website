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

Redeploy after changing a variable.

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
