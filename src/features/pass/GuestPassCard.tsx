import { useState } from 'react';
import { Check, Copy, FileText, MessageSquare } from 'lucide-react';
import type { Booking } from '../../types/booking';
import type { Stay } from '../../types/stay';
import { formatINR } from '../../utils/format';

interface GuestPassCardProps {
  booking: Booking;
  stay?: Stay;
  onOpenGstReceipt: () => void;
}

const WHATSAPP_DEMO_NUMBER = '918787638176';

/**
 * Generates a deterministic 5x5 inner QR data pattern from bookingId so every
 * booking renders a distinct, crisp front-desk pass code.
 */
function buildQrCells(seed: string): boolean[] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const cells: boolean[] = [];
  for (let i = 0; i < 25; i += 1) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    cells.push((hash & 1) === 1 || i === 12);
  }
  return cells;
}

export function GuestPassCard({ booking, stay, onOpenGstReceipt }: GuestPassCardProps) {
  const [copied, setCopied] = useState(false);

  const qrCells = buildQrCells(booking.id);
  const locationLabel = stay ? `${stay.destination}, ${stay.state}` : 'Northeast India';
  const waText = `Hi ${booking.stayName}, sharing my DirectStay Booking ID ${booking.id} (${booking.roomName}, ${booking.checkIn} to ${booking.checkOut}, ${booking.nights} night${booking.nights > 1 ? 's' : ''}).`;
  const waHref = `https://wa.me/${WHATSAPP_DEMO_NUMBER}?text=${encodeURIComponent(waText)}`;

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="rounded-[4px] border border-[#C5A46D]/35 bg-[#121211] p-5 text-[#F5F1E8] md:p-8">
      {/* Top Status Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A46D]/20 pb-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#2F6F5E] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#F5F1E8]">
            <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Confirmed · Room Locked</span>
          </span>
          <span className="text-xs text-[#D4CEC3]">
            {booking.isForeignNational ? 'Foreign National' : 'Indian Citizen'}
          </span>
        </div>

        <div className="text-left sm:text-right">
          <span className="block text-[11px] text-[#8C857B]">Booking ID</span>
          <span className="font-mono text-sm font-semibold text-[#C5A46D] tabular-nums">
            {booking.id}
          </span>
        </div>
      </div>

      {/* Main Boarding-Pass Grid */}
      <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-12 md:items-center">
        <div className="flex flex-col gap-4 md:col-span-8">
          <div>
            <span className="text-xs font-medium text-[#C5A46D]">{locationLabel}</span>
            <h1 className="mt-1 font-display text-[30px] leading-[1.12] font-semibold text-[#F5F1E8] md:text-[38px]">
              {booking.stayName}
            </h1>
            <p className="mt-1 text-sm text-[#D4CEC3]">{booking.roomName}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-[4px] border border-[#C5A46D]/20 bg-[#1A1A18] p-4 sm:grid-cols-4">
            <div>
              <span className="block text-xs text-[#8C857B]">Check-in</span>
              <span className="mt-0.5 block text-sm font-medium text-[#F5F1E8] tabular-nums">
                {booking.checkIn}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#8C857B]">Check-out</span>
              <span className="mt-0.5 block text-sm font-medium text-[#F5F1E8] tabular-nums">
                {booking.checkOut}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#8C857B]">Stay length</span>
              <span className="mt-0.5 block text-sm font-medium text-[#F5F1E8] tabular-nums">
                {booking.nights} night{booking.nights > 1 ? 's' : ''}
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#8C857B]">Guests</span>
              <span className="mt-0.5 block text-sm font-medium text-[#F5F1E8] tabular-nums">
                {booking.guestCount} guest{booking.guestCount > 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[#D4CEC3]">
            <span>
              Primary guest:{' '}
              <strong className="font-medium text-[#F5F1E8]">{booking.guestName}</strong>
            </span>
            <span>
              Assigned unit:{' '}
              <strong className="font-medium text-[#F5F1E8] tabular-nums">{booking.roomUnit}</strong>
            </span>
            {booking.upiReference ? (
              <span>
                Payment ref:{' '}
                <strong className="font-medium text-[#F5F1E8] tabular-nums">
                  {booking.upiReference}
                </strong>
              </span>
            ) : null}
          </div>
        </div>

        {/* Front-Desk QR Code */}
        <div className="flex flex-col items-center justify-center rounded-[4px] border border-[#C5A46D]/25 bg-[#1A1A18] p-5 md:col-span-4">
          <div className="rounded-[4px] bg-[#F5F1E8] p-3">
            <svg
              viewBox="0 0 88 88"
              className="h-28 w-28"
              role="img"
              aria-label={`Front-desk check-in QR code for ${booking.id}`}
            >
              {/* Three corner finder squares */}
              <rect x="4" y="4" width="22" height="22" fill="none" stroke="#121211" strokeWidth="4" />
              <rect x="11" y="11" width="8" height="8" fill="#121211" />
              <rect x="62" y="4" width="22" height="22" fill="none" stroke="#121211" strokeWidth="4" />
              <rect x="69" y="11" width="8" height="8" fill="#121211" />
              <rect x="4" y="62" width="22" height="22" fill="none" stroke="#121211" strokeWidth="4" />
              <rect x="11" y="69" width="8" height="8" fill="#121211" />

              {/* Deterministic center data matrix */}
              {qrCells.map((filled, idx) => {
                if (!filled) return null;
                const row = Math.floor(idx / 5);
                const col = idx % 5;
                return (
                  <rect
                    key={idx}
                    x={31 + col * 6}
                    y={31 + row * 6}
                    width="5"
                    height="5"
                    fill={idx === 12 ? '#2F6F5E' : '#121211'}
                  />
                );
              })}

              {/* Edge alignment blocks */}
              <rect x="32" y="6" width="6" height="6" fill="#121211" />
              <rect x="44" y="10" width="8" height="6" fill="#121211" />
              <rect x="6" y="34" width="6" height="8" fill="#121211" />
              <rect x="74" y="34" width="6" height="10" fill="#121211" />
              <rect x="64" y="64" width="10" height="10" fill="#2F6F5E" />
              <rect x="34" y="72" width="12" height="6" fill="#121211" />
            </svg>
          </div>
          <span className="mt-3 text-xs font-medium text-[#C5A46D] tabular-nums">{booking.id}</span>
          <span className="mt-0.5 text-[11px] text-[#8C857B]">Show at reception on arrival</span>
        </div>
      </div>

      {/* Payment Split Strip */}
      <div className="grid grid-cols-1 gap-3 border-t border-dashed border-[#C5A46D]/25 pt-5 sm:grid-cols-3">
        <div className="rounded-[4px] border border-[#2F6F5E]/60 bg-[#2F6F5E]/15 p-4">
          <span className="block text-xs text-[#D4CEC3]">25% Verified Advance Paid</span>
          <span className="mt-1 block font-display text-[26px] font-semibold text-[#58A992] tabular-nums">
            {formatINR(booking.advancePaid25)}
          </span>
        </div>

        <div className="rounded-[4px] border border-[#C5A46D]/30 bg-[#1A1A18] p-4">
          <span className="block text-xs text-[#D4CEC3]">75% Balance Payable at Stay</span>
          <span className="mt-1 block font-display text-[26px] font-semibold text-[#C5A46D] tabular-nums">
            {formatINR(booking.balanceAtDesk75)}
          </span>
        </div>

        <div className="rounded-[4px] border border-[#C5A46D]/20 bg-[#1A1A18] p-4">
          <span className="block text-xs text-[#D4CEC3]">Saved vs. Booking Apps</span>
          <span className="mt-1 block font-display text-[26px] font-semibold text-[#F5F1E8] tabular-nums">
            {formatINR(booking.otaSavingsAmount)}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={onOpenGstReceipt}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682]"
        >
          <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>View / Print GST Receipt</span>
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] bg-[#2F6F5E] px-4 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:bg-[#276B55]"
        >
          <MessageSquare className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Message Host on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#C5A46D]/35 px-4 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D]"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#58A992]" strokeWidth={1.75} aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Copy Pass Link</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
