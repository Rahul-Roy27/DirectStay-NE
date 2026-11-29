import { useEffect, useMemo, useState } from 'react';
import { Check, CloudRain, Shield } from 'lucide-react';
import { STATE_PERMIT_GUIDES } from '../../data/permits';
import type { PermitChecklistItem, Stay } from '../../types/stay';

interface PermitChecklistCardProps {
  bookingId: string;
  isForeignNational: boolean;
  stay?: Stay;
}

function readChecklistStorage(key: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function PermitChecklistCard({
  bookingId,
  isForeignNational,
  stay,
}: PermitChecklistCardProps) {
  const storageKey = `directstay_checklist_${bookingId}`;
  const guide = stay ? STATE_PERMIT_GUIDES[stay.state] : undefined;

  const items: PermitChecklistItem[] = useMemo(() => {
    if (!guide) {
      return [
        {
          id: 'default-id',
          label: 'Carry original government photo ID or passport for reception check-in',
          required: true,
          note: 'Required across all Northeast India properties.',
        },
        {
          id: 'default-pass',
          label: 'Keep your DirectStay Guest Pass saved offline for highway checkpoints',
          required: true,
          note: 'Mobile signal can drop in mountain passes.',
        },
      ];
    }

    const filtered = guide.items.filter((item) => {
      const isForeignItem =
        item.id.includes('foreign') || item.id.includes('rap') || item.label.toLowerCase().includes('foreign');
      if (isForeignNational) {
        return !item.label.toLowerCase().includes('non-naga indian');
      }
      return !isForeignItem;
    });

    if (isForeignNational && !filtered.some((i) => i.id.includes('frro'))) {
      return [
        {
          id: 'frro-passport-visa',
          label: 'Carry original Passport + valid Indian Visa for FRRO Form C registration at check-in',
          required: true,
          note: 'Your host submits Form C electronically within 24 hours of arrival.',
        },
        ...filtered,
      ];
    }

    return filtered;
  }, [guide, isForeignNational]);

  const [checkedIds, setCheckedIds] = useState<string[]>(() => readChecklistStorage(storageKey));

  useEffect(() => {
    setCheckedIds(readChecklistStorage(storageKey));
  }, [storageKey]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors.
      }
      return next;
    });
  };

  const validCheckedCount = items.filter((item) => checkedIds.includes(item.id)).length;

  return (
    <article className="flex flex-col justify-between gap-5 rounded-[4px] border border-[#121211]/12 bg-[#F5F1E8] p-5 text-[#121211] md:p-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#8E734E]">
              <Shield className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{guide ? `${guide.state} Permit & Travel Prep` : 'Hill-Travel Checklist'}</span>
            </div>
            <h2 className="mt-1 font-display text-[24px] leading-tight font-semibold text-[#121211]">
              {guide ? guide.permitName : 'Check-in & Route Readiness'}
            </h2>
          </div>

          <span className="rounded-[2px] border border-[#2F6F5E]/40 bg-[#2F6F5E]/10 px-2.5 py-1 text-xs font-semibold text-[#2F6F5E] tabular-nums">
            {validCheckedCount} of {items.length} Ready
          </span>
        </div>

        <p className="text-xs leading-relaxed text-[#2A2E2B]">
          {isForeignNational
            ? 'Tailored for Foreign National guests — includes Protected Area Permit (PAP/RAP) and FRRO Form C readiness.'
            : guide?.validitySummary ??
              'Tick off each requirement below before departing for the hills.'}
        </p>

        <div className="flex flex-col gap-2.5">
          {items.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[4px] border p-3.5 transition-colors duration-200 ${
                  checked
                    ? 'border-[#2F6F5E]/50 bg-[#EFE9DC]'
                    : 'border-[#121211]/12 bg-[#F5F1E8] hover:border-[#121211]/30'
                }`}
              >
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(item.id)}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-[2px] border transition-colors ${
                      checked
                        ? 'border-[#2F6F5E] bg-[#2F6F5E] text-[#F5F1E8]'
                        : 'border-[#121211]/35 bg-[#F5F1E8]'
                    }`}
                  >
                    {checked ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" /> : null}
                  </span>
                </span>
                <span className="flex flex-col gap-0.5">
                  <span
                    className={`text-sm font-medium ${
                      checked ? 'text-[#2A2E2B] line-through' : 'text-[#121211]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-xs leading-relaxed text-[#8C857B]">{item.note}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Weather & Highway Reschedule Clarity */}
      <div className="flex items-start gap-3 rounded-[4px] border border-[#C5A46D]/30 bg-[#1A1A18] p-4 text-xs leading-relaxed text-[#D4CEC3]">
        <CloudRain
          className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <div>
          <span className="mb-0.5 block font-medium text-[#F5F1E8]">
            Weather &amp; Highway Reschedule Clarity
          </span>
          {stay?.weatherReschedulePolicy ??
            'Free 1-time date reschedule if mountain highways close due to landslides or severe weather.'}
        </div>
      </div>
    </article>
  );
}
