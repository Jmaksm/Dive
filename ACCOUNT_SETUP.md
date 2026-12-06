# Dive AI accounts and learning streak

Dive AI is hosted on GitHub Pages, so the site uses Supabase for email/password authentication and the per-user bookcase and check-in data. It does not store passwords or daily page counts in this repository.

## Set up Supabase

1. Create a project at https://supabase.com/dashboard. Wait for it to finish provisioning.
2. In the project, open **SQL Editor**, paste the contents of `supabase-setup.sql`, and run it once. This creates the two tables and row-level security policies. The policies let a signed-in user access only their own rows.
3. In **Authentication → URL Configuration**, set the site URL to `https://jmaksm.github.io/Dive/`, and add that URL to the allowed redirect URLs for confirmation emails.
4. Find the project's URL and **publishable key** (or legacy **anon** key) in the project's Connect/API settings. In `account-config.js`, set `url` and `publishableKey` to those two values. These values are intended for browser use when row-level security is enabled. **Never use or commit the secret or service-role key.**
5. Commit the updated config, publish the site, and try creating an account. If email confirmation is enabled, confirm using the email before signing in. Supabase's built-in email service is intended for testing; configure a production email provider if you need reliable delivery to other users.

In GitHub Codespaces, add the Codespace's forwarded HTTPS URL to the redirect allowlist if you want to test confirmation emails there.

## How it works

- A user clicks **I learned today** once on each day they learn. The streak counts consecutive local calendar days and resets after a missed day. The aquarium's date range starts on the first checked-in day. No daily page counts are collected.
- A user's latest bookcase, topic, and levels are saved to their account. Starting a new topic still clears the old bookcase as requested. Signing out resets the visible collection on that browser.
- Until configuration is complete, the login dialog explains that setup is not finished; the rest of the site remains usable.

## Test before inviting others

Create two test accounts and confirm each sees only their own bookcase and check-ins. Test signing out and back in, a second browser, duplicate check-ins, an interrupted connection, and email confirmation. Verify that a new topic clears the current bookcase. Do not put real user data in the project until these checks pass.
