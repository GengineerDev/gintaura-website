# GINTAURA stock portal

A private web app for GINTAURA and the plantation. It is separate from the public website: its own Vercel project, database and logins.

**Phase 1 (built):** logins, roles, products, sizes, batches, sticker codes, scanning, stock counts, history, warnings and CSV downloads.
**Phase 2 (not built):** orders, packing, couriers, delivery, returns and payment status. No customer details are stored yet. Keep them out of the reason boxes.

## How it stays correct

- The database enforces every rule (`supabase/migrations`). A mistake on a screen cannot give someone extra access.
- Stock is counted from a permanent list of movements. Nobody can edit or delete that list.
- A changed status needs a reason. Two people scanning the same package are recorded once.
- Administrators need an authenticator app as well as a password.

| Action | Administrator | Management | Plantation |
| --- | --- | --- | --- |
| See stock, batches and history | Yes | Yes | Yes |
| Receive new stock, put on hold, report damage | Yes | No | Yes |
| Return to stock, mark missing or left the farm, void a sticker | Yes | No | No |
| Create products, sizes, batches and stickers; manage people | Yes | No | No |
| Download CSV | Yes | Yes | No |

## Setting it up

1. Create a Supabase project named `gintaura-portal`. Choose the Singapore region. Save the database password in a password manager.
2. In **SQL Editor**, run the whole of `supabase/migrations/0001_stock_core.sql` once.
3. Still in SQL Editor, add the first administrator, using their real email address and name:

   ```sql
   insert into public.people (email, full_name, role)
   values ('name@example.com', 'Full Name', 'administrator');
   ```

4. In **Authentication** settings, turn off new sign-ups, set the minimum password length to 12, and keep authenticator-app (TOTP) verification on.
5. In **Authentication > Users**, add a user with that same email address and a temporary password, and mark the email as confirmed.
6. In Vercel, create a **new** project from this repository with the root directory `portal`. Add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` from the Supabase API settings. Never add the secret or `service_role` key.
7. Sign in, set up the authenticator app, and change the temporary password under My account.

To add someone later: add them on the People page, then repeat step 5 for them.

## Before using it for real stock

- [ ] Use a paid Supabase plan with daily backups, and test restoring one
- [ ] Decide the web address inside the QR codes, build that page, then set `STICKER_URL`. Until then, stickers print as TEST
- [ ] Confirm each package size and expiry rule
- [ ] Try the real label paper and the phones used at the plantation
- [ ] Do a physical count and compare it with the portal

## Checks

```bash
npm run lint && npm run typecheck && npm test && npm run build
```

`npm run test:stack` tests the rules against real PostgreSQL and Supabase login services. It needs Docker, and `./test/local-stack.sh up` first each time.
