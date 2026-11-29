# Implementation Tasks — DirectStay NE

Build strictly **one ticket at a time** (client-side B2C first, then Host B2B). Verify `npm run build` passes with zero errors before checking off a ticket.

- [x] **T-00:** Greenfield scaffold, Antigravity rules, `/docs` brain, tokens, types, seed data, `bookingStore` & UI primitives
- [ ] **T-01:** Shared Layout Shell (`UnifiedNavbar` with `For Travelers` / `For Stays` toggle, mobile drawer, `Footer`, Router shell in `App.tsx`)
- [ ] **T-02:** Traveler Landing Page (`/`) — Full guided 7-section B2C flow with live destination/type/nights filters
- [ ] **T-03:** Property Micro-Site (`/stay/:slug`) — Photo gallery, room selector, sticky 25%/75% ledger, WhatsApp host modal, mobile bottom bar
- [ ] **T-04:** Fast 25% UPI Checkout (`/checkout`) — Guest details, simulated UPI advance, saves booking to `bookingStore`
- [ ] **T-05:** Live Digital Guest Pass (`/pass/:bookingId`) — QR ticket, printable 5%/18% GST receipt modal, interactive state permit checklist, local host picks
- [ ] **T-06:** Host SaaS Landing Page (`/hosts`) — Misty green hero + Google Maps proof, Reality Strip, OTA Commission Calculator (mobile-top readout), Two Doubts, 4-Tab PMS Stage, Pricing, 60-Sec Preview
- [ ] **T-07:** Host Front-Desk Mobile PMS (`/dashboard`) — Live Room Calendar synced with `bookingStore` + seeded MMT/Airbnb iCal blocks, Walk-in booking modal, Guest IDs & FRRO Form III export, 1-Tap GST Billing, Micro-Site settings
- [ ] **T-08:** 60-Second Host Onboarding (`/onboard`) — 3-step setup wizard saving custom stay to `localStorage` and launching live `/stay/:slug`
- [ ] **T-09:** Final 375px mobile QA, local media check & Vercel production build check
