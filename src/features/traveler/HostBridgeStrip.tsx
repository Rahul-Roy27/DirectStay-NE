import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const SAAS_TIERS = [
  {
    name: 'Starter',
    price: '₹599',
    summary: '1–6 rooms • 0% commission • Micro-site & iCal sync',
  },
  {
    name: 'Growth',
    price: '₹1,199',
    summary: '7–30 rooms • 0% commission • Mobile PMS, GST & FRRO',
  },
];

export function HostBridgeStrip() {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-[rgba(197,164,109,0.24)] bg-[#121211] py-14 text-[#F5F1E8] md:py-16"
    >
      <div
        data-gsap-reveal
        className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-5 md:px-6 lg:grid-cols-12 lg:gap-10"
      >
        <div className="flex flex-col items-start gap-5 lg:col-span-6">
          <p className="font-display text-2xl font-semibold text-[#F5F1E8] md:text-[28px] md:leading-[1.2]">
            Run a hotel, guesthouse, or homestay in Northeast India? Stop losing 23.6% to third-party booking apps (OTAs).
          </p>

          <Link
            to="/hosts"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-6 text-sm font-semibold text-[#121211] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:w-auto"
          >
            <span>Explore Host Platform</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {SAAS_TIERS.map((tier) => (
            <div
              key={tier.name}
              className="flex flex-col justify-between gap-2 rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#1A1A18] p-5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C5A46D]">
                  {tier.name}
                </span>
                <span className="font-sans text-xl font-semibold text-[#F5F1E8] tabular-nums">
                  {tier.price}
                  <span className="text-xs font-normal text-[#8C857B]">/mo</span>
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#D4CEC3] tabular-nums">{tier.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
