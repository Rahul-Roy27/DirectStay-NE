import { formatINR } from '../../utils/format';

export function PriceAnatomySection() {
  const directTariff = 3600;
  const otaTariff = 4450;
  const markup = otaTariff - directTariff;

  return (
    <section
      id="why-direct"
      className="scroll-mt-20 border-b border-[#D4CEC3] bg-[#F5F1E8] py-16 text-[#121211] md:py-24"
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-6">
        <div data-gsap-reveal className="mb-10 flex max-w-2xl flex-col gap-3 md:mb-14">
          <span className="text-xs font-medium tracking-[0.04em] text-[#8E734E]">
            01 · Transparent price anatomy
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#121211] md:text-[40px] md:leading-[1.12]">
            Same Room. Same Host. Zero Middleman Cut.
          </h2>
          <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#2A2E2B] md:text-base">
            Under India’s 5% no-ITC GST rule on rooms under ₹7,500, third-party booking apps create
            a 23.6% effective commission drain—forcing hill properties to mark up app rates.
            DirectStay charges a flat software fee so you book at the real room rate.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Left Card: Typical Travel App */}
          <article
            data-gsap-reveal
            className="flex flex-col justify-between gap-6 rounded-[4px] border border-[#D4CEC3] bg-white p-6 md:p-8"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#D4CEC3] pb-4">
              <span className="text-base font-medium text-[#121211]">Typical travel app</span>
              <span className="text-xs text-[#8C857B]">Third-Party Travel Apps</span>
            </div>

            <div className="flex flex-col gap-3 text-[15px] md:text-base">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#2A2E2B]">Host base room rate</span>
                <span className="font-medium text-[#121211] tabular-nums">
                  {formatINR(directTariff)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#2A2E2B]">Booking app fee &amp; GST markup (23.6%)</span>
                <span className="shrink-0 whitespace-nowrap rounded-[2px] border border-[#C04A3E]/40 bg-[#C04A3E]/10 px-2 py-0.5 text-xs font-medium text-[#C04A3E] tabular-nums">
                  + {formatINR(markup)}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-[#D4CEC3] pt-4">
              <span className="text-xs font-medium text-[#2A2E2B]">You pay</span>
              <span className="font-display text-[28px] font-semibold text-[#C04A3E] tabular-nums">
                <span className="line-through">{formatINR(otaTariff)}</span>{' '}
                <span className="font-sans text-sm font-normal text-[#8C857B]">/ night</span>
              </span>
            </div>
          </article>

          {/* Right Card: DirectStay NE */}
          <article
            data-gsap-reveal
            className="flex flex-col justify-between gap-6 rounded-[4px] border border-[#C5A46D] bg-[#121211] p-6 text-[#F5F1E8] md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(197,164,109,0.24)] pb-4">
              <span className="text-base font-medium text-[#C5A46D]">DirectStay NE</span>
              <span className="rounded-[999px] bg-[#C5A46D] px-3 py-1 text-xs font-semibold text-[#121211] whitespace-nowrap tabular-nums">
                Save {formatINR(markup)}/night
              </span>
            </div>

            <div className="flex flex-col gap-3 text-[15px] md:text-base">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#D4CEC3]">Real direct rate</span>
                <span className="font-medium text-[#F5F1E8] tabular-nums">
                  {formatINR(directTariff)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#D4CEC3]">Middleman booking fee</span>
                <span className="shrink-0 whitespace-nowrap rounded-[2px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-medium text-[#F5F1E8] tabular-nums">
                  {formatINR(0)}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-[rgba(197,164,109,0.24)] pt-4">
              <span className="text-xs font-medium text-[#C5A46D]">You pay</span>
              <span className="font-display text-[32px] font-semibold text-[#C5A46D] tabular-nums md:text-[36px]">
                {formatINR(directTariff)}{' '}
                <span className="font-sans text-sm font-normal text-[#D4CEC3]">/ night</span>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
