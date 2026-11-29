import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function CheckoutRecoveryCard() {
  return (
    <section className="bg-[#F5F1E8] px-4 py-16 text-[#121211] md:px-6 md:py-24">
      <div className="mx-auto flex max-w-lg flex-col items-start gap-5 rounded-[4px] border border-[#121211]/15 bg-[#EFE9DC] p-6 md:p-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-[#8E734E]/30 bg-[#F5F1E8] text-[#8E734E]">
          <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[28px] leading-[1.15] font-semibold text-[#121211]">
            Reservation details missing
          </h1>
          <p className="text-sm leading-relaxed text-[#2A2E2B]">
            We could not find the selected property or room from this link. Choose a verified
            mountain stay first to lock your 25% direct rate.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/#stays"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-[#121211] px-5 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:bg-[#2A2E2B]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Browse verified stays</span>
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
