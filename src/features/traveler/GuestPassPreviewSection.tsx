import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, QrCode } from 'lucide-react';
import { STATE_PERMIT_GUIDES } from '../../data/permits';
import { SEED_STAYS } from '../../data/stays';
import type { StayState } from '../../types/stay';

const PERMIT_TABS: { state: StayState; label: string }[] = [
  { state: 'Nagaland', label: 'Nagaland ILP' },
  { state: 'Sikkim', label: 'Sikkim / Nathula' },
  { state: 'Arunachal Pradesh', label: 'Arunachal ILP' },
];

export function GuestPassPreviewSection() {
  const [selectedState, setSelectedState] = useState<StayState>('Nagaland');
  const activeGuide = STATE_PERMIT_GUIDES[selectedState];
  const samplePicks = SEED_STAYS[0]?.localPicks.slice(0, 2) ?? [];

  return (
    <section
      id="guest-pass"
      className="scroll-mt-20 border-b border-[rgba(197,164,109,0.2)] bg-[#121211] py-14 text-[#F5F1E8] md:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 md:px-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="flex flex-col gap-5 lg:col-span-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C5A46D] md:text-xs">
            04 / INCLUDED WITH EVERY BOOKING
          </span>
          <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#F5F1E8] md:text-[40px] md:leading-[1.12]">
            Your Trip Starts the Moment You Book.
          </h2>

          <ul className="flex flex-col gap-4 pt-2">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[999px] bg-[#2F6F5E] text-[#F5F1E8]">
                <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-base font-semibold text-[#F5F1E8]">
                  Instant QR Check-In &amp; 5%/18% GST Receipt
                </strong>
                <span className="text-sm text-[#D4CEC3]">
                  Skip lobby paperwork with pre-verified 25% UPI advance records and printable GST
                  tax invoices.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[999px] bg-[#2F6F5E] text-[#F5F1E8]">
                <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-base font-semibold text-[#F5F1E8]">
                  Real State Entry Permit Checklists
                </strong>
                <span className="text-sm text-[#D4CEC3]">
                  Interactive ILP, Nathula, and North Sikkim checklists tailored to your destination.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[999px] bg-[#2F6F5E] text-[#F5F1E8]">
                <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-base font-semibold text-[#F5F1E8]">
                  Host-Vetted Local Food &amp; Cab Contacts
                </strong>
                <span className="text-sm text-[#D4CEC3]">
                  Direct Sumo/Innova driver contacts and neighborhood dining spots curated by your
                  host.
                </span>
              </div>
            </li>
          </ul>

          <div className="pt-2">
            <Link
              to="/pass/DNE-KHM-1042"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[rgba(197,164,109,0.45)] px-4 text-sm font-semibold text-[#C5A46D] transition-colors duration-200 hover:bg-[#C5A46D] hover:text-[#121211]"
            >
              <span>Inspect Live Sample Guest Pass</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive Warm Ivory Guest Pass Preview */}
        <div className="flex flex-col gap-5 rounded-[4px] border border-[#C5A46D] bg-[#F5F1E8] p-5 text-[#121211] md:p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#D4CEC3] pb-3">
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2F6F5E]">
                Verified Digital Guest Pass
              </span>
              <span className="text-base font-semibold text-[#121211] tabular-nums">
                DNE-KHM-1042
              </span>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#121211] text-[#C5A46D]">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          {/* Interactive Permit Tabs */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2A2E2B]">
              Interactive Permit Checklist
            </span>
            <div
              role="tablist"
              aria-label="Northeast State Permits"
              className="grid grid-cols-3 gap-1.5 rounded-[2px] border border-[#D4CEC3] bg-[#D4CEC3]/40 p-1"
            >
              {PERMIT_TABS.map((tab) => {
                const isActive = selectedState === tab.state;
                return (
                  <button
                    key={tab.state}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedState(tab.state)}
                    className={`min-h-[44px] rounded-[2px] px-2 text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121211] ${
                      isActive
                        ? 'bg-[#121211] font-semibold text-[#F5F1E8]'
                        : 'font-medium text-[#121211] hover:bg-[#D4CEC3]/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[4px] border border-[#D4CEC3] bg-white p-3.5 text-sm text-[#121211]">
              <strong className="block font-semibold text-[#121211]">
                {activeGuide.permitName}
              </strong>
              <p className="mt-1 text-xs leading-relaxed text-[#2A2E2B]">
                {activeGuide.validitySummary}
              </p>
              <p className="mt-2 border-t border-[#D4CEC3] pt-2 text-xs text-[#2F6F5E]">
                First check: {activeGuide.items[0]?.label}
              </p>
            </div>
          </div>

          {/* Local Host Picks */}
          <div className="flex flex-col gap-2 border-t border-[#D4CEC3] pt-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2A2E2B]">
              Host-Vetted Local Picks (Kohima)
            </span>
            {samplePicks.map((pick, idx) => (
              <div
                key={pick.title}
                className={`flex items-center justify-between gap-3 py-1 text-xs ${
                  idx > 0 ? 'border-t border-[#D4CEC3]' : ''
                }`}
              >
                <span className="font-medium text-[#121211]">{pick.title}</span>
                <span className="shrink-0 font-semibold text-[#2F6F5E] tabular-nums">
                  {pick.contactOrDistance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
