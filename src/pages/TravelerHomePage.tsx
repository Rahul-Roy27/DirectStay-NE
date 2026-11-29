import { useMemo, useState } from 'react';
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

export function TravelerHomePage() {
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

  const handleSearchSubmit = () => {
    const staysElement = document.getElementById('stays');
    staysElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setDestination('All');
    setStayType('All');
  };

  return (
    <>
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
    </>
  );
}
