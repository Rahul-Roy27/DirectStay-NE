import { SEED_STAYS } from '../data/stays';
import type { Booking, NewBookingInput } from '../types/booking';
import type { CustomStayInput, Stay } from '../types/stay';
import { getGstRate, slugify } from '../utils/format';

const BOOKINGS_STORAGE_KEY = 'directstay_bookings_v1';
const CUSTOM_STAYS_STORAGE_KEY = 'directstay_custom_stays_v1';

function buildSeedBookings(): Booking[] {
  const directSubtotal = 3600 * 3;
  const directGstRate = getGstRate(3600);
  const directGst = Math.round(directSubtotal * (directGstRate / 100));
  const directTotal = directSubtotal + directGst;
  const directAdvance = Math.round(directTotal * 0.25);

  const mmtSubtotal = 4100 * 2;
  const mmtGstRate = getGstRate(4100);
  const mmtGst = Math.round(mmtSubtotal * (mmtGstRate / 100));
  const mmtTotal = mmtSubtotal + mmtGst;

  const airbnbSubtotal = 5800 * 2;
  const airbnbGstRate = getGstRate(5800);
  const airbnbGst = Math.round(airbnbSubtotal * (airbnbGstRate / 100));
  const airbnbTotal = airbnbSubtotal + airbnbGst;

  return [
    {
      id: 'DNE-KHM-1042',
      stayId: 'stay-crescent-kohima',
      staySlug: 'crescent-kohima',
      stayName: 'Crescent International Hotel',
      roomId: 'room-crescent-ridge-deluxe',
      roomName: 'Ridge View Deluxe',
      roomUnit: 'Room 201',
      source: 'Direct',
      status: 'Confirmed',
      guestName: 'Demo Guest (Kolkata)',
      guestPhone: '+91 00000 00011',
      guestEmail: 'guest.demo@example.invalid',
      guestCity: 'Kolkata',
      guestCount: 2,
      isForeignNational: false,
      guestIdType: 'Aadhaar',
      guestIdLast4: '4829',
      guestIdStatus: 'Verified',
      checkIn: '2026-12-04',
      checkOut: '2026-12-07',
      nights: 3,
      nightlyDirectRate: 3600,
      nightlyOtaRate: 4450,
      subtotal: directSubtotal,
      gstRate: directGstRate,
      gstAmount: directGst,
      totalAmount: directTotal,
      advancePaid25: directAdvance,
      balanceAtDesk75: directTotal - directAdvance,
      otaSavingsAmount: (4450 - 3600) * 3,
      upiReference: 'UPI419082334112',
      createdAt: '2026-11-28T09:15:00.000Z',
    },
    {
      id: 'MMT-ICAL-7781',
      stayId: 'stay-crescent-kohima',
      staySlug: 'crescent-kohima',
      stayName: 'Crescent International Hotel',
      roomId: 'room-crescent-executive-twin',
      roomName: 'Executive Timber Twin',
      roomUnit: 'Room 104',
      source: 'MakeMyTrip iCal',
      status: 'Checked-In',
      guestName: 'Demo Guest (Pune)',
      guestPhone: '+91 00000 00012',
      guestCity: 'Pune',
      guestCount: 2,
      isForeignNational: false,
      guestIdType: 'Driving License',
      guestIdLast4: '9012',
      guestIdStatus: 'Verified',
      checkIn: '2026-12-03',
      checkOut: '2026-12-05',
      nights: 2,
      nightlyDirectRate: 4100,
      nightlyOtaRate: 4950,
      subtotal: mmtSubtotal,
      gstRate: mmtGstRate,
      gstAmount: mmtGst,
      totalAmount: mmtTotal,
      advancePaid25: mmtTotal,
      balanceAtDesk75: 0,
      otaSavingsAmount: 0,
      createdAt: '2026-11-27T14:40:00.000Z',
    },
    {
      id: 'ABB-ICAL-3319',
      stayId: 'stay-crescent-kohima',
      staySlug: 'crescent-kohima',
      stayName: 'Crescent International Hotel',
      roomId: 'room-crescent-family-suite',
      roomName: 'Japfu Horizon Suite',
      roomUnit: 'Suite 301',
      source: 'Airbnb iCal',
      status: 'Confirmed',
      guestName: 'Elena Lindqvist',
      guestPhone: '+46 70 412 8890',
      guestEmail: 'elena.lindqvist@example.se',
      guestCity: 'Stockholm',
      guestCount: 2,
      isForeignNational: true,
      guestIdType: 'Passport',
      guestIdLast4: '7741',
      guestIdStatus: 'FRRO Ready',
      checkIn: '2026-12-05',
      checkOut: '2026-12-07',
      nights: 2,
      nightlyDirectRate: 5800,
      nightlyOtaRate: 6950,
      subtotal: airbnbSubtotal,
      gstRate: airbnbGstRate,
      gstAmount: airbnbGst,
      totalAmount: airbnbTotal,
      advancePaid25: airbnbTotal,
      balanceAtDesk75: 0,
      otaSavingsAmount: 0,
      createdAt: '2026-11-26T18:20:00.000Z',
    },
  ];
}

function readStorage<T>(key: string, fallback: () => T): T {
  if (typeof window === 'undefined') {
    return fallback();
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const initial = fallback();
      window.localStorage.setItem(key, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback();
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function getBookings(): Booking[] {
  return readStorage<Booking[]>(BOOKINGS_STORAGE_KEY, buildSeedBookings);
}

export function getBookingById(bookingId: string): Booking | undefined {
  return getBookings().find((booking) => booking.id === bookingId);
}

export function addBooking(input: NewBookingInput): Booking {
  const existing = getBookings();
  const subtotal = input.nightlyDirectRate * input.nights;
  const gstRate = getGstRate(input.nightlyDirectRate);
  const gstAmount = Math.round(subtotal * (gstRate / 100));
  const totalAmount = subtotal + gstAmount;
  const advancePaid25 = Math.round(totalAmount * 0.25);
  const balanceAtDesk75 = totalAmount - advancePaid25;
  const otaSavingsAmount = Math.max(0, (input.nightlyOtaRate - input.nightlyDirectRate) * input.nights);

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const prefix = input.staySlug.slice(0, 3).toUpperCase();

  const created: Booking = {
    id: `DNE-${prefix}-${randomCode}`,
    stayId: input.stayId,
    staySlug: input.staySlug,
    stayName: input.stayName,
    roomId: input.roomId,
    roomName: input.roomName,
    roomUnit: input.roomUnit ?? `Room ${101 + (existing.length % 8)}`,
    source: input.source ?? 'Direct',
    status: input.status ?? 'Confirmed',
    guestName: input.guestName,
    guestPhone: input.guestPhone,
    guestEmail: input.guestEmail,
    guestCity: input.guestCity,
    guestCount: input.guestCount,
    isForeignNational: input.isForeignNational ?? false,
    guestIdType: input.guestIdType ?? 'Aadhaar',
    guestIdLast4: input.guestIdLast4 ?? '0000',
    guestIdStatus: input.isForeignNational ? 'FRRO Ready' : 'Pending',
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    nights: input.nights,
    nightlyDirectRate: input.nightlyDirectRate,
    nightlyOtaRate: input.nightlyOtaRate,
    subtotal,
    gstRate,
    gstAmount,
    totalAmount,
    advancePaid25,
    balanceAtDesk75,
    otaSavingsAmount,
    upiReference: input.upiReference ?? `UPI${Date.now().toString().slice(-10)}`,
    createdAt: new Date().toISOString(),
  };

  const next = [created, ...existing];
  writeStorage(BOOKINGS_STORAGE_KEY, next);
  return created;
}

export function getCustomStays(): Stay[] {
  return readStorage<Stay[]>(CUSTOM_STAYS_STORAGE_KEY, () => []);
}

export function getAllStays(): Stay[] {
  const custom = getCustomStays();
  return [...custom, ...SEED_STAYS];
}

export function getStayBySlug(slug: string): Stay | undefined {
  return getAllStays().find((stay) => stay.slug === slug);
}

export function addCustomStay(input: CustomStayInput): Stay {
  const existingCustom = getCustomStays();
  const baseSlug = slugify(input.name) || 'hill-stay';
  const allSlugs = new Set(getAllStays().map((stay) => stay.slug));
  const uniqueSlug = allSlugs.has(baseSlug) ? `${baseSlug}-${existingCustom.length + 1}` : baseSlug;

  const created: Stay = {
    id: `stay-custom-${Date.now()}`,
    slug: uniqueSlug,
    name: input.name.trim(),
    tagline:
      input.tagline?.trim() ||
      `Direct-booking hill stay in ${input.destination}, ${input.state} with 0% OTA commission.`,
    destination: input.destination,
    state: input.state,
    type: input.type,
    elevationMeters: 1550,
    rating: 4.9,
    reviewCount: 1,
    verifiedSince: '2026',
    hostName: input.hostName.trim(),
    hostRole: 'Property Owner',
    whatsappNumber: input.whatsappNumber.trim(),
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM',
    weatherReschedulePolicy:
      'Complimentary 90-day date shift if mountain highway conditions interrupt travel.',
    heroImage: `/images/stays/${uniqueSlug}.jpg`,
    galleryImages: [`/images/stays/${uniqueSlug}.jpg`],
    amenities: ['Hot Water', 'Wi-Fi', '25% UPI Advance Lock', 'Direct WhatsApp Desk'],
    rooms: [
      {
        id: `room-${uniqueSlug}-primary`,
        name: input.roomName.trim() || 'Mountain Deluxe Room',
        bedConfig: '1 Queen Bed · Valley View',
        maxGuests: 2,
        roomCount: Math.max(1, input.roomCount),
        directRate: input.directRate,
        otaRate: Math.max(input.otaRate, input.directRate + 600),
        highlights: ['Direct tariff savings', 'Instant UPI lock'],
      },
    ],
    localPicks: [
      {
        category: 'Cab',
        title: 'Direct Host Pickup Coordination',
        detail: `Message ${input.hostName} on WhatsApp for airport/station cab rates.`,
        contactOrDistance: input.whatsappNumber,
      },
    ],
    isCustom: true,
  };

  const next = [created, ...existingCustom];
  writeStorage(CUSTOM_STAYS_STORAGE_KEY, next);
  return created;
}
