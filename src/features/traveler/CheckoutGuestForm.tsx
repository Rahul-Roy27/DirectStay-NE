import { ShieldCheck } from 'lucide-react';
import type { GuestIdType } from '../../types/booking';

export interface CheckoutGuestFormValues {
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  guestCity: string;
  isForeignNational: boolean;
  guestIdType: GuestIdType;
  guestIdLast4: string;
  arrivalWindow: string;
  specialNote: string;
  selectedRequests: string[];
}

export interface CheckoutFormErrors {
  guestName?: string;
  guestPhone?: string;
  guestEmail?: string;
  guestCity?: string;
  upi?: string;
}

interface CheckoutGuestFormProps {
  values: CheckoutGuestFormValues;
  errors: CheckoutFormErrors;
  onChange: <K extends keyof CheckoutGuestFormValues>(
    field: K,
    value: CheckoutGuestFormValues[K]
  ) => void;
  onToggleRequest: (tag: string) => void;
}

const REQUEST_OPTIONS = [
  'Room heater needed',
  'Home-cooked dinner',
  'Early check-in',
  'Secured parking',
];

const ARRIVAL_WINDOWS = ['12 PM – 3 PM', '3 PM – 6 PM', 'After 6 PM'];

export function CheckoutGuestForm({
  values,
  errors,
  onChange,
  onToggleRequest,
}: CheckoutGuestFormProps) {
  const inputBase =
    'h-11 min-h-[44px] w-full rounded-[2px] border bg-[#F5F1E8] px-3 text-base text-[#121211] placeholder:text-[#8C857B] transition-colors duration-200 focus:border-[#121211] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]';

  return (
    <div className="flex flex-col gap-6">
      {/* Guest Details */}
      <section className="flex flex-col gap-5 rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5 md:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold text-[#121211]">
            Guest details
          </h1>
          <p className="text-sm text-[#2A2E2B]">
            Your pass and 5%/18% GST tax invoice are issued directly under these details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="guest-name" className="mb-1.5 block text-xs font-medium text-[#2A2E2B]">
              Full name
            </label>
            <input
              id="guest-name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ananya Das"
              value={values.guestName}
              onChange={(e) => onChange('guestName', e.target.value)}
              className={`${inputBase} ${
                errors.guestName ? 'border-[#C04A3E]' : 'border-[#121211]/25'
              }`}
            />
            {errors.guestName ? (
              <p className="mt-1 text-xs text-[#C04A3E]">{errors.guestName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              WhatsApp / Mobile (10 digits)
            </label>
            <input
              id="guest-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={values.guestPhone}
              onChange={(e) => onChange('guestPhone', e.target.value)}
              className={`${inputBase} tabular-nums ${
                errors.guestPhone ? 'border-[#C04A3E]' : 'border-[#121211]/25'
              }`}
            />
            {errors.guestPhone ? (
              <p className="mt-1 text-xs text-[#C04A3E]">{errors.guestPhone}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="guest-email"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Email (for GST receipt)
            </label>
            <input
              id="guest-email"
              type="email"
              autoComplete="email"
              placeholder="you@domain.com"
              value={values.guestEmail}
              onChange={(e) => onChange('guestEmail', e.target.value)}
              className={`${inputBase} ${
                errors.guestEmail ? 'border-[#C04A3E]' : 'border-[#121211]/25'
              }`}
            />
            {errors.guestEmail ? (
              <p className="mt-1 text-xs text-[#C04A3E]">{errors.guestEmail}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="guest-city" className="mb-1.5 block text-xs font-medium text-[#2A2E2B]">
              Origin city
            </label>
            <input
              id="guest-city"
              type="text"
              autoComplete="address-level2"
              placeholder="e.g. Guwahati"
              value={values.guestCity}
              onChange={(e) => onChange('guestCity', e.target.value)}
              className={`${inputBase} ${
                errors.guestCity ? 'border-[#C04A3E]' : 'border-[#121211]/25'
              }`}
            />
            {errors.guestCity ? (
              <p className="mt-1 text-xs text-[#C04A3E]">{errors.guestCity}</p>
            ) : null}
          </div>
        </div>

        {/* Citizenship & FRRO Readiness */}
        <div className="flex flex-col gap-3 border-t border-[#121211]/12 pt-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-medium text-[#2A2E2B]">Guest citizenship</span>
            <div
              role="radiogroup"
              aria-label="Guest citizenship"
              className="grid grid-cols-2 gap-1.5 rounded-[2px] border border-[#121211]/15 bg-[#EFE9DC] p-1"
            >
              <button
                type="button"
                role="radio"
                aria-checked={!values.isForeignNational}
                onClick={() => {
                  onChange('isForeignNational', false);
                  if (values.guestIdType === 'Passport') onChange('guestIdType', 'Aadhaar');
                }}
                className={`min-h-[44px] rounded-[2px] px-3 text-xs font-medium transition-colors duration-200 ${
                  !values.isForeignNational
                    ? 'bg-[#121211] text-[#F5F1E8]'
                    : 'text-[#2A2E2B] hover:text-[#121211]'
                }`}
              >
                Indian Citizen
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={values.isForeignNational}
                onClick={() => {
                  onChange('isForeignNational', true);
                  onChange('guestIdType', 'Passport');
                }}
                className={`min-h-[44px] rounded-[2px] px-3 text-xs font-medium transition-colors duration-200 ${
                  values.isForeignNational
                    ? 'bg-[#121211] text-[#F5F1E8]'
                    : 'text-[#2A2E2B] hover:text-[#121211]'
                }`}
              >
                Foreign National
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="guest-id-type"
                className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
              >
                {values.isForeignNational
                  ? 'FRRO check-in ID (optional)'
                  : 'Check-in ID type (optional)'}
              </label>
              <select
                id="guest-id-type"
                value={values.guestIdType}
                onChange={(e) => onChange('guestIdType', e.target.value as GuestIdType)}
                className={`${inputBase} border-[#121211]/25`}
              >
                {values.isForeignNational ? (
                  <option value="Passport">Passport (FRRO Form C)</option>
                ) : (
                  <>
                    <option value="Aadhaar">Aadhaar</option>
                    <option value="Driving License">Driving License</option>
                    <option value="Passport">Passport</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="guest-id-last4"
                className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
              >
                {values.isForeignNational
                  ? 'Passport last 4 digits (optional)'
                  : 'ID last 4 digits (optional)'}
              </label>
              <input
                id="guest-id-last4"
                type="text"
                maxLength={4}
                placeholder="e.g. 4821"
                value={values.guestIdLast4}
                onChange={(e) =>
                  onChange('guestIdLast4', e.target.value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4))
                }
                className={`${inputBase} border-[#121211]/25 tabular-nums`}
              />
            </div>

            <div className="flex items-start gap-2 text-xs text-[#2A2E2B] sm:col-span-2">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6F5E]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>
                {values.isForeignNational
                  ? 'Pre-marks your stay as FRRO Form III ready for Northeast protected-area check-in.'
                  : 'Speeds up front-desk verification; full ID is checked only at arrival.'}
              </span>
            </div>
          </div>
        </div>

        {/* Arrival & Special Requests */}
        <div className="grid grid-cols-1 gap-4 border-t border-[#121211]/12 pt-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="arrival-window"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Expected arrival window
            </label>
            <select
              id="arrival-window"
              value={values.arrivalWindow}
              onChange={(e) => onChange('arrivalWindow', e.target.value)}
              className={`${inputBase} border-[#121211]/25`}
            >
              {ARRIVAL_WINDOWS.map((win) => (
                <option key={win} value={win}>
                  {win}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="special-note"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Arrival or special note (optional)
            </label>
            <input
              id="special-note"
              type="text"
              placeholder="e.g. Arriving via Dimapur Sumo"
              value={values.specialNote}
              onChange={(e) => onChange('specialNote', e.target.value)}
              className={`${inputBase} border-[#121211]/25`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium text-[#2A2E2B]">Optional stay requests</span>
          <div className="flex flex-wrap gap-2">
            {REQUEST_OPTIONS.map((tag) => {
              const active = values.selectedRequests.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleRequest(tag)}
                  className={`min-h-[44px] rounded-[2px] border px-3.5 text-xs font-medium transition-colors duration-200 ${
                    active
                      ? 'border-[#121211] bg-[#121211] text-[#F5F1E8]'
                      : 'border-[#121211]/20 bg-[#F5F1E8] text-[#2A2E2B] hover:border-[#121211]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
