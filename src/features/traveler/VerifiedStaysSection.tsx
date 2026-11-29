import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ResilientImage } from '../../components/ui/ResilientImage';
import type { CircuitDestination, Stay } from '../../types/stay';
import { formatINR } from '../../utils/format';
import {
  formatDestinationName,
  type DestinationSelection,
} from './TravelerHero';

export type CityFilter = 'All' | CircuitDestination;

interface VerifiedStaysSectionProps {
  stays: Stay[];
  destination: DestinationSelection;
  checkIn: string;
  nights: number;
  guests: number;
  onSelectCity: (city: CityFilter) => void;
  onResetFilters: () => void;
}

const CITY_PILLS: CityFilter[] = [
  'All',
  'Kohima',
  'Khonoma',
  'Gangtok',
  'Pelling',
  'Shillong',
  'Lachung',
];

export function VerifiedStaysSection({
  stays,
  destination,
  checkIn,
  nights,
  guests,
  onSelectCity,
  onResetFilters,
}: VerifiedStaysSectionProps) {
  const regionName = formatDestinationName(destination);
  const queryParams = new URLSearchParams({
    checkIn,
    nights: String(nights),
    guests: String(guests),
  }).toString();

  return (
    <section
      id="stays"
      className="scroll-mt-20 border-b border-[rgba(197,164,109,0.2)] bg-[#121211] py-16 text-[#F5F1E8] md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div
          data-gsap-reveal
          className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium tracking-[0.04em] text-[#C5A46D]">
              02 · Curated verified stays
            </span>
            <h2 className="font-display text-[30px] leading-[1.15] font-semibold text-[#F5F1E8] md:text-[40px] md:leading-[1.12]">
              Book Directly With Verified Hosts.
            </h2>
          </div>

          <span className="text-sm text-[#D4CEC3] tabular-nums">
            Showing {stays.length} verified {stays.length === 1 ? 'stay' : 'stays'}
            {destination !== 'All' ? ` in ${regionName}` : ''} · {nights}{' '}
            {nights === 1 ? 'night' : 'nights'}
          </span>
        </div>

        {/* Horizontal Scrollable City Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter Stays by Destination"
          className="no-scrollbar mb-6 flex snap-x snap-mandatory gap-2 overflow-x-auto border-b border-[rgba(197,164,109,0.2)] pb-6"
        >
          {CITY_PILLS.map((city) => {
            const isActive =
              city === 'All'
                ? destination === 'All'
                : destination === `city:${city}`;
            return (
              <button
                key={city}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCity(city)}
                className={`min-h-[44px] shrink-0 snap-start rounded-[999px] px-4 text-sm whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                  isActive
                    ? 'bg-[#C5A46D] font-semibold text-[#121211]'
                    : 'border border-[rgba(197,164,109,0.3)] font-medium text-[#D4CEC3] hover:border-[#C5A46D] hover:text-[#F5F1E8]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {stays.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#1A1A18] p-8">
            <p className="font-display text-2xl font-semibold text-[#F5F1E8]">
              {destination !== 'All'
                ? `Verified stays in ${regionName} are onboarding soon.`
                : 'No stays match that combination yet.'}
            </p>
            <p className="text-sm text-[#D4CEC3]">
              Explore our active verified properties across Nagaland, Sikkim, and Meghalaya, or
              reset filters to view all circuits.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-[44px] items-center rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99]"
              >
                Explore Active Circuits
              </button>
              <Link
                to="/onboard"
                className="inline-flex min-h-[44px] items-center rounded-[2px] border border-[rgba(197,164,109,0.35)] px-4 text-sm font-medium text-[#C5A46D] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#F5F1E8]"
              >
                List your stay in {regionName} (0% fee)
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stays.map((stay) => {
              const primaryRoom = stay.rooms[0];
              const directRate = primaryRoom?.directRate ?? 3600;
              const otaRate = primaryRoom?.otaRate ?? 4450;
              const savedPerNight = Math.max(0, otaRate - directRate);
              const totalDirect = directRate * nights;
              const totalSaved = savedPerNight * nights;

              return (
                <article
                  key={stay.id}
                  data-gsap-reveal
                  data-gsap-card
                  className="flex flex-col justify-between overflow-hidden rounded-[4px] border border-[rgba(197,164,109,0.24)] bg-[#1A1A18] transition-colors duration-200 ease-out hover:border-[#C5A46D]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#2A2E2B]">
                      <ResilientImage
                        src={stay.heroImage}
                        alt={`${stay.name} in ${stay.destination}, ${stay.state}`}
                        fallbackLabel={stay.destination}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-[999px] bg-[#2F6F5E] px-2.5 py-1 text-xs font-medium text-[#F5F1E8] tabular-nums">
                        Save {formatINR(savedPerNight)}/nt
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-[#C5A46D]">
                            {stay.type}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-[999px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-medium text-[#F5F1E8]">
                            <Check className="h-3 w-3 stroke-[1.75]" aria-hidden="true" />
                            <span>Verified host</span>
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F5F1E8]">
                          {stay.name}
                        </h3>
                        <p className="text-sm text-[#D4CEC3]">
                          {stay.destination}, {stay.state} ·{' '}
                          <span className="tabular-nums">{stay.elevationMeters}m</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {stay.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-[2px] border border-[rgba(197,164,109,0.2)] bg-[#121211] px-2.5 py-0.5 text-xs text-[#D4CEC3]"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[rgba(197,164,109,0.18)] px-5 pt-3 pb-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <span className="block text-xs text-[#8C857B] line-through tabular-nums">
                          App rate {formatINR(otaRate)}
                        </span>
                        <span className="font-display text-[26px] font-semibold text-[#F5F1E8] tabular-nums">
                          {formatINR(directRate)}{' '}
                          <span className="font-sans text-xs font-normal text-[#D4CEC3]">
                            / night
                          </span>
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="block text-xs font-semibold text-[#C5A46D] tabular-nums">
                          {nights} nt total: {formatINR(totalDirect)}
                        </span>
                        <span className="text-xs font-medium text-[#2F6F5E] tabular-nums">
                          Save {formatINR(totalSaved)}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/stay/${stay.slug}?${queryParams}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] border border-[rgba(197,164,109,0.45)] px-4 text-sm font-semibold text-[#C5A46D] transition-[background-color,color,transform] duration-200 ease-out hover:bg-[#C5A46D] hover:text-[#121211] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                    >
                      <span>View Rooms &amp; Book Direct</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
