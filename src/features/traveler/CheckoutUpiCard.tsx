import { ArrowRight, Check, CreditCard, Lock } from 'lucide-react';
import { formatINR } from '../../utils/format';

export type UpiMode = 'app' | 'id' | 'card';
export type UpiAppOption = 'Google Pay' | 'PhonePe' | 'Paytm';

interface CheckoutUpiCardProps {
  advanceAmount: number;
  balanceAmount: number;
  upiMode: UpiMode;
  selectedApp: UpiAppOption;
  upiId: string;
  cardHolderName: string;
  upiError?: string;
  submitPhase: 'idle' | 'verifying' | 'locking';
  onModeChange: (mode: UpiMode) => void;
  onSelectApp: (app: UpiAppOption) => void;
  onUpiIdChange: (value: string) => void;
  onCardHolderNameChange: (value: string) => void;
}

function GooglePayLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function PhonePeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#5F259F" />
      <path
        fill="#FFFFFF"
        d="M14.6 10.8c0-2-1.4-3.3-3.7-3.3H8.2v9h1.9v-3h.8c2.3 0 3.7-1.2 3.7-2.7zm-1.9 0c0 .8-.6 1.3-1.8 1.3h-.8V8.9h.8c1.2 0 1.8.5 1.8 1.9z"
      />
    </svg>
  );
}

function PaytmLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#002970" />
      <rect x="4" y="16" width="16" height="2.5" rx="1" fill="#00BAF2" />
      <path
        fill="#FFFFFF"
        d="M7.5 13.5v-6h2.7c1.5 0 2.5.8 2.5 2.1s-1 2.1-2.5 2.1H9.2v1.8H7.5zm1.7-3.1h.9c.6 0 1-.3 1-.8s-.4-.8-1-.8h-.9v1.6zm5.3 3.1v-4.3h1.5v4.3h-1.5zm0-5.1V7h1.5v1.4h-1.5z"
      />
    </svg>
  );
}

const UPI_APPS: { name: UpiAppOption; Logo: () => React.JSX.Element }[] = [
  { name: 'Google Pay', Logo: GooglePayLogo },
  { name: 'PhonePe', Logo: PhonePeLogo },
  { name: 'Paytm', Logo: PaytmLogo },
];

export function CheckoutUpiCard({
  advanceAmount,
  balanceAmount,
  upiMode,
  selectedApp,
  upiId,
  cardHolderName,
  upiError,
  submitPhase,
  onModeChange,
  onSelectApp,
  onUpiIdChange,
  onCardHolderNameChange,
}: CheckoutUpiCardProps) {
  const isSubmitting = submitPhase !== 'idle';

  return (
    <section className="flex flex-col gap-5 rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5 md:p-6">
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-[26px] leading-[1.15] font-semibold text-[#121211]">
            25% Verified Advance Payment
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2F6F5E]">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>0% gateway markup</span>
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#2A2E2B]">
          Pay <strong className="font-medium text-[#121211] tabular-nums">{formatINR(advanceAmount)}</strong> now
          via UPI or international card to lock the property&apos;s live calendar. Pay the remaining{' '}
          <strong className="font-medium text-[#121211] tabular-nums">{formatINR(balanceAmount)}</strong>{' '}
          (75%) directly at check-in.
        </p>
      </div>

      {/* Mode Switch */}
      <div
        role="tablist"
        aria-label="Payment method"
        className="grid grid-cols-3 gap-1.5 rounded-[2px] border border-[#121211]/15 bg-[#EFE9DC] p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={upiMode === 'app'}
          onClick={() => onModeChange('app')}
          className={`min-h-[44px] rounded-[2px] px-1.5 text-[11px] font-medium transition-colors duration-200 sm:px-3 sm:text-xs ${
            upiMode === 'app'
              ? 'bg-[#121211] text-[#F5F1E8]'
              : 'text-[#2A2E2B] hover:text-[#121211]'
          }`}
        >
          UPI Apps
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={upiMode === 'id'}
          onClick={() => onModeChange('id')}
          className={`min-h-[44px] rounded-[2px] px-1.5 text-[11px] font-medium transition-colors duration-200 sm:px-3 sm:text-xs ${
            upiMode === 'id'
              ? 'bg-[#121211] text-[#F5F1E8]'
              : 'text-[#2A2E2B] hover:text-[#121211]'
          }`}
        >
          Enter UPI ID
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={upiMode === 'card'}
          onClick={() => onModeChange('card')}
          className={`min-h-[44px] rounded-[2px] px-1.5 text-[11px] font-medium transition-colors duration-200 sm:px-3 sm:text-xs ${
            upiMode === 'card'
              ? 'bg-[#121211] text-[#F5F1E8]'
              : 'text-[#2A2E2B] hover:text-[#121211]'
          }`}
        >
          Card / Foreign
        </button>
      </div>

      {upiMode === 'app' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {UPI_APPS.map(({ name, Logo }) => {
            const active = selectedApp === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => onSelectApp(name)}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[2px] border px-3 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'border-[#121211] bg-[#121211] text-[#C5A46D]'
                    : 'border-[#121211]/20 bg-[#F5F1E8] text-[#121211] hover:border-[#121211]'
                }`}
              >
                <Logo />
                <span>{name}</span>
                {active ? <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : upiMode === 'id' ? (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="payer-upi-id" className="text-xs font-medium text-[#2A2E2B]">
            Your UPI ID
          </label>
          <input
            id="payer-upi-id"
            type="text"
            placeholder="name@bank (e.g. ananya@okicici)"
            value={upiId}
            onChange={(e) => onUpiIdChange(e.target.value)}
            className={`h-11 min-h-[44px] w-full rounded-[2px] border bg-[#F5F1E8] px-3 text-base text-[#121211] placeholder:text-[#8C857B] transition-colors duration-200 focus:border-[#121211] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
              upiError ? 'border-[#C04A3E]' : 'border-[#121211]/25'
            }`}
          />
          {upiError ? <p className="text-xs text-[#C04A3E]">{upiError}</p> : null}
        </div>
      ) : (
        <div className="flex flex-col gap-3 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#121211]">
              <CreditCard className="h-4 w-4 text-[#8E734E]" strokeWidth={1.75} aria-hidden="true" />
              <span>International Card / Foreign Guests (No Indian UPI needed)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-[2px] border border-[#121211]/15 bg-[#F5F1E8] px-2 py-0.5 text-[11px] font-semibold text-[#1A1F71]">
                VISA
              </span>
              <span className="rounded-[2px] border border-[#121211]/15 bg-[#F5F1E8] px-2 py-0.5 text-[11px] font-semibold text-[#EB001B]">
                Mastercard
              </span>
              <span className="rounded-[2px] border border-[#121211]/15 bg-[#F5F1E8] px-2 py-0.5 text-[11px] font-semibold text-[#006FCF]">
                Amex
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="cardholder-name" className="mb-1.5 block text-xs font-medium text-[#2A2E2B]">
              Name on card
            </label>
            <input
              id="cardholder-name"
              type="text"
              placeholder="e.g. Elena Rostova"
              value={cardHolderName}
              onChange={(e) => onCardHolderNameChange(e.target.value)}
              className={`h-11 min-h-[44px] w-full rounded-[2px] border bg-[#F5F1E8] px-3 text-base text-[#121211] placeholder:text-[#8C857B] transition-colors duration-200 focus:border-[#121211] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
                upiError ? 'border-[#C04A3E]' : 'border-[#121211]/25'
              }`}
            />
            {upiError ? <p className="mt-1 text-xs text-[#C04A3E]">{upiError}</p> : null}
          </div>

          <p className="text-xs leading-relaxed text-[#2A2E2B]">
            Demo authorization only — no real card number is requested or charged. Locks the room
            and marks your stay ready for desk check-in.
          </p>
        </div>
      )}

      {/* Trust Note */}
      <div className="rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4 text-xs leading-relaxed text-[#2A2E2B]">
        <span className="mb-1 block font-medium text-[#121211]">
          Verified direct lock · Weather reschedule cover
        </span>
        Instead of sending money to an unverified personal UPI handle, this 25% advance confirms
        your room directly on the host&apos;s PMS and includes free date rescheduling if hill
        highways close due to weather.
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-5 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682] disabled:cursor-not-allowed disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] tabular-nums"
      >
        {submitPhase === 'verifying' ? (
          <span>
            {upiMode === 'card'
              ? 'Verifying 25% card authorization...'
              : 'Verifying 25% UPI advance...'}
          </span>
        ) : submitPhase === 'locking' ? (
          <span>Locking room in host calendar...</span>
        ) : (
          <>
            <span>Pay {formatINR(advanceAmount)} &amp; Lock Room</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </>
        )}
      </button>
    </section>
  );
}
