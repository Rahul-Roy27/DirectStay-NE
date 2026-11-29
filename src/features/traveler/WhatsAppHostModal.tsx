import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { Stay } from '../../types/stay';

interface WhatsAppHostModalProps {
  isOpen: boolean;
  stay: Stay;
  roomName: string;
  checkIn: string;
  nights: number;
  guests: number;
  onClose: () => void;
}

const DEMO_WHATSAPP_NUMBER = '918787638176';

export function WhatsAppHostModal({
  isOpen,
  stay,
  roomName,
  checkIn,
  nights,
  guests,
  onClose,
}: WhatsAppHostModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const message = `Hi ${stay.hostName}, I'm looking at ${roomName} at ${stay.name} for ${nights} night(s) (${guests} guests) from ${checkIn}. Is room heater & parking available?`;
  const waLink = `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Message host on WhatsApp"
    >
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#121211]/80"
      />

      <div className="relative z-10 flex w-full max-w-md flex-col gap-4 rounded-[4px] border border-[#C5A46D] bg-[#F5F1E8] p-6 text-[#121211]">
        <div className="flex items-center justify-between border-b border-[#121211]/15 pb-3">
          <div className="flex flex-col gap-0.5">
            <h3 className="font-display text-[22px] font-semibold text-[#121211]">
              Message Host Desk
            </h3>
            <span className="text-xs text-[#2A2E2B]">
              {stay.hostName} · {stay.hostRole}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[#121211]/20 transition-colors hover:border-[#121211]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="rounded-[4px] border border-[#121211]/15 bg-[#EFE9DC] p-3.5 text-sm leading-relaxed text-[#121211]">
          {message}
        </p>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[2px] bg-[#2F6F5E] px-4 text-sm font-semibold text-[#F5F1E8] transition-colors duration-200 hover:bg-[#276B55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
        >
          <span>Open WhatsApp Chat</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
