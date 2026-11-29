import { useMemo, useRef, useState } from 'react';
import { getAllStays } from '../store/bookingStore';
import { GuestPassPreviewSection } from '../features/traveler/GuestPassPreviewSection';
import { HostBridgeStrip } from '../features/traveler/HostBridgeStrip';
import { PriceAnatomySection } from '../features/traveler/PriceAnatomySection';
import { SafeBookingSteps } from '../features/traveler/SafeBookingSteps';
import {
  TravelerHero,
  type DestinationFilter,
  type StayTypeFilter,
} from '../features/traveler/TravelerHero';
import { TravelerFaqSection } from '../features/traveler/TravelerFaqSection';
import { VerifiedStaysSection } from '../features/traveler/VerifiedStaysSection';
import { gsap, scrollToSection, ScrollTrigger, useGSAP } from '../utils/scroll';

export function TravelerHomePage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [destination, setDestination] = useState<DestinationFilter>('All');
  const [stayType, setStayType] = useState<StayTypeFilter>('All');
  const [nights, setNights] = useState<number>(2);

  const allStays = useMemo(() => getAllStays(), []);

  const filteredStays = useMemo(
    () =>
      allStays.filter((stay) => {
        const matchesDestination =
          destination === 'All' || stay.destination === destination;
        const matchesType = stayType === 'All' || stay.type === stayType;
        return matchesDestination && matchesType;
      }),
    [allStays, destination, stayType]
  );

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
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  useGSAP(
    () => {
      ScrollTrigger.refresh();
    },
    { scope: pageRef, dependencies: [filteredStays.length, destination, stayType] }
  );

  const handleSearchSubmit = () => {
    scrollToSection('stays', 64);
  };

  const handleResetFilters = () => {
    setDestination('All');
    setStayType('All');
  };

  return (
    <div ref={pageRef}>
      <TravelerHero
        destination={destination}
        stayType={stayType}
        nights={nights}
        onDestinationChange={setDestination}
        onStayTypeChange={setStayType}
        onNightsChange={setNights}
        onSearchSubmit={handleSearchSubmit}
      />
      <PriceAnatomySection />
      <VerifiedStaysSection
        stays={filteredStays}
        activeDestination={destination}
        nights={nights}
        onSelectDestination={setDestination}
        onResetFilters={handleResetFilters}
      />
      <SafeBookingSteps />
      <GuestPassPreviewSection />
      <TravelerFaqSection />
      <HostBridgeStrip />
    </div>
  );
}
