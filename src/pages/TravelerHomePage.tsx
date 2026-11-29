import { useMemo, useRef, useState } from 'react';
import { getAllStays } from '../store/bookingStore';
import { EnquiryContactSection } from '../components/shared/EnquiryContactSection';
import { AboutSection } from '../features/traveler/AboutSection';
import { GuestPassPreviewSection } from '../features/traveler/GuestPassPreviewSection';
import { HostBridgeStrip } from '../features/traveler/HostBridgeStrip';
import { PriceAnatomySection } from '../features/traveler/PriceAnatomySection';
import { SafeBookingSteps } from '../features/traveler/SafeBookingSteps';
import {
  TravelerHero,
  type DestinationSelection,
  type StayCategoryFilter,
} from '../features/traveler/TravelerHero';
import { TravelerFaqSection } from '../features/traveler/TravelerFaqSection';
import {
  VerifiedStaysSection,
  type CityFilter,
} from '../features/traveler/VerifiedStaysSection';
import type { Stay } from '../types/stay';
import { getLocalDateString } from '../utils/format';
import { gsap, scrollToSection, ScrollTrigger, useGSAP } from '../utils/scroll';

function matchesStayType(stay: Stay, filter: StayCategoryFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Boutique Hotel') return stay.type === 'Boutique Hotel';
  if (filter === 'Homestay') return stay.type === 'Heritage Homestay';
  return stay.type === 'Eco Lodge' || stay.type === 'Mountain Retreat';
}

function matchesDestination(stay: Stay, selection: DestinationSelection): boolean {
  if (selection === 'All') return true;
  if (selection.startsWith('state:')) {
    return stay.state === selection.slice('state:'.length);
  }
  if (selection.startsWith('city:')) {
    return stay.destination === selection.slice('city:'.length);
  }
  return true;
}

export function TravelerHomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const today = useMemo(() => getLocalDateString(0), []);
  const tomorrow = useMemo(() => getLocalDateString(1), []);

  const [destination, setDestination] = useState<DestinationSelection>('All');
  const [checkIn, setCheckIn] = useState<string>(tomorrow);
  const [nights, setNights] = useState<number>(2);
  const [guests, setGuests] = useState<number>(2);
  const [stayType, setStayType] = useState<StayCategoryFilter>('All');

  const allStays = useMemo(() => getAllStays(), []);

  const filteredStays = useMemo(
    () =>
      allStays.filter(
        (stay) => matchesDestination(stay, destination) && matchesStayType(stay, stayType)
      ),
    [allStays, destination, stayType]
  );

  const avgSavedPerNight = useMemo(() => {
    if (filteredStays.length === 0) return 0;
    const totalPerNight = filteredStays.reduce((sum, stay) => {
      const room = stay.rooms[0];
      return sum + Math.max(0, (room?.otaRate ?? 0) - (room?.directRate ?? 0));
    }, 0);
    return Math.round(totalPerNight / filteredStays.length);
  }, [filteredStays]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const targets = gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]');
        gsap.set(targets, { autoAlpha: 0, y: 18 });

        ScrollTrigger.batch(targets, {
          start: 'top 86%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: 'power2.out',
              overwrite: true,
              clearProps: 'transform,opacity,visibility',
            });
          },
        });

        document.fonts?.ready.then(() => {
          ScrollTrigger.refresh();
        });
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  useGSAP(
    () => {
      ScrollTrigger.refresh();
    },
    {
      scope: pageRef,
      dependencies: [filteredStays.length, destination, stayType],
    }
  );

  const handleSelectCity = (city: CityFilter) => {
    setDestination(city === 'All' ? 'All' : `city:${city}`);
  };

  const handleSearchSubmit = () => {
    scrollToSection('stays', 64);
  };

  const handleResetFilters = () => {
    setDestination('All');
    setStayType('All');
  };

  const handleExploreActiveCircuits = () => {
    handleResetFilters();
    scrollToSection('stays', 64);
  };

  return (
    <div ref={pageRef}>
      <TravelerHero
        destination={destination}
        checkIn={checkIn}
        minCheckIn={today}
        nights={nights}
        guests={guests}
        stayType={stayType}
        matchCount={filteredStays.length}
        totalCount={allStays.length}
        avgSavedPerNight={avgSavedPerNight}
        onDestinationChange={setDestination}
        onCheckInChange={setCheckIn}
        onNightsChange={setNights}
        onGuestsChange={setGuests}
        onStayTypeChange={setStayType}
        onSearchSubmit={handleSearchSubmit}
        onExploreActiveCircuits={handleExploreActiveCircuits}
      />
      <PriceAnatomySection />
      <VerifiedStaysSection
        stays={filteredStays}
        destination={destination}
        checkIn={checkIn}
        nights={nights}
        guests={guests}
        onSelectCity={handleSelectCity}
        onResetFilters={handleResetFilters}
      />
      <SafeBookingSteps />
      <GuestPassPreviewSection />
      <TravelerFaqSection />
      <AboutSection />
      <EnquiryContactSection />
      <HostBridgeStrip />
    </div>
  );
}
