import { Check, MapPin, Shield, Utensils } from 'lucide-react';
import { STATE_PERMIT_GUIDES } from '../../data/permits';
import type { RoomCategory, Stay } from '../../types/stay';
import { formatINR } from '../../utils/format';

interface StayRoomSelectorProps {
  stay: Stay;
  selectedRoomId: string;
  onSelectRoom: (roomId: string) => void;
}

const LOCAL_PICK_ICONS: Record<string, typeof Utensils> = {
  Food: Utensils,
  Cab: MapPin,
  Permit: Shield,
  Viewpoint: MapPin,
};

export function StayRoomSelector({ stay, selectedRoomId, onSelectRoom }: StayRoomSelectorProps) {
  const permit = STATE_PERMIT_GUIDES[stay.state];

  return (
    <div className="flex flex-col gap-10 lg:col-span-8">
      {/* Hill-Travel Essentials Strip */}
      <div className="grid grid-cols-2 gap-4 rounded-[4px] border border-[#121211]/12 bg-[#EFE9DC] p-4 sm:grid-cols-4 sm:p-5">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[#8C857B]">Check-in / out</span>
          <span className="text-sm font-medium text-[#121211] tabular-nums">
            {stay.checkInTime} / {stay.checkOutTime}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[#8C857B]">Hill essentials</span>
          <span className="text-sm font-medium text-[#121211]">
            {stay.amenities.slice(0, 2).join(' · ')}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[#8C857B]">
            {stay.gstin ? 'GSTIN' : 'Verified since'}
          </span>
          <span className="text-sm font-medium text-[#121211] tabular-nums">
            {stay.gstin ?? stay.verifiedSince}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[#8C857B]">Roadblock policy</span>
          <span className="text-sm font-medium text-[#2F6F5E]">Free date reschedule</span>
        </div>
      </div>

      {/* Room Selector */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-[28px] leading-[1.15] font-semibold text-[#121211]">
            Choose your room
          </h2>
          <span className="text-xs font-medium text-[#8E734E]">Direct rate · Zero booking app markup</span>
        </div>

        <div className="flex flex-col gap-4">
          {stay.rooms.map((room: RoomCategory) => {
            const isSelected = room.id === selectedRoomId;
            const savePerNight = room.otaRate - room.directRate;

            return (
              <article
                key={room.id}
                className={`flex flex-col justify-between gap-5 rounded-[4px] border p-5 transition-colors duration-200 sm:flex-row sm:items-center ${
                  isSelected
                    ? 'border-[#8E734E] bg-[#EFE9DC]'
                    : 'border-[#121211]/12 bg-[#F5F1E8] hover:border-[#121211]/30'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-[22px] font-semibold text-[#121211]">
                      {room.name}
                    </h3>
                    <span className="rounded-[2px] bg-[#2F6F5E] px-2 py-0.5 text-xs font-medium text-[#F5F1E8] tabular-nums">
                      Save {formatINR(savePerNight)}/nt
                    </span>
                  </div>
                  <span className="text-xs text-[#2A2E2B] tabular-nums">
                    {room.bedConfig} · {room.roomCount} room{room.roomCount > 1 ? 's' : ''} · Up to{' '}
                    {room.maxGuests} guests
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {room.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[2px] border border-[#121211]/12 bg-[#F5F1E8] px-2 py-0.5 text-xs text-[#2A2E2B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="text-left sm:text-right">
                    <span className="inline-block rounded-[2px] bg-[#C04A3E]/10 px-1.5 py-0.5 text-xs text-[#C04A3E] line-through tabular-nums">
                      App rate {formatINR(room.otaRate)}
                    </span>
                    <span className="mt-0.5 block font-display text-[22px] font-semibold text-[#121211] tabular-nums">
                      {formatINR(room.directRate)}{' '}
                      <span className="font-sans text-xs font-normal text-[#8C857B]">/ night</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectRoom(room.id)}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[2px] px-5 text-sm font-medium transition-colors duration-200 ${
                      isSelected
                        ? 'border border-[#C5A46D] bg-[#121211] text-[#C5A46D]'
                        : 'bg-[#C5A46D] text-[#121211] hover:bg-[#D4B682]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <span>Select room</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Included With Every Direct Booking */}
      <div className="flex flex-col gap-4 border-t border-[#121211]/12 pt-8">
        <h3 className="font-display text-[22px] font-semibold text-[#121211]">
          Included with every direct booking
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5">
            <span className="mb-1.5 block text-sm font-medium text-[#121211]">
              Instant QR guest pass
            </span>
            <p className="text-xs leading-relaxed text-[#2A2E2B]">
              Fast reception check-in plus downloadable 5% / 18% GST tax invoice.
            </p>
          </div>
          <div className="rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5">
            <span className="mb-1.5 block text-sm font-medium text-[#121211]">
              State permit checklist
            </span>
            <p className="text-xs leading-relaxed text-[#2A2E2B]">
              Interactive ILP and border pass checklist tailored to your route.
            </p>
          </div>
          <div className="rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5">
            <span className="mb-1.5 block text-sm font-medium text-[#121211]">
              Direct host WhatsApp
            </span>
            <p className="text-xs leading-relaxed text-[#2A2E2B]">
              Coordinate late arrivals, heaters, or local cabs directly with reception.
            </p>
          </div>
        </div>
      </div>

      {/* State Permit Callout */}
      {permit ? (
        <div className="flex flex-col gap-3 rounded-[4px] border border-[#C5A46D]/25 bg-[#1A1A18] p-5">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-xs font-medium text-[#C5A46D]">
              {permit.permitName} · {permit.state}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#D4CEC3]">{permit.validitySummary}</p>
          <ul className="flex flex-col gap-2">
            {permit.items
              .filter((item) => item.required)
              .map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-xs text-[#D4CEC3]">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F6F5E]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
          </ul>
        </div>
      ) : null}

      {/* Host Local Picks */}
      {stay.localPicks.length > 0 ? (
        <div className="flex flex-col gap-4 border-t border-[#121211]/12 pt-8">
          <h3 className="font-display text-[22px] font-semibold text-[#121211]">
            Local picks by {stay.hostName}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {stay.localPicks.map((pick) => {
              const Icon = LOCAL_PICK_ICONS[pick.category] ?? MapPin;
              return (
                <div
                  key={pick.title}
                  className="flex items-start gap-3 rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5"
                >
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8E734E]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-[#121211]">{pick.title}</span>
                      <span className="rounded-[2px] bg-[#EFE9DC] px-1.5 py-0.5 text-[11px] font-medium text-[#8E734E]">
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
        </div>
      ) : null}
    </div>
  );
}
