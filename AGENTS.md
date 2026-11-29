# AGENTS.md — DirectStay NE

## Project
**DirectStay NE** is a zero-commission B2B2C direct-booking engine and mobile front-desk PMS built for independent hotels, guesthouses, and homestays across Northeast India hill circuits (**Kohima, Khonoma, Gangtok, Pelling, Lachung, Shillong**).

## Architecture Discipline
- **Thin Route Pages:** Keep `src/pages/` thin (route composition and URL param wiring only).
- **Domain Modules:** Place domain UI sections in `src/features/traveler/` or `src/features/host/`.
- **Modular Components:** Keep components focused and modular (~120–220 lines max). Extract reusable primitives into `src/components/ui/` and layout chrome into `src/components/layout/`.
- **Single Source of Truth:**
  - Always import shared domain types from `src/types/` (`stay.ts`, `booking.ts`).
  - Always import currency, GST, and slug helpers from `src/utils/format.ts`.
  - Always import shared booking/property state from `src/store/bookingStore.ts`.
- **Safe Media Rendering:** Always render stay photos and previews through `<ResilientImage />` so failed image loads render a quiet Deep Slate fallback instead of broken alt text.

## Mandatory Workflow
1. Before coding any ticket, read:
   - `docs/ARCHITECTURE.md`
   - `docs/DESIGN_SYSTEM.md`
   - `docs/USER_FLOWS.md`
   - `docs/TASKS.md`
2. Build **ONE ticket at a time** in strict sequential order from `docs/TASKS.md`.
3. Run `npm run build` after changes to verify zero TypeScript or Vite bundling errors.
4. Check off completed items in `docs/TASKS.md` only after the build passes.
