export type CircuitDestination =
  | 'Kohima'
  | 'Khonoma'
  | 'Gangtok'
  | 'Pelling'
  | 'Lachung'
  | 'Shillong';

export type StayState =
  | 'Nagaland'
  | 'Sikkim'
  | 'Meghalaya'
  | 'Arunachal Pradesh';

export type NortheastState =
  | StayState
  | 'Assam'
  | 'Manipur'
  | 'Mizoram'
  | 'Tripura';

export type StayType =
  | 'Boutique Hotel'
  | 'Heritage Homestay'
  | 'Eco Lodge'
  | 'Mountain Retreat';

export interface RoomCategory {
  id: string;
  name: string;
  bedConfig: string;
  maxGuests: number;
  roomCount: number;
  directRate: number;
  otaRate: number;
  highlights: string[];
}

export interface LocalPick {
  category: 'Food' | 'Cab' | 'Permit' | 'Viewpoint';
  title: string;
  detail: string;
  contactOrDistance?: string;
}

export interface Stay {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  destination: CircuitDestination;
  state: StayState;
  type: StayType;
  elevationMeters: number;
  rating: number;
  reviewCount: number;
  verifiedSince: string;
  hostName: string;
  hostRole: string;
  whatsappNumber: string;
  gstin?: string;
  checkInTime: string;
  checkOutTime: string;
  weatherReschedulePolicy: string;
  heroImage: string;
  galleryImages: string[];
  amenities: string[];
  rooms: RoomCategory[];
  localPicks: LocalPick[];
  isCustom?: boolean;
}

export interface PermitChecklistItem {
  id: string;
  label: string;
  required: boolean;
  note: string;
}

export interface StatePermitGuide {
  state: StayState;
  permitName: string;
  authority: string;
  validitySummary: string;
  items: PermitChecklistItem[];
}

export interface CustomStayInput {
  name: string;
  destination: CircuitDestination;
  state: StayState;
  type: StayType;
  hostName: string;
  whatsappNumber: string;
  roomName: string;
  directRate: number;
  otaRate: number;
  roomCount: number;
  tagline?: string;
}
