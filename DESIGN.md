# Dive AI Design Notes

## Direction

Dive AI presents learning as a quiet descent through a dark, luminous ocean. The interface pairs editorial reading with a tactile ASCII sea, using a restrained palette, spacious typography, and slow ambient motion. Keep the experience curious and calm; avoid visual clutter that competes with the learning path.

## Color

- **Abyss:** `#040a16` — the deepest backgrounds and canvas base.
- **Midnight:** `#08182e` — dark panels and secondary ocean surfaces.
- **Sapphire:** `#114369` — cool structural accents.
- **Lagoon:** `#3b96a8` — interactive water tones.
- **Shallows:** `#65b8c2` — highlights and focus accents.
- **Moss:** `#9cb84c` — organic contrast used sparingly.
- **Primary text:** `#14262e` on light surfaces; pale blue-white on dark surfaces.

Use translucent glass panels with subtle cyan borders and restrained shadows. Text and controls must remain legible over both the ocean and the glass.

## Typography

- **Newsreader**, with **Cormorant Garamond** and Georgia fallbacks, carries large editorial headings and book titles.
- **Plus Jakarta Sans** carries interface labels, controls, and supporting text.
- Keep headings expressive and compact; keep instructional text plain and comfortably readable.

## Imagery and motion

- The supplied artwork in `images/` is sampled into fixed, full-screen ASCII ocean canvases. Keep the source images available: the canvases depend on them at runtime.
- The paper-grain overlay is intentionally faint. Preserve its low opacity and non-interactive behavior.
- Ocean movement should stay ambient and avoid flashing. Respect `prefers-reduced-motion` and keep all canvases behind interactive content.
- Book covers and channel portraits are external content; crop them cleanly and retain initials or other fallback content if an image cannot load.

## Layout and interaction

- Keep the topic prompt as the primary entry point.
- Present the reading path as the central experience, with bookcase and resource details as supporting views.
- Use translucent panels and rounded controls consistently. Reserve brighter cyan for active states, links, and keyboard focus.
- Preserve visible keyboard focus and usable layouts on narrow screens.
- Keep resource links clearly identifiable and open external destinations safely.

## File ownership

- `index.html` contains semantic page structure.
- `style.css` contains visual rules and responsive behavior.
- `script.js` contains rendering, animation, and interaction logic.
- `images/` contains local visual assets used by the page.
- `worker/` contains the optional server-side YouTube channel-picture proxy.
