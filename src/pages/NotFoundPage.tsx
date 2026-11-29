import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { DneMonogram } from '../components/ui/BrandLogos';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="bg-[#121211] py-20 text-[#F5F1E8] md:py-28">
      <div className="mx-auto max-w-[760px] px-5 md:px-6">
        <div className="flex flex-col items-start gap-6 rounded-[4px] border border-[rgba(197,164,109,0.28)] bg-[#1A1A18] p-7 md:p-10">
          <div className="flex w-full items-center justify-between gap-4 border-b border-[rgba(197,164,109,0.18)] pb-5">
            <div className="flex items-center gap-3">
              <DneMonogram size={28} />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C5A46D] tabular-nums">
                404 • Page Not Found
              </span>
            </div>
            <Compass className="h-5 w-5 text-[#8C857B]" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-display text-[32px] leading-[1.12] font-semibold text-[#F5F1E8] md:text-[42px]">
              This Trail Isn’t on Our Circuit.
            </h1>
            <p className="text-[15px] leading-[1.6] text-[#D4CEC3] md:text-base">
              We couldn’t find{' '}
              <code className="rounded-[2px] border border-[rgba(197,164,109,0.2)] bg-[#121211] px-1.5 py-0.5 text-xs text-[#C5A46D]">
                {pathname}
              </code>
              . Head back to our verified stays across Northeast India or open the host platform.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-6 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Explore Verified Stays</span>
            </Link>

            <Link
              to="/hosts"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-[rgba(197,164,109,0.35)] px-6 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              Switch to Host Platform
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
