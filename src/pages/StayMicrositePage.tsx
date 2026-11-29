import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getStayBySlug } from '../store/bookingStore';
import { StayBookingLedger } from '../features/traveler/StayBookingLedger';
import { StayMicrositeHeader } from '../features/traveler/StayMicrositeHeader';
import { StayRoomSelector } from '../features/traveler/StayRoomSelector';
import { WhatsAppHostModal } from '../features/traveler/WhatsAppHostModal';
import { formatINR, getGstRate, getLocalDateString } from '../utils/format';
import { NotFoundPage } from './NotFoundPage';

export function StayMicrositePage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const stay = useMemo(() => (slug ? getStayBySlug(slug) : undefined), [slug]);

  const today = useMemo(() => getLocalDateString(0), []);
  const tomorrow = useMemo(() => getLocalDateString(1), []);

  const initialCheckIn = searchParams.get('checkIn') || tomorrow;
  const initialNights = Math.min(7, Math.max(1, Number(searchParams.get('nights')) || 2));
  const initialGuests = Math.max(1, Number(searchParams.get('guests')) || 2);
  const initialRoomId = searchParams.get('room') || '';

  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [nights, setNights] = useState(initialNights);
  const [guests, setGuests] = useState(initialGuests);
  const [selectedRoomId, setSelectedRoomId] = useState(
    () => stay?.rooms.find((r) => r.id === initialRoomId)?.id ?? stay?.rooms[0]?.id ?? ''
  );
  const [waModalOpen, setWaModalOpen] = useState(false);

  if (!stay) return <NotFoundPage />;

  const selectedRoom = stay.rooms.find((r) => r.id === selectedRoomId) ?? stay.rooms[0];
  const maxStayGuests = Math.max(...stay.rooms.map((r) => r.maxGuests));

  const subtotal = selectedRoom.directRate * nights;
  const gstRate = getGstRate(selectedRoom.directRate);
  const totalAmount = subtotal + Math.round(subtotal * (gstRate / 100));
  const advancePaid25 = Math.round(totalAmount * 0.25);

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    const room = stay.rooms.find((r) => r.id === roomId);
    if (room && guests > room.maxGuests) {
      setGuests(room.maxGuests);
    }
  };

  const handleProceedCheckout = () => {
    const params = new URLSearchParams({
      stay: stay.slug,
      room: selectedRoom.id,
      checkIn,
      nights: String(nights),
      guests: String(guests),
    });
    navigate(`/checkout?${params.toString()}`);
  };

  return (
    <div className="pb-24 md:pb-0">
      <StayMicrositeHeader stay={stay} />

      {/* Two-Column Body */}
      <main className="bg-[#F5F1E8] py-10 text-[#121211] md:py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-4 md:px-6 lg:grid-cols-12 lg:gap-10">
          <StayRoomSelector
            stay={stay}
            selectedRoomId={selectedRoom.id}
            onSelectRoom={handleSelectRoom}
          />

          <StayBookingLedger
            room={selectedRoom}
            maxStayGuests={maxStayGuests}
            checkIn={checkIn}
            nights={nights}
            guests={guests}
            minCheckIn={today}
            onCheckInChange={setCheckIn}
            onNightsChange={setNights}
            onGuestsChange={setGuests}
            onProceedCheckout={handleProceedCheckout}
            onAskWhatsApp={() => setWaModalOpen(true)}
          />
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-[#C5A46D]/30 bg-[#121211] px-4 py-3 md:hidden">
        <div className="flex flex-col">
          <span className="text-base font-medium text-[#F5F1E8] tabular-nums">
            {formatINR(selectedRoom.directRate)} / night
          </span>
          <span className="text-xs text-[#C5A46D] tabular-nums">
            25% Advance: {formatINR(advancePaid25)} · {nights} night{nights > 1 ? 's' : ''}
          </span>
        </div>
        <button
          type="button"
          onClick={handleProceedCheckout}
          className="min-h-[44px] shrink-0 rounded-[2px] bg-[#C5A46D] px-5 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682]"
        >
          Lock Room
        </button>
      </div>

      <WhatsAppHostModal
        isOpen={waModalOpen}
        stay={stay}
        roomName={selectedRoom.name}
        checkIn={checkIn}
        nights={nights}
        guests={guests}
        onClose={() => setWaModalOpen(false)}
      />
    </div>
  );
}
