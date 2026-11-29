import { Clock, Compass, MapPin, Shield, Utensils } from 'lucide-react';
import type { Stay } from '../../types/stay';

interface LocalPicksCardProps {
  stay?: Stay;
}

const PICK_ICONS: Record<string, typeof Utensils> = {
  Food: Utensils,
  Cab: MapPin,
  Permit: Shield,
  Viewpoint: Compass,
};

export function LocalPicksCard({ stay }: LocalPicksCardProps) {
  return (
    <article className="flex flex-col justify-between gap-5 rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5 text-[#121211] md:p-6">
      <div className="flex flex-col gap-4">
        <div>
          <span className="text-xs font-medium text-[#8E734E]">
            {stay ? `Curated by ${stay.hostName}` : 'Host-vetted local guide'}
          </span>
          <h2 className="mt-1 font-display text-[24px] leading-tight font-semibold text-[#121211]">
            Local Picks &amp; Hill Tips
          </h2>
        </div>

        {stay && stay.localPicks.length > 0 ? (
          <div className="flex flex-col gap-3">
            {stay.localPicks.map((pick) => {
              const Icon = PICK_ICONS[pick.category] ?? MapPin;
              return (
                <div
                  key={pick.title}
                  className="flex items-start gap-3 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4"
                >
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-[#121211]">{pick.title}</span>
                      <span className="rounded-[2px] border border-[#121211]/12 bg-[#F5F1E8] px-1.5 py-0.5 text-[11px] font-medium text-[#8E734E]">
                        {pick.category}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#2A2E2B]">{pick.detail}</p>
                    {pick.contactOrDistance ? (
                      <span className="text-xs font-medium text-[#8E734E] tabular-nums">
                        {pick.contactOrDistance}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-[#2A2E2B]">
            Ask your host desk on WhatsApp for vetted local cab contacts and nearby kitchens.
          </p>
        )}
      </div>

      {/* Practical Hill-Stay Notes */}
      <div className="flex flex-col gap-2 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4 text-xs text-[#2A2E2B]">
        <div className="flex items-center gap-2 font-medium text-[#121211]">
          <Clock className="h-4 w-4 text-[#8E734E]" strokeWidth={1.75} aria-hidden="true" />
          <span>
            {stay
              ? `Check-in ${stay.checkInTime} · Check-out ${stay.checkOutTime}`
              : 'Standard mountain check-in 1:00 PM'}
          </span>
        </div>
        <p className="leading-relaxed">
          {stay && stay.amenities.length > 0
            ? `Available on-site: ${stay.amenities.slice(0, 4).join(' · ')}. Message reception ahead for late mountain arrivals.`
            : 'Message reception ahead for room heaters, backup power, or late mountain arrivals.'}
        </p>
      </div>
    </article>
  );
}
