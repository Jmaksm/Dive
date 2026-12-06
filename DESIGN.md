# Dive AI: design and implementation

## Overview

Dive AI is a static browser application published on GitHub Pages. `index.html` supplies the page structure, and `style.css` defines the layout and visual theme. `script.js` owns the topic and level state, book retrieval, bookcase rendering, resource links, and scroll-driven ASCII canvases. `images/` holds the source imagery sampled by the visualizations and the logo.

`story.js` and `story.css` implement the logo-triggered, scroll-driven backstory. `account.js` adds the account controls and streak display; `account-config.js` holds the public Supabase project configuration, and `aquarium.css` styles those controls. The older `aquarium.js` is still included as a separate visual experiment, but the current account display draws its animation in `account.js`. The `worker/src/index.js` Cloudflare Worker retrieves public YouTube profile pictures using a server-side secret. The browser can fall back to initials when it cannot get a picture.

`supabase-setup.sql` defines `dive_profiles`, containing each account's current topic, levels, and bookcase JSON, and `dive_learning_days`, containing one row per user and date. Supabase Auth handles email/password authentication. Row-level security policies tie each table's rows to `auth.uid()`; the publishable key is not a substitute for those policies.

## Key decisions and tradeoffs

### A path with a beginning and an end

The two sliders store `currentLevel` and `targetLevel`. Curated example books have stage indices; custom catalog results are distributed across the selected span. The frontier footer is gated by the selected target and the existence of visible books. This makes the range easy to explore, but a catalog does not prove that a book is appropriate for a given level. The labels are guidance rather than verified difficulty classifications.

### Catalog search and external services

`fetchReadingPath()` uses curated lists for example topics. For other topics, with the Gemini key unset, it calls `fallbackToOpenLibrarySearch()`, which queries Open Library and Google Books. This avoids inventing bibliographic records as the default, but catalog matches can still be irrelevant or incomplete. The optional Gemini path is not configured by default. Channel recommendations combine curated records or public-record discovery with an optional Worker for images; the Worker uses a secret key so visitors do not receive it. External services can fail, be rate-limited, or return fewer than three results.

### One active collection

`fetchReadingPath()` clears the bookcase when a new topic is submitted. `syncPathBooksToBookcase()` adds the current path's titles, and the account module can save and restore the current collection. The design aims to keep attention on one path, at the cost of replacing rather than preserving a multi-topic library. Switching between tasks has documented time costs, but this project has not measured whether its one-path design improves learning outcomes.

### A visual descent on a static site

Canvas code samples the image assets and renders the ocean and creatures as characters; scroll position controls changes in depth and the horizontal book roster. Separate story files keep the logo-triggered narrative from taking over the normal page. These choices make the theme part of navigation, but animation and image processing add complexity, and accessibility, performance, and reduced-motion behavior need continued testing.

### Public frontend, private per-user data

A static site is straightforward to deploy, while Supabase provides authentication and storage. In `account.js`, `queueSave()` serializes profile writes and `loadUser()` restores data. The streak stores a date per check-in, not a daily number of pages. Its count is based on local calendar dates, so changing time zones can affect the day shown. The publishable key is intentionally visible; the SQL policies, not the key's secrecy, provide row isolation. Authentication and cross-user isolation must be tested against the deployed project. Production email delivery also requires suitable SMTP configuration.

## Challenge: the frontier appeared too early

An earlier version displayed “You reached the frontier” even when the learner selected a less advanced target. The relevant condition in `updateFrontierVisibility()` now checks both the target level and whether visible books exist; it hides the footer while loading or when the target is below the frontier. This fixes the premature message, but it does not establish that a catalog result really represents the frontier. Another challenge was keeping the same topic from being overwritten by a late response: `requestVersion` is used to ignore stale search results.

## Looking back

The next improvements would be resource-rating algorithm evaluating difficulty of the resource with stronger relevance checks (or potentially follow-up question pop-ups to prompting a learner to further specify their goal - rejected in this version due to conversations at the CS50 Hackathon when students rightly emphasized that a beginner might struggle with choosing their niche from day 1) and error handling for catalog results. A future multi-topic archive would require revisiting the intentional reset behavior, but might enable website expansion.

## AI disclosure

Codex was used as a development collaborator for brainstorming and revising code, debugging, and drafting documentation. AI-generated material includes parts of the site and ASCII animation, support with the the backstory implementation, the account scaffolding and the channel-picture Worker.

Examples of the collaboration:

1. Julia asked for a scroll-driven diving darkening and smoothing the transition into deeper water. Codex revised animation and layout code through design iterations, while the ocean imagery and scrolling behavior remained part of the interface.
2. Julia requested a small sailing ASCII boat and fading text. Codex helped with the components implementation and adjusted the boat, pacing, and ending in response to Julia's design requirements.
3. Codex produced simplified previews of different layouts and proposed shattered-screen transition with twinkles (while these were rejected, the process was a part of brainstorming and accelerated choosing a visual direction of the website).
