# Dive: Design and Implementation - the _how_ and the _why_

## Overview

Dive turns a learner’s curiosity into a reading journey—one that begins at the water’s surface and grows deeper with every scroll. Published on GitHub Pages, this browser application helps users explore a subject one book at a time. No diving certification necessary to start the dive ;)!

`index.html` defines the page structure, and `style.css` provides the layout and visual theme. `script.js` manages the topic and level state, retrieves books, renders the path and bookcase, finds supporting resources, and draws the animated ocean. The images sampled by the canvases, along with the logo, are stored in `images/`.

`story.js` and `story.css` implement the logo-triggered backstory. `account.js` manages account controls, saved progress, and the streak celebration; `account.css` styles the account interface, and `account-config.js` contains the public Supabase project configuration.

For data that needs to persist between visits, the browser communicates with Supabase. `supabase-setup.sql` defines two tables: `dive_profiles`, which stores each user’s current topic, levels, and bookcase as JSON, and `dive_learning_days`, which stores learning check-ins by user and date. Supabase Auth handles email and password authentication.

A separate Cloudflare Worker in `worker/src/index.js` retrieves public YouTube channel pictures. Its YouTube API key is stored as a Worker secret rather than included in the browser code. If a picture cannot be retrieved, the interface can display its initials instead to keep the style.

## Key design decisions

### A bounded path, rather than an endless list

The idea: _excite, support, show the possibilities, but don't overwhelm a student_ (may be CS50-inspired :).

I chose two sliders—where the learner is now and where they want to be—because I wanted the journey to have both a starting point and a destination. In `script.js`, these values are stored as `currentLevel` and `targetLevel`.

The curated examples assign books to specific stages. For other topics, catalog results are distributed across the selected range. This makes the path responsive to the learner’s choices, but it has a limitation, namely a catalog match does not establish a book’s difficulty. The stages organize results visually.

I considered asking learners more detailed questions about their goals before generating a path. However, conversations with students at the CS50 Hackathon made me reconsider this initial approach. They rightfully pointed out that someone beginning a subject may not yet know which niche actually interests them. I kept the interaction simple, and prompted by students who reported frequent use of non-traditional resources, implemented YouTube API and top 3 other resources underneath to be mindful of different learning styles, while recognizing that more detailed input could improve recommendations, which is reflected by the line encouraging users to **try** to be specific in their search.

### Catalog searches instead of relying on invented recommendations

For the examplary topics, `fetchReadingPath()` uses curated book lists. For other searches, the current version calls `fallbackToOpenLibrarySearch()`, which queries Open Library and Google Books. It uses the first source that returns usable results and distinguishes a failed search from a confirmed empty result.

I experimented with AI-generated recommendations, but found that generated bibliographic details could be unreliable. Searching catalogs gives the application existing records to display instead, improving reliability.

While default custom searches use catalogs rather than AI recommendations, the skeleton of such path has been prepared for potential future functionality expansion or wider deployment. `makeBookReason()` creates short labels from available subtitles or subject metadata.

Channel and resource recommendations follow a similar compromise. Some example subjects use selected resources, while other topics use public records and search results. The external services may be unavailable or return fewer than three useful results due to an unusually niche search.

### One active collection

I chose to keep an active learning path per account rather than maintain a library of unrelated topics to support focused habit-building and build discipline. When a user submits a new topic, `fetchReadingPath()` clears the current bookcase, and `syncPathBooksToBookcase()` adds the new path’s books. The account module can save and restore that current collection. Streak is saved - it is not affected by a path adjustment.

The goal is to make returning to one subject feel straightforward. The tradeoff is that changing topics replaces the previous collection, which may initially frustrate multitaskers, but the alternative was found to be able to impede the brain’s ability to absorb information efficiently (Hasan MK., _Digital multitasking and hyperactivity: unveiling the hidden costs to brain health_. Ann Med Surg (Lond). 2024). Therefore, it is a design choice based on the experience I wanted Dive to offer for the organized and intentional learning journey (or a swim one might say).

### A visual descent

I wanted the interface to make learning feel like exploration (for a backstory, see the animation after clicking the logo). The canvas code samples source images and renders characters to create the ocean and its creatures. As the learner scrolls, the page darkens and the book roster moves horizontally, giving the path a sense of descent. The backstory is separated into `story.js` and `story.css` so it can be opened from the logo without becoming a required step for every visit.

A less elaborate vertical list would have been easier to implement and maintain, and was the initial design choice. Nevertheless, the current visual approach makes navigation more distinctive, but animation and image processing add complexity and required further testing for performance, accessibility, and reduced motion.

### A public frontend with private account data

GitHub Pages makes the frontend ready to publish, while Supabase supplies authentication and persistent storage. In `account.js`, `queueSave()` handles profile writes, and `loadUser()` restores the signed-in user’s data.

I chose to store a date for each learning check-in rather than the number of pages read. `calculateStreak()` uses those dates to count consecutive learning days, emphasizing the habit of returning rather than the amount read (quality over quantity :). These dates are set to use the learner’s local calendar, so no time zone selection has to be done manually.

The Supabase publishable key is visible in the frontend by design. Privacy depends on the row-level security policies in `supabase-setup.sql`, which restrict access to rows associated with `auth.uid()`. The included account tests use a simulated backend.

## Challenges - _the funny parts, but only after they're debugged_

### 1. The frontier arrived a little too soon

**Issue:** Dive announced “You reached the frontier” even when a learner had chosen a less advanced destination. Apparently, my ocean had a very shallow frontier.

**What I did:** I updated `updateFrontierVisibility()` to check the learner’s target level and whether there are visible books before showing the message. The footer also stays hidden while results are loading.

**Impact:** Learners now see the frontier message only when they have selected it as their destination and there are books to display. The message finally reflects their choice!

A related challenge came from asynchronous search: 

### 2. Old searches resurfaced

**Issue:** When a learner searched for a new topic before the previous search finished, the older response could arrive late and overwrite the new path.

**What I did:** I used `requestVersion` to give each search a version. Before displaying a response, the code checks whether it still belongs to the most recent search.

**Impact:** The current path stays aligned with the learner’s latest topic—even if an older request takes the scenic route back to shore.

## Looking back

If I started again, I would separate search, rendering, account state, and animation into smaller modules earlier! Dividing responsibilities sooner would make individual features easier to understand and test. On the other hand, it taught me to sift through chunks of code so large that organizational skills had to be developed!

With more time, I would also investigate more how to curate resource difficulty more reliably (previously considered length:level ratios, public book ratings, authors' recommendations). I might also explore optional follow-up questions for learners who want a more specific path, without making those questions a barrier for someone who is just beginning, or simply adding a responsive agent, which I decided to leave out from this version to emphasize the purpose of the platform being enjoyable personal exploration/ personal curriculum curation, not formal education.

Other ideas would be testing account creation and data isolation against the real backend, improving error handling, and evaluating the animations on more devices and with reduced-motion settings. Finally, I would reconsider whether users should be able to save more than one path without losing the simplicity of a single active journey.

## AI disclosure

I used OpenAI's Codex as a tool for iterative brainstorming, revising code, debugging, and drafting, while Gemini was used just to reflect on design choices and evaluate prototypes. AI-assisted material includes portions of the interface and ASCII animation, the backstory implementation and the channel-picture Worker. I am responsible for understanding and explaining the submitted code and the decisions behind it.

Specific examples of that collaborations include:

1. **The scrolling descent.** I asked for the page to become darker more smoothly than initial fading as the learner moved through the path. Codex suggested and revised animation. I continued to direct the visual changes, including the transition into deeper water.
2. **The backstory.** I asked for an ASCII boat ideas and text that appeared as the user scrolled. Codex helped implement and revise those components, their pacing, and transition back to the main page.
3. **Visual exploration.** Codex produced alternative previews and suggested effects including a shattered-screen transitions. While I rejected those effects for the project's direction, these previews helped me decide how I wanted the story to unveil to cheer up the user - my bad: the Brave Diver.
