# Dive AI

**Creator:** Julia Maksimowicz  
**Video:** [Add the public or unlisted YouTube URL before submitting]  
**Live site:** https://jmaksm.github.io/Dive/

Dive AI is a website for learners who want a place to begin exploring a subject. Choose a topic and a starting and desired level to view a staged reading path. The path includes books with brief descriptions, a bookcase, YouTube channels, and other resources. The page grows darker as the user scrolls, making the progression feel like a dive. Clicking the logo opens a short ASCII story about curiosity to inspire a student.

Example subjects have curated suggestions. For other subjects the application searches external book catalogs, so suggestions and cover availability vary. The displayed stages are a presentation of search results.

## Requirements

- A modern browser with JavaScript enabled and an internet connection. The site loads Tailwind CSS, fonts, the Supabase JavaScript client, covers, and catalog data over the network.
- Python 3 to run the local static server below. The project can run in `cs50.dev` in which case open the forwarded port when prompted.
- For accounts: a Supabase project configured with the schema and policies in `supabase-setup.sql`. A project URL and **publishable** key are configured in `account-config.js`. These identify the project publicly.
- For channel pictures: the configured Cloudflare Worker and YouTube Data API key, held as a Worker secret. 

## Run the site

From a terminal, obtain the repository and start the static server:

```bash
git clone https://github.com/Jmaksm/Dive.git
cd Dive
python3 -m http.server 8000
```

Open `http://localhost:8000/`, or use the forwarded URL for port 8000 in `cs50.dev`. If port 8000 is already in use, run `python3 -m http.server 8001` and open the forwarded port 8001 instead. Stop the server with Ctrl+C. No Python packages or build step are needed for the website.

The homepage should show a topic field and level sliders. If internet-dependent content fails to load, the interface may still open but external results, images, fonts, login, or channel photos may be unavailable.

## Try it

1. Click the Dive logo and scroll through the backstory; use **Skip story** to leave it.
2. Enter a topic or choose **Quantum Physics**, set the two levels, and submit. Scroll into the path to browse books and supporting resources.
3. Open **My bookcase** to inspect the current collection and mark a book as finished. Starting another topic clears the previous collection.
4. Open **Log in** to create an email/password account or sign in. If confirmation is enabled, follow the email link first. The account stores the current topic, levels, and bookcase. Select **I learned today** to record one check-in per local calendar day; open the days indicator to see the streak. Daily page count is not stored, unlike the streak to encourage showing up, even if briefly, to build a habit!

To use Dive, open the live website. To run a local copy, including in cs50.dev, follow the steps below:
## Configure your own account backend

1. Create a Supabase project and open its **SQL Editor**. Paste and run `supabase-setup.sql` once. It creates `dive_profiles` and `dive_learning_days` and enables policies restricting access to the signed-in user's rows.
2. In **Authentication → URL Configuration**, set the site URL and allow the exact URL where you will open the application, including a forwarded `cs50.dev` URL if applicable. Add the GitHub Pages URL if using the published site.
3. Set `url` and `publishableKey` in `account-config.js` to the new project's URL and publishable key (or legacy anon key). Never put a Supabase secret or service-role key in the repository or browser code.
4. Configure email confirmation and, for general public sign-ups, a custom SMTP provider. Sign up, follow the confirmation email, sign in again, and verify your collection and check-in. Test with two accounts to confirm isolation.

Account confirmation depends on the Supabase project’s email configuration. Its email service is intended for testing and experimentation with databases.

## Configure your own channel-picture service

The optional `worker/` proxy receives up to three already-discovered channel IDs, asks YouTube Data API v3 for public profile images, and returns the image URLs. Without it, the page falls back to initials or other available images.

1. Enable YouTube Data API v3 in Google Cloud and create an API-restricted key. Keep it private.
2. Install Node.js, then from the project root run:

   ```bash
   cd worker
   npx wrangler login
   ```

3. Edit `worker/wrangler.toml` so `ALLOWED_ORIGINS` contains the website origin, such as `https://jmaksm.github.io` (without the `/Dive/` path).
4. Deploy and store the key as a Cloudflare secret:

   ```bash
   npx wrangler deploy
   npx wrangler secret put YOUTUBE_API_KEY
   ```

5. Copy the deployed Worker URL into `CHANNEL_API_URL` in `script.js`. Its endpoint is public; use a suitable API quota and add rate limiting if needed. Never put the YouTube key in browser code or Git.

## Files and tests

- `index.html`, `style.css`, `script.js`: page, design, book paths, visualizations, and resource search.
- `story.css`, `story.js`: scroll-driven backstory and ASCII sea.
- `account.js`, `account-config.js`, `account.css`: account controls, account configuration, check-ins, and the animated streak celebration.
- `images/`: the local source images and logo used by the canvases and page.
- `supabase-setup.sql`: database schema and per-user security policies.
- `worker/`: channel-picture proxy and deployment settings.
- `tests/account.test.cjs`: simulated account and streak tests.
- `DESIGN.md`: implementation decisions, limitations, and AI disclosure.

To run the simulated account test from the project root:

```bash
node tests/account.test.cjs
```

These tests do not connect to the real Supabase project and do not replace a real account and email confirmation test.
