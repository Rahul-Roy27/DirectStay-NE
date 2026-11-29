# System Architecture — DirectStay NE

## 1. Tech Stack
- **Framework:** React 19 + TypeScript (strict mode) + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + CSS Custom Properties (`src/styles/tokens.css`)
- **Routing:** `react-router-dom` (`<BrowserRouter>`)
- **Icons:** `lucide-react`
- **Persistence:** Browser `localStorage` (`src/store/bookingStore.ts`)

---

## 2. Exact Route Map
| Route | Page Component | Track | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `TravelerHomePage` | B2C | Guided 7-section Traveler landing page with destination/type/nights filters |
| `/hosts` | `HostLandingPage` | B2B | Host SaaS landing page with Google Maps proof, OTA calculator, 4-tab PMS stage & pricing |
| `/stay/:slug` | `StayMicrositePage` | B2C | Dedicated property micro-site with room selector, 25%/75% ledger & WhatsApp modal |
| `/checkout` | `CheckoutPage` | B2C | Fast 25% verified UPI advance checkout writing directly to `bookingStore` |
| `/pass/:bookingId` | `GuestPassPage` | B2C | Live Digital Guest Pass with QR ticket, 5%/18% GST receipt modal, permits & local picks |
| `/onboard` | `HostOnboardPage` | B2B | 3-step 60-second setup wizard creating a live `/stay/:slug` in `localStorage` |
| `/dashboard` | `HostDashboardPage` | B2B | Host Front-Desk Mobile PMS synced live with Traveler bookings + seeded iCal blocks |

---

## 3. TypeScript Domain Models

### `src/types/stay.ts`
- **`CircuitDestination`:** `'Kohima' | 'Khonoma' | 'Gangtok' | 'Pelling' | 'Lachung' | 'Shillong'`
- **`StayState`:** `'Nagaland' | 'Sikkim' | 'Meghalaya' | 'Arunachal Pradesh'`
- **`StayType`:** `'Boutique Hotel' | 'Heritage Homestay' | 'Eco Lodge' | 'Mountain Retreat'`
- **`RoomCategory`:**
  - `id: string`
  - `name: string`
  - `bedConfig: string`
  - `maxGuests: number`
  - `roomCount: number`
  - `directRate: number` (INR per night before GST)
  - `otaRate: number` (INR per night on MakeMyTrip/Airbnb)
  - `highlights: string[]`
- **`LocalPick`:**
  - `category: 'Food' | 'Cab' | 'Permit' | 'Viewpoint'`
  - `title: string`
  - `detail: string`
  - `contactOrDistance?: string`
- **`Stay`:**
  - `id: string`
  - `slug: string`
  - `name: string`
  - `tagline: string`
  - `destination: CircuitDestination`
  - `state: StayState`
  - `type: StayType`
  - `elevationMeters: number`
  - `rating: number`
  - `reviewCount: number`
  - `verifiedSince: string`
  - `hostName: string`
  - `hostRole: string`
  - `whatsappNumber: string`
  - `gstin?: string`
  - `checkInTime: string`
  - `checkOutTime: string`
  - `weatherReschedulePolicy: string`
  - `heroImage: string` (`/images/stays/<slug>.jpg`)
  - `galleryImages: string[]`
  - `amenities: string[]`
  - `rooms: RoomCategory[]`
  - `localPicks: LocalPick[]`
  - `isCustom?: boolean`
- **`PermitChecklistItem` & `StatePermitGuide`** (used in `src/types/stay.ts` & `src/data/permits.ts`):
  - `id: string`, `label: string`, `required: boolean`, `note: string`
  - `state: StayState`, `permitName: string`, `authority: string`, `validitySummary: string`, `items: PermitChecklistItem[]`

### `src/types/booking.ts`
- **`BookingSource`:** `'Direct' | 'MakeMyTrip iCal' | 'Airbnb iCal' | 'Walk-in'`
- **`BookingStatus`:** `'Confirmed' | 'Checked-In' | 'Checked-Out' | 'Blocked'`
- **`GuestIdStatus`:** `'Pending' | 'Verified' | 'FRRO Ready'`
- **`Booking`:**
  - `id: string` (e.g. `DNE-KHM-1042`)
  - `stayId: string`
  - `staySlug: string`
  - `stayName: string`
  - `roomId: string`
  - `roomName: string`
  - `roomUnit: string` (e.g. `Room 201`)
  - `source: BookingSource`
  - `status: BookingStatus`
  - `guestName: string`
  - `guestPhone: string`
  - `guestEmail?: string`
  - `guestCity: string`
  - `guestCount: number`
  - `isForeignNational: boolean`
  - `guestIdType: 'Aadhaar' | 'Passport' | 'Driving License'`
  - `guestIdLast4: string`
  - `guestIdStatus: GuestIdStatus`
  - `checkIn: string` (`YYYY-MM-DD`)
  - `checkOut: string` (`YYYY-MM-DD`)
  - `nights: number`
  - `nightlyDirectRate: number`
  - `nightlyOtaRate: number`
  - `subtotal: number`
  - `gstRate: 5 | 18`
  - `gstAmount: number`
  - `totalAmount: number`
  - `advancePaid25: number`
  - `balanceAtDesk75: number`
  - `otaSavingsAmount: number`
  - `upiReference?: string`
  - `createdAt: string` (ISO timestamp)

---

## 4. `localStorage` Persistence Contract (`src/store/bookingStore.ts`)
| Storage Key | Payload | Sync Behavior |
| :--- | :--- | :--- |
| `directstay_bookings_v1` | `Booking[]` | Initialized lazily with 3 seeded reservations for **Crescent International Hotel** (`crescent-kohima`): 1 Direct, 1 MakeMyTrip iCal, 1 Airbnb iCal. Any booking completed on `/checkout` is prepended immediately and appears live inside `/dashboard` and `/pass/:bookingId`. |
| `directstay_custom_stays_v1` | `Stay[]` | Stores properties created via `/onboard`. Merged dynamically with the 6 seeded stays in `getAllStays()` and `getStayBySlug(slug)` so newly onboarded hosts immediately have a working `/stay/:slug`. |

Both keys wrap JSON parsing in safe `try/catch` guards so corrupted browser storage falls back cleanly to seeded defaults without crashing the UI.
