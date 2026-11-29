import { formatINR } from '../../utils/format';

export function PriceAnatomySection() {
  const directTariff = 3600;
  const otaTariff = 4450;
  const markup = otaTariff - directTariff;

  return (
    <section
      id="why-direct"
      className="scroll-mt-20 border-b border-[#D4CEC3] bg-[#F5F1E8] py-14 text-[#121211] md:py-24"
    >
      <div className="mx-auto max-w-[1100px] px-5 md:px-6">
        <div className="mb-10 flex max-w-2xl flex-col gap-3 md:mb-14">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8E734E] md:text-xs">
            01 / TRANSPARENT PRICE ANATOMY
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#121211] md:text-[40px] md:leading-[1.12]">
            Same Room. Same Host. Zero Middleman Cut.
          </h2>
          <p className="max-w-[62ch] text-[15px] leading-relaxed text-[#2A2E2B] md:text-base">
            Under India’s 5% no-ITC GST rule on rooms under ₹7,500, OTAs create a 23.6% effective
            commission drain—forcing hill properties to mark up app tariffs. DirectStay charges a
            flat software fee so you book at the real room rate.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Left Card: Typical Travel App */}
          <article className="flex flex-col justify-between gap-6 rounded-[4px] border border-[#D4CEC3] bg-white p-6 md:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-[#D4CEC3] pb-4">
              <span className="text-base font-semibold text-[#121211]">Typical Travel App</span>
              <span className="text-xs text-[#2A2E2B]">MakeMyTrip / Goibibo / OTA</span>
            </div>

            <div className="flex flex-col gap-3 text-[15px] md:text-base">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#2A2E2B]">Host Base Room Tariff</span>
                <span className="font-medium text-[#121211] tabular-nums">
                  {formatINR(directTariff)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#2A2E2B]">OTA Commission &amp; GST Markup (~23.6%)</span>
                <span className="rounded-[2px] border border-[#C04A3E] bg-[#C04A3E]/10 px-2 py-0.5 text-xs font-semibold text-[#C04A3E] tabular-nums">
                  + {formatINR(markup)}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-[#D4CEC3] pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2A2E2B]">
                You Pay
              </span>
              <span className="font-display text-[28px] font-semibold text-[#C04A3E] tabular-nums">
                <span className="line-through">{formatINR(otaTariff)}</span>{' '}
                <span className="font-sans text-sm font-normal text-[#2A2E2B]">/ night</span>
              </span>
            </div>
          </article>

          {/* Right Card: DirectStay NE */}
          <article className="flex flex-col justify-between gap-6 rounded-[4px] border border-[#C5A46D] bg-[#121211] p-6 text-[#F5F1E8] md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(197,164,109,0.24)] pb-4">
              <span className="text-base font-semibold text-[#C5A46D]">DirectStay NE</span>
              <span className="rounded-[999px] bg-[#C5A46D] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#121211] whitespace-nowrap tabular-nums">
                YOU SAVE {formatINR(markup)} EVERY NIGHT
              </span>
            </div>

            <div className="flex flex-col gap-3 text-[15px] md:text-base">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#D4CEC3]">Real Direct Tariff</span>
                <span className="font-medium text-[#F5F1E8] tabular-nums">
                  {formatINR(directTariff)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[#D4CEC3]">Middleman Booking Fee</span>
                <span className="rounded-[2px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-semibold text-[#F5F1E8] tabular-nums">
                  {formatINR(0)}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between border-t border-[rgba(197,164,109,0.24)] pt-4">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#C5A46D]">
                You Pay
              </span>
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
