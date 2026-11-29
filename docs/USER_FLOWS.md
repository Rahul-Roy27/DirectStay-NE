# User Flows — DirectStay NE

## 1. Two-Track Architecture Flow
The unified navigation bar keeps a persistent mode switch:
`For Travelers` `<->` `For Stays (0% Fee)`

```text
[Traveler B2C Track]
  / (Traveler Landing Page)
    └─> Filter destination / type / nights
    └─> /stay/:slug (Property Micro-Site)
          ├─> Ask Host on WhatsApp (Modal)
          └─> Select Room + Dates -> /checkout (25% UPI Advance)
                                      └─> Simulated UPI Confirm -> bookingStore.addBooking()
                                                                    └─> /pass/:bookingId (QR Ticket + GST Receipt + Permits + Local Picks)

[Host B2B Track]  <-- Connected live via bookingStore (localStorage) -->
  /hosts (Host SaaS Landing Page)
    ├─> Explore OTA Leak Calculator & 4-Tab PMS Stage
    ├─> Open Live Demo PMS -> /dashboard (Sees Traveler bookings from /checkout live alongside MMT/Airbnb iCal)
    └─> Launch in 60s -> /onboard (3-Step Setup Wizard)
                            └─> bookingStore.addCustomStay() -> Live /stay/:slug
```

---

## 2. Traveler Landing Page (`/`) — Question-by-Question Section Flow
1. **Hero + Live Search (`#121211`):** Answers *"What is DirectStay NE and can I find verified hill stays right now?"* — Destination (`Kohima`, `Khonoma`, `Gangtok`, `Pelling`, `Lachung`, `Shillong`), Stay Type, and Nights filter.
2. **01 Transparent Price Anatomy (`#F5F1E8`):** Answers *"Why is booking direct ₹500–₹1,200/nt cheaper?"* — Side-by-side ledger exposing OTA 23.6% effective commission vs. Direct 0% fee under India's 5% no-ITC GST rule.
3. **02 Curated Verified Stays (`#121211`):** Answers *"Which properties are verified and available?"* — Filterable grid of 6 Northeast stays showing direct tariff, OTA strikethrough, and per-night savings.
4. **03 Safe 3-Step Booking (`#F5F1E8`):** Answers *"How do I know my advance is safe without an OTA?"* — Explains 25% verified UPI advance + 75% payable at check-in + weather reschedule policy.
5. **04 Digital Guest Pass Preview (`#121211`):** Answers *"What do I receive after booking?"* — Interactive preview of the QR pass, 5%/18% GST receipt, ILP/Sikkim permit checklist, and local picks.
6. **05 Hill-Travel FAQ (`#F5F1E8`):** Answers common Northeast travel questions (ILP timing, landslide/weather reschedules, GST invoices, check-in balance).
7. **Host Bridge (`#121211`):** Bridges stay owners directly to `/hosts`.

---

## 3. Host SaaS Landing Page (`/hosts`) — Section Flow
1. **Lush Green Hero + Google Maps Proof (`#121211`):** Establishes regional credibility (`33/35 Kohima hotels lack a booking site`) over misty mountain backdrop.
2. **Reality Strip (`#F5F1E8`):** Crisp metric band summarizing 23.6% OTA effective commission, 15.5% Airbnb fee, and 0% DirectStay fee.
3. **Interactive OTA Leak Calculator (`#121211`):** Mobile-top readout + desktop split slider calculating monthly and annual rupee leakage saved by shifting bookings direct.
4. **Two Doubts (`#F5F1E8`):** Directly addresses *"Will I get double bookings with MMT/Airbnb?"* (iCal sync) and *"What if guests don't show up?"* (25% UPI advance lock).
5. **4-Tab PMS Product Stage (`#121211`):** Interactive preview switching across Room Calendar, Walk-in & Check-in, Guest ID / FRRO Form III, and 1-Tap GST Billing.
6. **Pricing Toggle (`#F5F1E8`):** Monthly vs. Annual toggle for Starter (`₹599/mo` | `₹5,990/yr`) and Growth (`₹1,199/mo` | `₹11,990/yr`) at 0% commission.
7. **60-Second Preview & CTA (`#121211`):** Direct jump to `/onboard` or live `/dashboard` demo.
