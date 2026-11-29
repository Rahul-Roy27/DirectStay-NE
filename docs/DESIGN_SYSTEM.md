# Design System — DirectStay NE

## 1. Visual Identity & Band Cadence
**Architectural Hospitality SaaS** blends mountain boutique warmth with ledger-grade precision. Pages alternate strictly between dark Obsidian surfaces and light Warm Ivory editorial bands to create natural visual pacing without decorative clutter.

- **Dark Bands (`#121211`):** Hero canvas, product stage, interactive calculators, primary dark proof sections, footer.
- **Light Bands (`#F5F1E8`):** Price anatomy, curated stays catalog, digital pass previews, FAQ, comparison tables.
- **Elevated Surfaces:** `#1A1A18` on dark; `#FFFFFF` or subtle Stone Linen `#D4CEC3` frames on light.

---

## 2. CSS Design Tokens (`src/styles/tokens.css`)
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-obsidian` | `#121211` | Primary dark canvas background |
| `--bg-dark-card` | `#1A1A18` | Elevated cards, modals, PMS ledger surfaces on dark |
| `--bg-deep-slate` | `#2A2E2B` | Image fallback surface, subtle dark panel fills |
| `--bg-ivory` | `#F5F1E8` | Primary light canvas background |
| `--border-linen` | `#D4CEC3` | Hairlines and card dividers on Warm Ivory |
| `--accent-gold` | `#C5A46D` | Primary CTAs, active borders, crest/monogram, focus accents |
| `--accent-bronze` | `#8E734E` | Accessible gold-tone text/labels on Warm Ivory (`>= 4.5:1` target) |
| `--text-taupe` | `#8C857B` | Secondary captions, meta labels, muted dates |
| `--status-pine` | `#2F6F5E` | Direct Savings, Verified badge, Paid status, Direct PMS blocks |
| `--status-slate-blue` | `#4A7C9B` | MakeMyTrip / Airbnb / OTA iCal calendar blocks |
| `--status-crimson` | `#C04A3E` | OTA commission leak, strikethrough OTA rate, destructive alerts |
| `--border-gold-hairline` | `rgba(197, 164, 109, 0.24)` | `1px solid` structural hairlines on dark surfaces |

---

## 3. Typography Scale
- **Display Font (`--font-display`):** `'Cormorant Garamond', Georgia, serif` (weights `500`, `600`, `700`).
- **UI & Data Font (`--font-sans`):** `'Inter', system-ui, -apple-system, sans-serif` (weights `400`, `500`, `600`).
- **Tabular Numerals:** `.tabular-nums` (`font-variant-numeric: tabular-nums;`) is mandatory on all INR tariffs, GST amounts, percentages, night counts, calendar cells, and invoice rows.

| Role | Desktop Size / Line Height | Mobile (`375px`) Size / Line Height | Font & Weight |
| :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `3.5rem` (`56px`) / `1.06` | `2.25rem` (`36px`) / `1.1` | Cormorant Garamond `600` |
| **Section Heading (H2)** | `2.5rem` (`40px`) / `1.12` | `1.875rem` (`30px`) / `1.15` | Cormorant Garamond `600` |
| **Card / Subheading (H3)** | `1.5rem` (`24px`) / `1.22` | `1.375rem` (`22px`) / `1.25` | Cormorant Garamond `600` |
| **KPI / Ledger Figure** | `1.75rem` (`28px`) / `1.15` | `1.5rem` (`24px`) / `1.15` | Inter `600` + `.tabular-nums` |
| **Body Copy** | `1rem` (`16px`) / `1.6` | `0.9375rem` (`15px`) / `1.6` | Inter `400` |
| **Form Inputs & Selects** | `1rem` (`16px`) / `1.4` | `1rem` (`16px`) min (blocks iOS zoom) | Inter `400` |
| **Micro Eyebrow / Badge** | `0.75rem` (`12px`) / `1.2` | `0.6875rem` (`11px`) / `1.2` | Inter `600`, uppercase `0.08em` tracking |

---

## 4. Geometry & Hairline Rules
- **Buttons & Inputs:** `2px` border radius (`--radius-control: 2px`), crisp architectural edges, minimum `44px` height for touch ergonomics.
- **Cards & Ledger Containers:** `4px` border radius (`--radius-card: 4px`). Never `rounded-3xl`.
- **Micro-Badges / Status Pills:** `999px` border radius (`--radius-pill: 999px`) reserved strictly for compact inline tags (`0% Fee`, `Direct`, `Verified`).
- **Structural Borders:** `1px solid var(--border-gold-hairline)` (`rgba(197, 164, 109, 0.24)`) on dark cards/panels; `1px solid #D4CEC3` on ivory cards.
- **Transitions:** `200ms–300ms ease-out` (`color`, `background-color`, `border-color`, `opacity`, `transform`).

---

## 5. Hero Lush Green Mountain Scrim Formula
Used over mountain photography or looping misty hill video on hero headers:
- **Media Filter:** `filter: saturate(0.88) contrast(1.08) brightness(0.78);`
- **Overlay Scrim:** Pine-Obsidian vertical gradient so crisp ivory/gold typography maintains high contrast without flattening mountain greens:
  ```css
  background: linear-gradient(
    180deg,
    rgba(18, 18, 17, 0.62) 0%,
    rgba(24, 34, 29, 0.48) 45%,
    rgba(18, 18, 17, 0.92) 100%
  );
  ```

---

## 6. Brand SVG Specifications (`src/components/ui/BrandLogos.tsx`)
- **`<DirectStayCrest />`:** Architectural twin-peak mountain crest framed inside a chamfered/minimalist geometric emblem in `#C5A46D` (`strokeWidth="1.5"`), paired cleanly with crisp spacing next to wordmark locks.
- **`<DneMonogram />`:** Compact square monogram (`DNE` / architectural peak mark) in `#C5A46D` for favicon-scale badges, Digital Guest Pass headers, and GST invoice stamps.
