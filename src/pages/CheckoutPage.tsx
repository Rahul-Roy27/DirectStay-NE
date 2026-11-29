import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CheckoutRecoveryCard } from '../components/shared/CheckoutRecoveryCard';
import {
  CheckoutGuestForm,
  type CheckoutFormErrors,
  type CheckoutGuestFormValues,
} from '../features/traveler/CheckoutGuestForm';
import { CheckoutSummaryLedger } from '../features/traveler/CheckoutSummaryLedger';
import {
  CheckoutUpiCard,
  type UpiAppOption,
  type UpiMode,
} from '../features/traveler/CheckoutUpiCard';
import { addBooking, getStayBySlug } from '../store/bookingStore';
import { formatINR, getGstRate, getLocalDateString } from '../utils/format';

function addDaysToIsoDate(dateStr: string, days: number): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return getLocalDateString(days);
  }
  parsed.setDate(parsed.getDate() + days);
  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const staySlug = searchParams.get('stay') || '';
  const roomId = searchParams.get('room') || '';
  const rawCheckIn = searchParams.get('checkIn') || getLocalDateString(1);
  const nights = Math.min(7, Math.max(1, Number(searchParams.get('nights')) || 2));

  const stay = useMemo(() => (staySlug ? getStayBySlug(staySlug) : undefined), [staySlug]);
  const room = useMemo(() => stay?.rooms.find((r) => r.id === roomId), [stay, roomId]);

  const checkIn = /^\d{4}-\d{2}-\d{2}$/.test(rawCheckIn) ? rawCheckIn : getLocalDateString(1);
  const checkOut = useMemo(() => addDaysToIsoDate(checkIn, nights), [checkIn, nights]);
  const guests = Math.min(room?.maxGuests ?? 4, Math.max(1, Number(searchParams.get('guests')) || 2));

  const [formValues, setFormValues] = useState<CheckoutGuestFormValues>({
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    guestCity: '',
    isForeignNational: false,
    guestIdType: 'Aadhaar',
    guestIdLast4: '',
    arrivalWindow: '3 PM – 6 PM',
    specialNote: '',
    selectedRequests: [],
  });

  const [upiMode, setUpiMode] = useState<UpiMode>('app');
  const [selectedApp, setSelectedApp] = useState<UpiAppOption>('Google Pay');
  const [upiId, setUpiId] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [submitPhase, setSubmitPhase] = useState<'idle' | 'verifying' | 'locking'>('idle');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  if (!stay || !room) {
    return <CheckoutRecoveryCard />;
  }

  const subtotal = room.directRate * nights;
  const gstRate = getGstRate(room.directRate);
  const totalAmount = subtotal + Math.round(subtotal * (gstRate / 100));
  const advancePaid25 = Math.round(totalAmount * 0.25);
  const balanceAtDesk75 = totalAmount - advancePaid25;

  const handleFieldChange = <K extends keyof CheckoutGuestFormValues>(
    field: K,
    value: CheckoutGuestFormValues[K]
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'isForeignNational') {
      setUpiMode(value ? 'card' : 'app');
      setErrors((prev) => ({ ...prev, upi: undefined }));
    }
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleToggleRequest = (tag: string) => {
    setFormValues((prev) => {
      const exists = prev.selectedRequests.includes(tag);
      return {
        ...prev,
        selectedRequests: exists
          ? prev.selectedRequests.filter((t) => t !== tag)
          : [...prev.selectedRequests, tag],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: CheckoutFormErrors = {};
    if (formValues.guestName.trim().length < 2) {
      nextErrors.guestName = 'Enter the primary guest full name';
    }
    const digits = formValues.guestPhone.replace(/\D/g, '');
    if (digits.length !== 10) {
      nextErrors.guestPhone = 'Enter a valid 10-digit mobile number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.guestEmail.trim())) {
      nextErrors.guestEmail = 'Enter a valid email for your GST receipt';
    }
    if (formValues.guestCity.trim().length < 2) {
      nextErrors.guestCity = 'Enter your origin city';
    }
    if (upiMode === 'id' && !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim())) {
      nextErrors.upi = 'Enter a valid UPI ID (e.g. name@okicici)';
    }
    if (upiMode === 'card' && cardHolderName.trim().length < 2) {
      nextErrors.upi = 'Enter the cardholder name';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (submitPhase !== 'idle' || !validate()) return;

    setSubmitPhase('verifying');
    const t1 = window.setTimeout(() => {
      setSubmitPhase('locking');
    }, 600);

    const t2 = window.setTimeout(() => {
      const phoneDigits = formValues.guestPhone.replace(/\D/g, '').slice(-10);
      const formattedPhone = `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`;
      const upiRefPrefix =
        upiMode === 'card'
          ? 'CARD'
          : upiMode === 'app'
            ? selectedApp.slice(0, 3).toUpperCase()
            : 'UPI';

      const created = addBooking({
        stayId: stay.id,
        staySlug: stay.slug,
        stayName: stay.name,
        roomId: room.id,
        roomName: room.name,
        guestName: formValues.guestName.trim(),
        guestPhone: formattedPhone,
        guestEmail: formValues.guestEmail.trim(),
        guestCity: formValues.guestCity.trim(),
        guestCount: guests,
        isForeignNational: formValues.isForeignNational,
        guestIdType: formValues.guestIdType,
        guestIdLast4: formValues.guestIdLast4 || '0000',
        checkIn,
        checkOut,
        nights,
        nightlyDirectRate: room.directRate,
        nightlyOtaRate: room.otaRate,
        upiReference: `${upiRefPrefix}${Date.now().toString().slice(-8)}`,
      });

      navigate(`/pass/${created.id}`);
    }, 1200);

    timersRef.current.push(t1, t2);
  };

  return (
    <div className="bg-[#F5F1E8] text-[#121211]">
      {/* Sub-header Bar */}
      <div className="border-b border-[#C5A46D]/20 bg-[#121211] text-[#F5F1E8]">
        <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-between gap-3 px-4 md:px-6">
          <Link
            to={`/stay/${stay.slug}?checkIn=${checkIn}&nights=${nights}&guests=${guests}&room=${room.id}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#D4CEC3] transition-colors duration-200 hover:text-[#C5A46D]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="truncate max-w-[170px] sm:max-w-none">Back to {stay.name}</span>
          </Link>
          <span className="text-xs font-medium text-[#C5A46D] whitespace-nowrap">
            Step 2 of 2 · Direct lock
          </span>
        </div>
      </div>

      {/* Main Two-Column Checkout */}
      <main className="mx-auto max-w-[1200px] px-4 py-8 md:px-6 md:py-12">
        {/* Mobile Compact Stay Banner */}
        <div className="mb-6 flex items-center justify-between gap-3 rounded-[4px] border border-[#C5A46D]/30 bg-[#121211] p-4 text-[#F5F1E8] lg:hidden">
          <div className="min-w-0">
            <span className="block truncate font-display text-lg font-semibold">{stay.name}</span>
            <span className="text-xs text-[#D4CEC3] tabular-nums">
              {room.name} · {nights} night{nights > 1 ? 's' : ''}
            </span>
          </div>
          <div className="shrink-0 text-right">
            <span className="block text-[11px] text-[#C5A46D]">25% Due Now</span>
            <span className="font-display text-xl font-semibold text-[#C5A46D] tabular-nums">
              {formatINR(advancePaid25)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 lg:col-span-7">
            <CheckoutGuestForm
              values={formValues}
              errors={errors}
              onChange={handleFieldChange}
              onToggleRequest={handleToggleRequest}
            />

            <CheckoutUpiCard
              advanceAmount={advancePaid25}
              balanceAmount={balanceAtDesk75}
              upiMode={upiMode}
              selectedApp={selectedApp}
              upiId={upiId}
              cardHolderName={cardHolderName}
              upiError={errors.upi}
              submitPhase={submitPhase}
              onModeChange={(mode) => {
                setUpiMode(mode);
                setErrors((prev) => ({ ...prev, upi: undefined }));
              }}
              onSelectApp={setSelectedApp}
              onUpiIdChange={(val) => {
                setUpiId(val);
                if (errors.upi) setErrors((prev) => ({ ...prev, upi: undefined }));
              }}
              onCardHolderNameChange={(val) => {
                setCardHolderName(val);
                if (errors.upi) setErrors((prev) => ({ ...prev, upi: undefined }));
              }}
            />
          </form>

          <CheckoutSummaryLedger
            stay={stay}
            room={room}
            checkIn={checkIn}
            checkOut={checkOut}
            nights={nights}
            guests={guests}
          />
        </div>
      </main>
    </div>
  );
}
