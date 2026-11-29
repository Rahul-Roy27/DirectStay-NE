import { Shield } from 'lucide-react';
import { ResilientImage } from '../../components/ui/ResilientImage';
import type { RoomCategory, Stay } from '../../types/stay';
import { formatINR, getGstRate } from '../../utils/format';

interface CheckoutSummaryLedgerProps {
  stay: Stay;
  room: RoomCategory;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
}

export function CheckoutSummaryLedger({
  stay,
  room,
  checkIn,
  checkOut,
  nights,
  guests,
}: CheckoutSummaryLedgerProps) {
  const subtotal = room.directRate * nights;
  const gstRate = getGstRate(room.directRate);
  const gstAmount = Math.round(subtotal * (gstRate / 100));
  const totalAmount = subtotal + gstAmount;
  const advancePaid25 = Math.round(totalAmount * 0.25);
  const balanceAtDesk75 = totalAmount - advancePaid25;
  const otaSavings = Math.max(0, (room.otaRate - room.directRate) * nights);

  return (
    <aside className="flex flex-col gap-5 rounded-[4px] border border-[rgba(197,164,109,0.28)] bg-[#1A1A18] p-5 text-[#F5F1E8] lg:sticky lg:top-24 lg:col-span-5 md:p-6">
      {/* Property Header */}
      <div className="flex items-center gap-3.5 border-b border-[#C5A46D]/20 pb-4">
        <div className="h-14 w-20 shrink-0 overflow-hidden rounded-[2px] border border-[#C5A46D]/20 bg-[#2A2E2B]">
          <ResilientImage
            src={stay.heroImage}
            alt={stay.name}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-display text-[22px] leading-tight font-semibold text-[#F5F1E8]">
            {stay.name}
          </h2>
          <span className="text-xs text-[#D4CEC3]">
            {stay.destination}, {stay.state}
          </span>
        </div>
      </div>

      {/* Stay Snapshot */}
      <div className="flex flex-col gap-2 border-b border-[#C5A46D]/20 pb-4 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-[#8C857B]">Room</span>
          <span className="text-right font-medium text-[#F5F1E8]">{room.name}</span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-[#8C857B]">Dates</span>
          <span className="text-right text-[#F5F1E8] tabular-nums">
            {checkIn} → {checkOut} ({nights} night{nights > 1 ? 's' : ''})
          </span>
        </div>
        <div className="flex justify-between gap-3">
          <span className="text-[#8C857B]">Guests</span>
          <span className="text-right text-[#F5F1E8] tabular-nums">
            {guests} guest{guests > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Tabular Ledger */}
      <div className="flex flex-col gap-2.5 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-[#D4CEC3] tabular-nums">
            Direct subtotal ({formatINR(room.directRate)} × {nights})
          </span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">{formatINR(subtotal)}</span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-[#D4CEC3]">
            GST ({gstRate}% {gstRate === 5 ? 'no-ITC' : 'standard'})
          </span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">{formatINR(gstAmount)}</span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-[#D4CEC3]">Total tariff</span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">{formatINR(totalAmount)}</span>
        </div>

        {otaSavings > 0 ? (
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <span className="text-[#D4CEC3]">Total saved vs. Booking Apps</span>
            <span className="rounded-[2px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-medium text-[#F5F1E8] tabular-nums">
              − {formatINR(otaSavings)}
            </span>
          </div>
        ) : null}

        <div className="my-1.5 h-px bg-[#C5A46D]/20" />

        <div className="flex items-baseline justify-between gap-3 rounded-[4px] border border-[#C5A46D]/30 bg-[#121211] px-3.5 py-3">
          <span className="font-medium text-[#C5A46D]">Due now (25% UPI)</span>
          <span className="font-display text-[24px] font-semibold text-[#C5A46D] tabular-nums">
            {formatINR(advancePaid25)}
          </span>
        </div>

        <div className="flex justify-between gap-3 px-0.5">
          <span className="text-[#D4CEC3]">Due at check-in (75%)</span>
          <span className="font-medium text-[#F5F1E8] tabular-nums">
            {formatINR(balanceAtDesk75)}
          </span>
        </div>
      </div>

      {/* Highway Protection */}
      <div className="flex items-start gap-2.5 rounded-[4px] border border-[#C5A46D]/20 bg-[#121211] p-3.5 text-xs leading-relaxed text-[#D4CEC3]">
        <Shield
          className="mt-0.5 h-4 w-4 shrink-0 text-[#58A992]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <div>
          <span className="block font-medium text-[#F5F1E8]">Hill-highway protection</span>
          {stay.weatherReschedulePolicy}
        </div>
      </div>
    </aside>
  );
}
