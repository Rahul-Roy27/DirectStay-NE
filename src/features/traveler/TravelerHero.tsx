import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { ResilientImage } from '../../components/ui/ResilientImage';
import { SelectField, type SelectOption } from '../../components/ui/SelectField';
import type { CircuitDestination, NortheastState } from '../../types/stay';
import { formatINR } from '../../utils/format';
import { gsap, useGSAP } from '../../utils/scroll';
import { HeroVideoLoop } from './HeroVideoLoop';

export type DestinationSelection =
  | 'All'
  | `state:${NortheastState}`
  | `city:${CircuitDestination}`;

export type StayCategoryFilter = 'All' | 'Boutique Hotel' | 'Homestay' | 'Guesthouse';

interface TravelerHeroProps {
  destination: DestinationSelection;
  checkIn: string;
  minCheckIn: string;
  nights: number;
  guests: number;
  stayType: StayCategoryFilter;
  matchCount: number;
  totalCount: number;
  avgSavedPerNight: number;
  onDestinationChange: (value: DestinationSelection) => void;
  onCheckInChange: (value: string) => void;
  onNightsChange: (value: number) => void;
  onGuestsChange: (value: number) => void;
  onStayTypeChange: (value: StayCategoryFilter) => void;
  onSearchSubmit: () => void;
  onExploreActiveCircuits: () => void;
}

const NORTHEAST_STATES: NortheastState[] = [
  'Arunachal Pradesh',
  'Assam',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Sikkim',
  'Tripura',
];

const STAY_TYPE_OPTIONS: SelectOption<StayCategoryFilter>[] = [
  { value: 'All', label: 'All stays' },
  { value: 'Boutique Hotel', label: 'Boutique Hotel' },
  { value: 'Homestay', label: 'Homestay' },
  { value: 'Guesthouse', label: 'Guesthouse' },
];

const GUEST_OPTIONS: SelectOption<number>[] = [
  { value: 1, label: '1 Guest' },
  { value: 2, label: '2 Guests' },
  { value: 3, label: '3 Guests' },
  { value: 4, label: '4+ Guests' },
];

export function formatDestinationName(selection: DestinationSelection): string {
  if (selection === 'All') return 'Northeast India';
  return selection.replace(/^(state|city):/, '');
}

export function TravelerHero({
  destination,
  checkIn,
  minCheckIn,
  nights,
  guests,
  stayType,
  matchCount,
  totalCount,
  avgSavedPerNight,
  onDestinationChange,
  onCheckInChange,
  onNightsChange,
  onGuestsChange,
  onStayTypeChange,
  onSearchSubmit,
  onExploreActiveCircuits,
}: TravelerHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMotionPaused(true);
    }
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-item]', {
          y: 18,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });
      });
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const destinationOptions = useMemo<SelectOption<DestinationSelection>[]>(
    () => [
      { value: 'All', label: `All Northeast (${totalCount} verified stays)` },
      { value: 'state:Nagaland', label: 'All Nagaland', group: 'Nagaland' },
      { value: 'city:Kohima', label: 'Kohima', group: 'Nagaland' },
      { value: 'city:Khonoma', label: 'Khonoma', group: 'Nagaland' },
      { value: 'state:Sikkim', label: 'All Sikkim', group: 'Sikkim' },
      { value: 'city:Gangtok', label: 'Gangtok', group: 'Sikkim' },
      { value: 'city:Pelling', label: 'Pelling', group: 'Sikkim' },
      { value: 'city:Lachung', label: 'Lachung', group: 'Sikkim' },
      { value: 'city:Shillong', label: 'Shillong', group: 'Meghalaya' },
      { value: 'state:Manipur', label: 'Manipur', group: 'Coming Soon' },
      { value: 'state:Arunachal Pradesh', label: 'Arunachal Pradesh', group: 'Coming Soon' },
      { value: 'state:Assam', label: 'Assam', group: 'Coming Soon' },
      { value: 'state:Mizoram', label: 'Mizoram', group: 'Coming Soon' },
      { value: 'state:Tripura', label: 'Tripura', group: 'Coming Soon' },
    ],
    [totalCount]
  );

  const nightOptions = useMemo<SelectOption<number>[]>(
    () =>
      [1, 2, 3, 4, 5, 6, 7].map((count) => ({
        value: count,
        label: `${count} ${count === 1 ? 'Night' : 'Nights'}`,
      })),
    []
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (matchCount > 0) {
      onSearchSubmit();
    } else {
      onExploreActiveCircuits();
    }
  };

  const estimatedSaved = Math.max(0, Math.round(avgSavedPerNight * nights));
  const selectedRegionLabel = formatDestinationName(destination);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center border-b border-[rgba(197,164,109,0.2)] bg-[#121211] px-4 pt-6 pb-16 text-[#F5F1E8] md:min-h-[calc(100svh-4rem)] md:px-6 md:pt-16 md:pb-20"
    >
      {/* Background Media Wrapper (isolated overflow-hidden so dropdown menus never clip) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <ResilientImage
          src="/images/stays/crescent-kohima.jpg"
          alt="Mist-covered green mountains in Northeast India overlooking a timber hillside stay"
          className="hero-mountain-media h-full w-full object-cover"
        />
        <HeroVideoLoop paused={motionPaused} />
        <div className="hero-mountain-scrim absolute inset-0 z-[1]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-y-5 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
        {/* Block 1: Editorial Headline */}
        <div className="flex flex-col items-start gap-3.5 text-left lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end">
          <div data-hero-item className="flex flex-col gap-1">
            <span className="text-[11px] font-medium text-[#D4CEC3] sm:text-xs">
              Direct booking across
            </span>
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[11px] font-medium text-[#C5A46D] sm:gap-x-2 sm:text-xs">
              {NORTHEAST_STATES.map((state, idx) => (
                <span key={state} className="inline-flex items-center gap-1.5 whitespace-nowrap sm:gap-2">
                  {idx > 0 ? (
                    <span aria-hidden="true" className="text-[#8C857B]">
                      ·
                    </span>
                  ) : null}
                  <span>{state}</span>
                </span>
              ))}
            </p>
          </div>

          <h1
            data-hero-item
            className="max-w-2xl font-display text-[34px] leading-[1.08] font-semibold tracking-tight text-[#F5F1E8] sm:text-[40px] md:text-[54px] md:leading-[1.05]"
          >
            Book Northeast Stays Direct. Skip the 20% OTA Markup.
          </h1>

          <p
            data-hero-item
            className="max-w-xl text-[15px] leading-relaxed text-[#D4CEC3] md:text-lg"
          >
            Verified independent hotels, guesthouses, and homestays—booked directly with the host
            at their real room tariff.
          </p>
        </div>

        {/* Block 2: Warm Ivory Search Card (2nd on mobile, right column on desktop) */}
        <form
          data-hero-item
          onSubmit={handleSubmit}
          className="relative z-20 flex w-full flex-col gap-4 rounded-[4px] border border-[rgba(197,164,109,0.45)] bg-[#F5F1E8] p-4 text-left text-[#121211] sm:p-5 md:p-7 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#121211] md:text-[28px] md:leading-tight">
                Find Direct Rates
              </h2>
              <p className="mt-0.5 text-xs text-[#2A2E2B]">
                Instant host calendar availability
              </p>
            </div>
            <span className="shrink-0 rounded-[999px] bg-[#2F6F5E] px-2.5 py-1 text-[11px] font-medium text-[#F5F1E8] whitespace-nowrap tabular-nums sm:px-3 sm:text-xs">
              Save ₹500–₹1,200/nt
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <SelectField
              id="hero-destination"
              label="Destination"
              value={destination}
              options={destinationOptions}
              onChange={onDestinationChange}
            />

            {/* 2x2 Secondary Controls Grid (stays 2-col on mobile so hero fits cleanly) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="hero-checkin"
                  className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
                >
                  Check-in
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  min={minCheckIn}
                  value={checkIn}
                  onChange={(e) => onCheckInChange(e.target.value || minCheckIn)}
                  className="h-12 min-h-[44px] w-full min-w-0 rounded-[2px] border border-[#121211]/25 bg-white px-2 text-base text-[#121211] tabular-nums [color-scheme:light] transition-colors duration-200 hover:border-[#121211]/55 focus:border-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] sm:px-3"
                />
              </div>

              <SelectField
                id="hero-nights"
                label="Nights"
                value={nights}
                options={nightOptions}
                onChange={onNightsChange}
                tabular
              />

              <SelectField
                id="hero-guests"
                label="Guests"
                value={guests}
                options={GUEST_OPTIONS}
                onChange={onGuestsChange}
                tabular
              />

              <SelectField
                id="hero-stay-type"
                label="Stay type"
                value={stayType}
                options={STAY_TYPE_OPTIONS}
                onChange={onStayTypeChange}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 rounded-[2px] border border-[#D4CEC3] bg-[#D4CEC3]/35 px-3 py-2.5 text-xs">
            <span className="font-medium text-[#121211] tabular-nums">
              {matchCount} verified {matchCount === 1 ? 'stay' : 'stays'}
            </span>
            <span className="font-semibold text-[#2F6F5E] tabular-nums">
              {matchCount > 0
                ? `Avg. ${formatINR(estimatedSaved)} saved (${nights} ${nights === 1 ? 'nt' : 'nts'})`
                : 'Onboarding hosts soon'}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {matchCount > 0 ? (
              <button
                type="submit"
                className="inline-flex h-12 min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121211]"
              >
                <span className="tabular-nums">
                  Show {matchCount} Direct {matchCount === 1 ? 'Rate' : 'Rates'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onExploreActiveCircuits}
                  className="inline-flex h-12 min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121211]"
                >
                  <span className="tabular-nums">
                    Explore Active Circuits ({totalCount} Stays)
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  to="/onboard"
                  className="inline-flex min-h-[36px] items-center justify-center gap-1 text-center text-xs font-medium text-[#8E734E] transition-colors duration-200 hover:text-[#121211]"
                >
                  <span>Own a stay in {selectedRegionLabel}? List at 0% fee</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </>
            )}
          </div>
        </form>

        {/* Block 3: 3-Column Trust Strip (3rd on mobile below card, below headline on desktop) */}
        <div
          data-hero-item
          className="grid w-full max-w-xl grid-cols-3 gap-3 border-t border-[rgba(197,164,109,0.24)] pt-4 text-left lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start lg:gap-4 lg:pt-5"
        >
          <div>
            <span className="block text-[11px] font-semibold text-[#C5A46D] tabular-nums sm:text-xs">
              0% Fee
            </span>
            <span className="mt-0.5 block text-[11px] text-[#D4CEC3] sm:text-xs">
              Real host tariff
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-[#C5A46D] tabular-nums sm:text-xs">
              25% UPI
            </span>
            <span className="mt-0.5 block text-[11px] text-[#D4CEC3] sm:text-xs">
              Verified advance
            </span>
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-[#C5A46D] tabular-nums sm:text-xs">
              75% Desk
            </span>
            <span className="mt-0.5 block text-[11px] text-[#D4CEC3] sm:text-xs">
              Pay at check-in
            </span>
          </div>
        </div>
      </div>

      {/* Quiet Motion Toggle */}
      <button
        type="button"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-label={motionPaused ? 'Play background video' : 'Pause background video'}
        className="absolute bottom-3 left-4 z-20 inline-flex min-h-[36px] items-center gap-1.5 rounded-[2px] border border-[rgba(197,164,109,0.2)] bg-[#121211]/65 px-2.5 text-xs text-[#D4CEC3]/85 transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] md:bottom-4 md:left-6"
      >
        {motionPaused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
      </button>
    </section>
  );
}
