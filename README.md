# Dive AI

Dive AI is a learning-path prototype: choose a topic and a starting and target level, explore book suggestions, and find supplementary resources.

## Run locally

Open a terminal inside this folder and run:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`. If port 8000 is in use, use `python3 -m http.server 8001` and open port 8001 instead. In a GitHub Codespace, open the forwarded port URL.

The project is organized into page markup, styles, application logic, and image assets:

```text
index.html       Page structure
style.css        Layout, visual styling, and responsive rules
script.js        Learning path, canvases, and resource interactions
images/          Logo and ocean/creature source artwork
worker/          Optional Cloudflare channel-picture API
DESIGN.md        Visual and interaction guidelines
```

An internet connection is needed for fonts, Tailwind CSS, book catalogs, covers, and online resources.

## Publish with GitHub Pages

Upload the complete contents of this folder to the root of your repository, preserving the `images/` and `worker/` folders. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose the `main` branch and `/ (root)` folder, then save. GitHub will show the website URL when the site is ready.

## Automatic YouTube channel pictures

GitHub Pages only serves static files, so the site uses a small Cloudflare Worker as a private-key proxy. The browser sends up to three already-discovered channel IDs to the Worker. The Worker calls YouTube Data API v3 with a key stored as a Cloudflare secret, then returns only the public profile image URLs. The key is never placed in this repository or sent to visitors. Responses are cached for a day to reduce API use.

### Set up the channel service

1. In Google Cloud, enable **YouTube Data API v3** and create an API key. Restrict the key to that API. Keep its value private.
2. Install Node.js, then from this project run:

   ```bash
   cd worker
   npx wrangler login
   ```

3. Edit `worker/wrangler.toml`. Set `ALLOWED_ORIGINS` to the website origin, for example `"https://YOUR-USERNAME.github.io"` (no repository path or trailing slash). For a custom domain, use that origin instead. Multiple origins can be comma-separated.
4. Deploy the Worker:

   ```bash
   npx wrangler deploy
   ```

5. Add the YouTube key as a Cloudflare secret. Wrangler prompts for its value:

   ```bash
   npx wrangler secret put YOUTUBE_API_KEY
   ```

6. Copy the deployed Worker URL, then set `CHANNEL_API_URL` near the channel code in `script.js` to that URL (for example `https://dive-ai-channel-api.YOUR-SUBDOMAIN.workers.dev`). Commit and publish the updated `script.js` to GitHub Pages.

Once configured, pictures load for everyone automatically. If the Worker or YouTube API is unavailable, the page keeps showing initials or any public record image it already found. The Worker limits requests to three valid channel IDs and caches results, but its endpoint is public; set a reasonable quota in Google Cloud and add a Cloudflare rate-limiting rule if traffic warrants it.

## Current prototype limitations

The example topics have selected books and channels. Other topics use book catalog and public information searches; available results vary, and reading difficulty is not verified. No API can guarantee that every search has three channel results. The short descriptions are written for the example books or derived from catalog metadata for other topics; they are not AI-generated assessments.

This version does not yet include functioning user accounts, a reading calendar, or shareable aquariums. The existing bookcase resets when you start a new topic. This is a static prototype, not a backend login service.
