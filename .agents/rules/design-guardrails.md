---
trigger: always_on
---

# DirectStay NE — Design Guardrails

## Aesthetic Direction
**Architectural Hospitality SaaS** — quiet mountain boutique hotel restraint paired with crisp fintech clarity. Every surface should feel like a well-lit Himalayan stone-and-timber lobby coupled with an exact financial ledger.

## Locked Color Palette
- **Dark Canvas:**
  - Obsidian Charcoal: `#121211` (primary dark section background)
  - Dark Card: `#1A1A18` (elevated dark cards, modals, ledger surfaces)
  - Deep Slate: `#2A2E2B` (dark borders, image fallback surfaces, secondary dark panels)
- **Light Canvas:**
  - Warm Ivory: `#F5F1E8` (primary light section background)
  - Stone Linen: `#D4CEC3` (light dividers, subtle card frames, secondary surface borders)
- **Accents:**
  - Champagne Gold: `#C5A46D` (primary CTAs, active borders, crest/monogram, high-intent highlights on dark)
  - Muted Bronze: `#8E734E` (accessible gold-tone text/labels on Warm Ivory `#F5F1E8`)
  - Warm Taupe: `#8C857B` (muted captions, secondary metadata, subtle labels)
- **Data & Status Only (never decorative):**
  - Highland Pine: `#2F6F5E` (Direct Savings / Verified / Paid / Direct Booking blocks)
  - Slate Blue: `#4A7C9B` (MakeMyTrip / Airbnb / OTA iCal calendar blocks)
  - Muted Crimson: `#C04A3E` (OTA commission loss / strikethrough OTA rate / alert)

## Typography
- **Display / Editorial Headings:** `Cormorant Garamond` (weights `500`, `600`, `700`).
- **UI / Data / Body:** `Inter` (weights `400`, `500`, `600`).
- **Numeric Precision:** Apply `.tabular-nums` (`font-variant-numeric: tabular-nums`) on **every** rupee amount, percentage, date, night count, room count, and ledger cell.

## Hard Bans
- **NO** purple, blue, or neon gradients.
- **NO** floating glowing blobs, orbs, or mesh washes.
- **NO** heavy glassmorphism or frosted blur gimmickry over dense text.
- **NO** `rounded-3xl` bubbly cards or oversized pill containers.
- **NO** fake social-proof claims or generic testimonials (e.g., `"10,000+ happy guests"`).
- **NO** dead buttons, unlinked CTAs, or placeholder `#` links.
- **NO** raw `<img>` tags for property/stay photos — always render through `<ResilientImage />`.

## Mobile Ergonomics & Motion
- **Prevent iOS Safari Auto-Zoom:** Enforce `16px` (`text-base`) minimum font size on all `<input>` and `<select>` elements.
- **Tap Targets:** Minimum `44px × 44px` interactive hit area for buttons, nav toggles, date selectors, and icon controls.
- **Viewport Safety:** Enforce `overflow-x: clip` on `html, body` so sticky elements work while horizontal overflow is impossible at `375px`.
- **Restrained Motion:** Limit transitions to `200ms–300ms ease-out` on color, border, opacity, and subtle transforms. No bouncing springs or continuous pulsing animations.
