# Launch checklist

## Company information

- [ ] Approve mission and vision (`pages.ts`, currently draft)
- [ ] Confirm "approximately seven years" of farm operation (draft)
- [ ] Confirm farm history, size and production details
- [ ] Phone number and address (`business.ts`)
- [x] Facebook and Instagram page addresses
- [ ] New Facebook address, once the `gintaura.ph` username is confirmed active
- [ ] TikTok page address (hidden until then)
- [ ] Registered business name and registration details
- [x] The San Pablo farm belongs to the family (confirmed by the owner, 27 December 2026)
- [x] Business email: gintaura.ph@gmail.com
- [ ] Change it to hello@gintaura.com once that inbox is set up and tested

## Wholesale page

Inquiries only. Keep prices, minimum orders, certifications and export arrangements off the page until each is confirmed with documents on file.

## Each product

- [ ] Description, ingredients, directions, storage and precautions
- [ ] Sizes, quantities, packaging and prices
- [ ] Stock and availability
- [ ] Regulatory requirements and any required label statement checked with a qualified adviser
- [ ] Evidence on file for every claim or certification
- [ ] Approved photos
- [ ] Change `publicationStatus` to `"published"` in `products.ts`

Publishing a product shows its details and allows indexing. It does not enable ordering.

## Policies

- [ ] Fill in the [bracketed] details in `policies.ts`
- [ ] Legal review of privacy, terms, shipping and returns
- [ ] Change each status to `"published"`

## Before ordering can be built and opened

- [ ] Payment methods and provider
- [ ] Delivery areas, fees and estimates (five to seven working days is unconfirmed)
- [ ] Returns, refunds and cancellation steps
- [ ] Who receives and processes orders
- [ ] Owner approval to enable ordering

## Before Meta ads (February 2027)

- [ ] Privacy policy published
- [ ] Meta Pixel and GA4 accounts
- [x] Consent-based tracking built (off until the policy and IDs are ready)
- [ ] Tracking confirmed with the real accounts on gintaura.com
- [ ] Product landing pages published

## Contact form

- [x] Form built (off until the policy and email service are ready)
- [ ] Inbox and person responsible for replies
- [ ] Resend account and sender domain
- [ ] Test message received at the real inbox, then `CONTACT_FORM_ENABLED=true`

## Technical launch

- [ ] Owner approves the website
- [x] gintaura.com connected
- [ ] `SITE_INDEXABLE=true`, and `SHOW_DRAFT_CONTENT` removed
- [ ] Test on a real iPhone and Android phone
