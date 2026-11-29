import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import { DneMonogram } from '../../components/ui/BrandLogos';
import type { Booking } from '../../types/booking';
import type { Stay } from '../../types/stay';
import { formatINR } from '../../utils/format';

interface GstReceiptModalProps {
  isOpen: boolean;
  booking: Booking;
  stay?: Stay;
  onClose: () => void;
}

export function GstReceiptModal({ isOpen, booking, stay, onClose }: GstReceiptModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cgst = Math.round(booking.gstAmount / 2);
  const sgst = booking.gstAmount - cgst;
  const halfRate = booking.gstRate / 2;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gst-receipt-title"
    >
      <button
        type="button"
        aria-label="Close receipt backdrop"
        onClick={onClose}
        className="no-print fixed inset-0 bg-[#121211]/85"
      />

      <div
        id="printable-gst-receipt"
        className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-[4px] border border-[#C5A46D] bg-[#F5F1E8] p-5 text-[#121211] md:p-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#121211]/15 pb-4">
          <div className="flex items-center gap-3">
            <DneMonogram size={32} />
            <div>
              <span className="block text-xs font-medium text-[#8E734E]">
                DirectStay NE · Tax Invoice
              </span>
              <h2
                id="gst-receipt-title"
                className="font-display text-[24px] leading-tight font-semibold text-[#121211]"
              >
                {booking.stayName}
              </h2>
              {stay?.gstin ? (
                <span className="text-xs text-[#2A2E2B] tabular-nums">GSTIN: {stay.gstin}</span>
              ) : null}
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close GST receipt"
            className="no-print flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[2px] border border-[#121211]/20 transition-colors hover:border-[#121211]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Metadata */}
        <div className="grid grid-cols-2 gap-3 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-3.5 text-xs">
          <div>
            <span className="block text-[#8C857B]">Booking ID</span>
            <span className="font-semibold text-[#121211] tabular-nums">{booking.id}</span>
          </div>
          <div>
            <span className="block text-[#8C857B]">SAC Code</span>
            <span className="font-semibold text-[#121211] tabular-nums">996311 (Accommodation)</span>
          </div>
          <div>
            <span className="block text-[#8C857B]">Guest Name</span>
            <span className="font-medium text-[#121211]">{booking.guestName}</span>
          </div>
          <div>
            <span className="block text-[#8C857B]">Stay Dates</span>
            <span className="font-medium text-[#121211] tabular-nums">
              {booking.checkIn} → {booking.checkOut}
            </span>
          </div>
        </div>

        {/* Line Items */}
        <div className="flex flex-col gap-2.5 text-sm">
          <div className="flex justify-between gap-3">
            <span className="text-[#2A2E2B] tabular-nums">
              {booking.roomName} ({formatINR(booking.nightlyDirectRate)} × {booking.nights} night
              {booking.nights > 1 ? 's' : ''})
            </span>
            <span className="font-medium text-[#121211] tabular-nums">
              {formatINR(booking.subtotal)}
            </span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-[#2A2E2B] tabular-nums">
              CGST ({halfRate}% {booking.gstRate === 5 ? '· ≤ ₹7,500 slab' : ''})
            </span>
            <span className="text-[#121211] tabular-nums">{formatINR(cgst)}</span>
          </div>

          <div className="flex justify-between gap-3">
            <span className="text-[#2A2E2B] tabular-nums">SGST ({halfRate}%)</span>
            <span className="text-[#121211] tabular-nums">{formatINR(sgst)}</span>
          </div>

          <div className="my-1 h-px bg-[#121211]/15" />

          <div className="flex justify-between gap-3 text-base font-semibold">
            <span>Total Invoice Value</span>
            <span className="tabular-nums">{formatINR(booking.totalAmount)}</span>
          </div>

          <div className="flex justify-between gap-3 text-xs text-[#2F6F5E]">
            <span>25% Verified Advance Paid</span>
            <span className="font-semibold tabular-nums">− {formatINR(booking.advancePaid25)}</span>
          </div>

          <div className="flex justify-between gap-3 rounded-[2px] border border-[#121211]/15 bg-[#EFE9DC] px-3 py-2 text-sm font-semibold">
            <span>75% Balance Due at Stay</span>
            <span className="tabular-nums">{formatINR(booking.balanceAtDesk75)}</span>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#2A2E2B]">
          {booking.gstRate === 5
            ? 'Issued under India 5% GST (no ITC) accommodation slab for room rates up to ₹7,500/night.'
            : 'Issued under India 18% GST accommodation slab for room rates above ₹7,500/night.'}
        </p>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#121211] px-4 text-sm font-semibold text-[#F5F1E8] transition-colors duration-200 hover:bg-[#2A2E2B]"
        >
          <Printer className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Print / Save PDF Receipt</span>
        </button>
      </div>
    </div>
  );
}
