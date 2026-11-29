import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { GstReceiptModal } from '../features/pass/GstReceiptModal';
import { GuestPassCard } from '../features/pass/GuestPassCard';
import { LocalPicksCard } from '../features/pass/LocalPicksCard';
import { PermitChecklistCard } from '../features/pass/PermitChecklistCard';
import { getBookingById, getStayBySlug } from '../store/bookingStore';

export function GuestPassPage() {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [gstModalOpen, setGstModalOpen] = useState(false);

  const booking = useMemo(
    () => (bookingId ? getBookingById(bookingId) : undefined),
    [bookingId]
  );
  const stay = useMemo(
    () => (booking ? getStayBySlug(booking.staySlug) : undefined),
    [booking]
  );

  if (!booking) {
    return (
      <section className="bg-[#F5F1E8] px-4 py-16 text-[#121211] md:px-6 md:py-24">
        <div className="mx-auto flex max-w-lg flex-col items-start gap-5 rounded-[4px] border border-[#121211]/15 bg-[#EFE9DC] p-6 md:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#8E734E]/30 bg-[#F5F1E8] text-[#8E734E]">
            <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[28px] leading-[1.15] font-semibold text-[#121211]">
              Guest Pass not found
            </h1>
            <p className="text-sm leading-relaxed text-[#2A2E2B]">
              We could not find a reservation matching{' '}
              <span className="font-mono font-medium text-[#121211]">
                {bookingId ?? 'this ID'}
              </span>{' '}
              in this browser. Book a verified mountain stay to generate a live pass.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/#stays"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#121211] px-5 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:bg-[#2A2E2B]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Explore verified stays</span>
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-[2px] border border-[#121211]/25 px-5 text-sm font-medium text-[#121211] transition-colors duration-200 hover:border-[#121211]"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#F5F1E8] text-[#121211]">
      {/* Sub-header */}
      <div className="no-print border-b border-[#C5A46D]/20 bg-[#121211] text-[#F5F1E8]">
        <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-between gap-3 px-4 md:px-6">
          <Link
            to="/#stays"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D4CEC3] transition-colors duration-200 hover:text-[#C5A46D]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Explore more stays</span>
          </Link>
          <span className="text-xs font-medium text-[#58A992] whitespace-nowrap">
            Live Digital Guest Pass
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-8 md:px-6 md:py-12">
        <GuestPassCard
          booking={booking}
          stay={stay}
          onOpenGstReceipt={() => setGstModalOpen(true)}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PermitChecklistCard
            bookingId={booking.id}
            isForeignNational={booking.isForeignNational}
            stay={stay}
          />
          <LocalPicksCard stay={stay} />
        </div>

        {/* Bottom Cross-Track Bridge */}
        <div className="no-print flex flex-col items-start justify-between gap-4 border-t border-[#121211]/12 pt-6 sm:flex-row sm:items-center">
          <Link
            to={stay ? `/stay/${stay.slug}` : '/'}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#2A2E2B] transition-colors duration-200 hover:text-[#121211]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to {booking.stayName}</span>
          </Link>

          <Link
            to="/dashboard"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#8E734E] transition-colors duration-200 hover:text-[#121211]"
          >
            <span>See this booking live in Host PMS</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </main>

      <GstReceiptModal
        isOpen={gstModalOpen}
        booking={booking}
        stay={stay}
        onClose={() => setGstModalOpen(false)}
      />
    </div>
  );
}
