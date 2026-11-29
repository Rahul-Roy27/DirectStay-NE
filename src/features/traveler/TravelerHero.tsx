import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Pause, Play } from 'lucide-react';
import { ResilientImage } from '../../components/ui/ResilientImage';
import type { CircuitDestination, StayType } from '../../types/stay';
import { gsap, useGSAP } from '../../utils/scroll';

export type DestinationFilter = 'All' | CircuitDestination;
export type StayTypeFilter = 'All' | StayType;

interface TravelerHeroProps {
  destination: DestinationFilter;
  stayType: StayTypeFilter;
  nights: number;
  onDestinationChange: (value: DestinationFilter) => void;
  onStayTypeChange: (value: StayTypeFilter) => void;
  onNightsChange: (value: number) => void;
  onSearchSubmit: () => void;
}

const DESTINATIONS: DestinationFilter[] = [
  'All',
  'Kohima',
  'Khonoma',
  'Gangtok',
  'Pelling',
  'Shillong',
  'Lachung',
];

const STAY_TYPES: StayTypeFilter[] = [
  'All',
  'Boutique Hotel',
  'Heritage Homestay',
  'Eco Lodge',
  'Mountain Retreat',
];

export function TravelerHero({
  destination,
  stayType,
  nights,
  onDestinationChange,
  onStayTypeChange,
  onNightsChange,
  onSearchSubmit,
}: TravelerHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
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

  const handleToggleMotion = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setMotionPaused(false);
    } else {
      video.pause();
      setMotionPaused(true);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden border-b border-[rgba(197,164,109,0.2)] bg-[#121211] px-5 pt-12 pb-16 text-[#F5F1E8] md:min-h-[calc(100svh-4rem)] md:px-6 md:pt-16 md:pb-20"
    >
      {/* Static Mountain Fallback Image */}
      <ResilientImage
        src="/images/stays/crescent-kohima.jpg"
        alt="Mist-covered green mountains in Northeast India overlooking a timber hillside stay"
        className="hero-mountain-media pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Desktop Ambient Video (pauses automatically under prefers-reduced-motion) */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="hero-mountain-media pointer-events-none absolute inset-0 z-0 hidden h-full w-full object-cover md:block"
      >
        <source src="/videos/ne-green-hills.mp4" type="video/mp4" />
      </video>

      {/* Pine-Obsidian Scrim */}
      <div
        aria-hidden="true"
        className="hero-mountain-scrim pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1040px] flex-col items-center gap-6 text-center md:gap-7">
        <p
          data-hero-item
          className="text-xs font-medium tracking-[0.04em] text-[#C5A46D]"
        >
          Direct booking across Kohima · Khonoma · Gangtok · Pelling · Shillong · Lachung
        </p>

        <h1
          data-hero-item
          className="max-w-3xl font-display text-[36px] leading-[1.1] font-semibold tracking-tight text-[#F5F1E8] md:text-[56px] md:leading-[1.06]"
        >
          Book Northeast Stays Direct. Skip the 20% OTA Markup.
        </h1>

        <p
          data-hero-item
          className="max-w-2xl text-[15px] leading-relaxed text-[#D4CEC3] md:text-lg"
        >
          Verified independent hotels, guesthouses, and homestays—booked directly with the host at
          their real room tariff.
        </p>

        {/* Warm Ivory Search Bar */}
        <form
          data-hero-item
          onSubmit={handleSubmit}
          className="grid w-full grid-cols-1 items-end gap-3 rounded-[4px] border border-[rgba(197,164,109,0.4)] bg-[#F5F1E8] p-4 text-left text-[#121211] sm:grid-cols-2 md:gap-4 md:p-5 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <label
              htmlFor="hero-destination"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Destination
            </label>
            <select
              id="hero-destination"
              value={destination}
              onChange={(e) => onDestinationChange(e.target.value as DestinationFilter)}
              className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-[#F5F1E8] px-3 text-base text-[#121211] transition-colors duration-200 focus:border-[#121211] focus:outline-2 focus:outline-offset-2 focus:outline-[#121211]"
            >
              {DESTINATIONS.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Northeast' : item}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label
              htmlFor="hero-stay-type"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Stay type
            </label>
            <select
              id="hero-stay-type"
              value={stayType}
              onChange={(e) => onStayTypeChange(e.target.value as StayTypeFilter)}
              className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-[#F5F1E8] px-3 text-base text-[#121211] transition-colors duration-200 focus:border-[#121211] focus:outline-2 focus:outline-offset-2 focus:outline-[#121211]"
            >
              {STAY_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All stays' : item}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="hero-nights"
              className="mb-1.5 block text-xs font-medium text-[#2A2E2B]"
            >
              Nights
            </label>
            <select
              id="hero-nights"
              value={nights}
              onChange={(e) => onNightsChange(Number(e.target.value) || 2)}
              className="h-12 min-h-[44px] w-full rounded-[2px] border border-[#121211]/25 bg-[#F5F1E8] px-3 text-base text-[#121211] tabular-nums transition-colors duration-200 focus:border-[#121211] focus:outline-2 focus:outline-offset-2 focus:outline-[#121211]"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'Night' : 'Nights'}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <button
              type="submit"
              className="inline-flex h-12 min-h-[44px] w-full items-center justify-center rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] whitespace-nowrap transition-[background-color,transform] duration-200 ease-out hover:bg-[#D4B682] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#121211]"
            >
              Show Direct Rates
            </button>
          </div>
        </form>
      </div>

      {/* Quiet Desktop Motion Toggle */}
      <button
        type="button"
        onClick={handleToggleMotion}
        aria-label={motionPaused ? 'Play background video' : 'Pause background video'}
        className="absolute bottom-4 left-6 z-20 hidden min-h-[36px] items-center gap-1.5 rounded-[2px] border border-[rgba(197,164,109,0.2)] bg-[#121211]/65 px-2.5 text-xs text-[#D4CEC3]/85 transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#F5F1E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] md:inline-flex"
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
