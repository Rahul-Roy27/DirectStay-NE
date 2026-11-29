export type BookingSource =
  | 'Direct'
  | 'MakeMyTrip iCal'
  | 'Airbnb iCal'
  | 'Walk-in';

export type BookingStatus =
  | 'Confirmed'
  | 'Checked-In'
  | 'Checked-Out'
  | 'Blocked';

export type GuestIdStatus = 'Pending' | 'Verified' | 'FRRO Ready';

export type GuestIdType = 'Aadhaar' | 'Passport' | 'Driving License';

export interface Booking {
  id: string;
  stayId: string;
  staySlug: string;
  stayName: string;
  roomId: string;
  roomName: string;
  roomUnit: string;
  source: BookingSource;
  status: BookingStatus;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  guestCity: string;
  guestCount: number;
  isForeignNational: boolean;
  guestIdType: GuestIdType;
  guestIdLast4: string;
  guestIdStatus: GuestIdStatus;
  checkIn: string;
  checkOut: string;
  nights: number;
  nightlyDirectRate: number;
  nightlyOtaRate: number;
  subtotal: number;
  gstRate: 5 | 18;
  gstAmount: number;
  totalAmount: number;
  advancePaid25: number;
  balanceAtDesk75: number;
  otaSavingsAmount: number;
  upiReference?: string;
  createdAt: string;
}

export interface NewBookingInput {
  stayId: string;
  staySlug: string;
  stayName: string;
  roomId: string;
  roomName: string;
  roomUnit?: string;
  source?: BookingSource;
  status?: BookingStatus;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  guestCity: string;
  guestCount: number;
  isForeignNational?: boolean;
  guestIdType?: GuestIdType;
  guestIdLast4?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  nightlyDirectRate: number;
  nightlyOtaRate: number;
  upiReference?: string;
}
