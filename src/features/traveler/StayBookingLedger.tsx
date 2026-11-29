import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { RoomCategory } from '../../types/stay';
import { formatINR, getGstRate, getLocalDateString } from '../../utils/format';

interface StayBookingLedgerProps {
  room: RoomCategory;
  maxStayGuests: number;
  checkIn: string;
  nights: number;
  guests: number;
  minCheckIn: string;
  onCheckInChange: (val: string) => void;
  onNightsChange: (val: number) => void;
  onGuestsChange: (val: number) => void;
  onProceedCheckout: () => void;
  onAskWhatsApp: () => void;
}

const NIGHT_OPTIONS = [1, 2, 3, 4, 5, 6, 7];

export function StayBookingLedger({
  room,
  maxStayGuests,
  checkIn,
  nights,
  guests,
  minCheckIn,
  onCheckInChange,
  onNightsChange,
  onGuestsChange,
  onProceedCheckout,
  onAskWhatsApp,
}: StayBookingLedgerProps) {
  const subtotal = room.directRate * nights;
  const gstRate = getGstRate(room.directRate);
  const gstAmount = Math.round(subtotal * (gstRate / 100));
  const totalAmount = subtotal + gstAmount;
  const advancePaid25 = Math.round(totalAmount * 0.25);
  const balanceAtDesk75 = totalAmount - advancePaid25;
  const otaSubtotal = room.otaRate * nights;
  const otaSavings = otaSubtotal - subtotal;

  const atMinGuests = guests <= 1;
  const atMaxGuests = guests >= room.maxGuests;
  const hasLargerRoom = maxStayGuests > room.maxGuests;

  return (
    <aside className="flex flex-col gap-5 rounded-[4px] border border-[rgba(197,164,109,0.28)] bg-[#1A1A18] p-5 text-[#F5F1E8] lg:sticky lg:top-24 lg:col-span-4 md:p-6">
      {/* Selected Room */}
      <div className="flex items-baseline justify-between gap-3 border-b border-[#C5A46D]/20 pb-4">
        <div className="min-w-0">
          <span className="block text-xs font-medium text-[#C5A46D]">Selected room</span>
          <span className="block truncate text-base font-medium text-[#F5F1E8]">{room.name}</span>
        </div>
        <span className="shrink-0 font-display text-[22px] font-semibold text-[#C5A46D] tabular-nums">
          {formatINR(room.directRate)}
        </span>
      </div>

      {/* Dates & Guests */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="microsite-checkin"
            className="mb-1.5 block text-xs font-medium text-[#D4CEC3]"
          >
            Check-in
          </label>
          <input
            id="microsite-checkin"
            type="date"
            value={checkIn}
            min={minCheckIn}
            onChange={(e) => onCheckInChange(e.target.value || getLocalDateString(1))}
            className="h-11 min-h-[44px] w-full rounded-[2px] border border-[#C5A46D]/30 bg-[#121211] px-2.5 text-base text-[#F5F1E8] tabular-nums transition-colors duration-200 focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
          />
        </div>
        <div>
          <label
            htmlFor="microsite-nights"
            className="mb-1.5 block text-xs font-medium text-[#D4CEC3]"
          >
            Nights
          </label>
          <select
            id="microsite-nights"
            value={nights}
            onChange={(e) => onNightsChange(Number(e.target.value) || 2)}
            className="h-11 min-h-[44px] w-full rounded-[2px] border border-[#C5A46D]/30 bg-[#121211] px-2.5 text-base text-[#F5F1E8] tabular-nums transition-colors duration-200 focus:border-[#C5A46D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
          >
            {NIGHT_OPTIONS.map((n) => (
              <option key={n} value={n}>
                {n} Night{n > 1 ? 's' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between rounded-[2px] border border-[#C5A46D]/20 bg-[#121211] px-3 py-1.5">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-[#F5F1E8]">Guests</span>
            <span className="text-xs text-[#8C857B] tabular-nums">
              Up to {room.maxGuests} in this room
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Decrease guests"
              disabled={atMinGuests}
              onClick={() => onGuestsChange(Math.max(1, guests - 1))}
              className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[#C5A46D]/30 text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Minus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="min-w-[24px] text-center text-base font-medium text-[#F5F1E8] tabular-nums">
              {guests}
            </span>
            <button
              type="button"
              aria-label="Increase guests"
              disabled={atMaxGuests}
              onClick={() => onGuestsChange(Math.min(room.maxGuests, guests + 1))}
              className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[#C5A46D]/30 text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
        {atMaxGuests && hasLargerRoom ? (
          <p className="text-xs text-[#C5A46D]">
            At room capacity ({room.maxGuests}). Select a larger room for up to {maxStayGuests}{' '}
            guests.
          </p>
        ) : null}
      </div>

      {/* Live Tabular Price Ledger */}
      <div className="flex flex-col gap-2.5 text-sm">
        <div className="flex justify-between">
          <span className="text-[#D4CEC3] tabular-nums">
            {formatINR(room.directRate)} × {nights} night{nights > 1 ? 's' : ''}
          </span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">{formatINR(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#D4CEC3]">
            GST ({gstRate}% {gstRate === 5 ? 'no-ITC' : ''})
          </span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">{formatINR(gstAmount)}</span>
        </div>
        {otaSavings > 0 ? (
          <div className="flex items-center justify-between">
            <span className="text-[#D4CEC3]">Direct savings vs. OTAs</span>
            <span className="rounded-[2px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-medium text-[#F5F1E8] tabular-nums">
              − {formatINR(otaSavings)}
            </span>
          </div>
        ) : null}

        <div className="my-1 h-px bg-[#C5A46D]/20" />

        <div className="flex items-baseline justify-between">
          <span className="font-medium text-[#C5A46D]">Pay now (25% UPI advance)</span>
          <span className="font-display text-[22px] font-semibold text-[#C5A46D] tabular-nums">
            {formatINR(advancePaid25)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#D4CEC3]">Pay at property desk (75%)</span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">
            {formatINR(balanceAtDesk75)}
          </span>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-2.5 pt-1">
        <button
          type="button"
          onClick={onProceedCheckout}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
        >
          <span>Lock Room (25% Verified UPI)</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onAskWhatsApp}
          className="min-h-[44px] w-full rounded-[2px] border border-[#C5A46D]/35 px-4 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
        >
          Message Host on WhatsApp
        </button>
      </div>
    </aside>
  );
}
