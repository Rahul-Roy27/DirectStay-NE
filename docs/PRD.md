# Product Requirements Document (PRD) — DirectStay NE

## 1. Product Vision
**DirectStay NE** is a zero-commission B2B2C direct-booking engine and mobile-first front-desk Property Management System (PMS) tailored for independent hotels, heritage guesthouses, and homestays across Northeast India's hill circuits (**Kohima, Khonoma, Gangtok, Pelling, Lachung, Shillong**).

The platform solves both sides of the Northeast hospitality gap in a single cohesive product:
- **B2C Traveler Track:** Travelers discover verified hill properties, compare transparent Direct vs. OTA pricing, lock rooms instantly with a **25% verified UPI advance** (paying the remaining **75% directly at check-in**), message hosts directly on WhatsApp, and receive a **Digital Guest Pass** with state entry permit checklists (ILP, Nathula/North Sikkim permits) and host-curated local food/cab picks.
- **B2B Host Track:** Independent property owners launch a dedicated micro-site (`/stay/:slug`) in 60 seconds, plug their OTA commission leaks, and manage Direct + MakeMyTrip/Airbnb iCal bookings, walk-ins, guest IDs / FRRO Form III exports, and 1-tap GST invoices from a phone-first front-desk PMS (`/dashboard`).

---

## 2. Verified Regional Economic Drivers
- **Digital Presence Gap:** **33 out of 35** independent hotels surveyed in Kohima operate without a standalone direct-booking website, relying on phone calls, WhatsApp screenshots, or high-commission OTAs.
- **OTA Commission & India GST Reality:** Under India's **5% no-ITC GST rule** for rooms priced `<= ₹7,500/night`, OTAs charge ~20% commission plus 18% GST on the commission itself — creating an **effective 23.6% OTA commission drain** (`20% × 1.18 = 23.6%`) that hosts cannot offset with Input Tax Credit.
- **Airbnb Fee Structure:** **15.5% flat host-only fee** reduces homestay margins on high-season hill-circuit bookings.
- **Zero-Commission Alternative:** DirectStay NE charges **0% booking commission** on every direct reservation, transferring 100% of the savings split between traveler discounts and host margin retention.

---

## 3. SaaS Pricing Model (Host B2B)
| Tier | Monthly Billing | Annual Billing (Save ~17%) | Booking Commission | Core Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Starter** | `₹599/mo` | `₹5,990/yr` | `0%` | Dedicated `/stay/:slug` micro-site, 25% UPI advance ledger, WhatsApp host handoff, Digital Guest Pass |
| **Growth** | `₹1,199/mo` | `₹11,990/yr` | `0%` | Everything in Starter + Mobile Front-Desk PMS, MMT/Airbnb iCal sync, 1-Tap 5%/18% GST receipts, Guest ID & FRRO Form III export |

---

## 4. Consumer Value Propositions (Traveler B2C)
1. **Verified Direct Savings:** Save `₹500–₹1,200/night` compared to MakeMyTrip/Airbnb listed rates with a side-by-side price anatomy breakdown.
2. **Low-Friction Trust Split:** Pay **25% verified UPI advance** online to lock the room immediately; settle **75% directly at the front desk** at check-in.
3. **Direct Host Access:** One-tap WhatsApp connection to the property manager for road conditions, early check-in, or cab coordination.
4. **Digital Guest Pass (`/pass/:bookingId`):** Scannable QR booking pass, printable 5%/18% GST tax receipt, interactive state permit checklist (ILP / North Sikkim / Nathula), weather reschedule policy, and verified local food & cab contacts.

---

## 5. MVP Scope & Explicit Non-Goals
### In Scope (Client-Side Prototype)
- Complete B2C Traveler booking journey (`/`, `/stay/:slug`, `/checkout`, `/pass/:bookingId`) persisted in `localStorage`.
- Complete B2B Host acquisition & PMS operations (`/hosts`, `/onboard`, `/dashboard`) synced live with Traveler bookings in `localStorage`.
- Seeded Northeast hill-circuit inventory (6 authentic stays) and 3 pre-seeded bookings for Crescent International Hotel (Direct, MakeMyTrip iCal, Airbnb iCal).

### Explicit MVP Non-Goals
- **No backend server or database:** All state persists locally in browser `localStorage`.
- **No login or signup wall:** Travelers book and view passes immediately; hosts test `/onboard` and `/dashboard` with zero auth friction.
- **Simulated 25% UPI payment:** Checkout simulates instant UPI verification (UTR reference + booking confirmation) without live payment gateway SDKs or real money movement.
- **No live OTA API credentials:** MakeMyTrip and Airbnb calendar blocks are represented via seeded iCal blocks and simulated sync controls.
