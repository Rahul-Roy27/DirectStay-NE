import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function HostBridgeStrip() {
  return (
    <section className="border-t border-[rgba(197,164,109,0.24)] bg-[#1A1A18] py-10 text-[#F5F1E8]">
      <div
        data-gsap-reveal
        className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-5 md:flex-row md:items-center md:px-6"
      >
        <p className="font-display text-2xl font-semibold text-[#F5F1E8] md:text-[28px]">
          Run a hotel, guesthouse, or homestay in Northeast India? Stop losing 23.6% to OTAs.
        </p>

        <Link
          to="/hosts"
          className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-6 text-sm font-semibold text-[#121211] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] md:w-auto"
        >
          <span>Switch to Host Platform</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
