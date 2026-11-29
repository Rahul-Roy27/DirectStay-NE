import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
}

interface MobileNavDrawerProps {
  isOpen: boolean;
  isHostMode: boolean;
  navItems: NavItem[];
  onClose: () => void;
}

export function MobileNavDrawer({
  isOpen,
  isHostMode,
  navItems,
  onClose,
}: MobileNavDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      <button
        type="button"
        aria-label="Close navigation backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#121211]/80 transition-opacity duration-200"
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between overflow-y-auto border-l border-[rgba(197,164,109,0.24)] bg-[#121211] p-6 text-[#F5F1E8]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-[rgba(197,164,109,0.24)] pb-4">
            <span className="font-display text-[18px] font-semibold uppercase tracking-[2.5px] text-[#C5A46D]">
              DIRECTSTAY NE
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-[2px] border border-[rgba(197,164,109,0.28)] text-[#F5F1E8] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#C5A46D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="flex flex-col divide-y divide-[rgba(197,164,109,0.16)]">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="flex min-h-[48px] items-center justify-between font-display text-2xl font-semibold text-[#F5F1E8] transition-colors duration-200 hover:text-[#C5A46D]"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-6">
          <Link
            to={isHostMode ? '/onboard' : '/#stays'}
            onClick={onClose}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[2px] bg-[#C5A46D] px-4 text-sm font-semibold text-[#121211] transition-colors duration-200 hover:bg-[#D4B682]"
          >
            {isHostMode ? 'Launch Micro-Site in 60s' : 'Explore Verified Stays'}
          </Link>

          <Link
            to={isHostMode ? '/' : '/hosts'}
            onClick={onClose}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[2px] border border-[rgba(197,164,109,0.35)] px-4 text-sm font-medium text-[#D4CEC3] transition-colors duration-200 hover:border-[#C5A46D] hover:text-[#F5F1E8]"
          >
            {isHostMode ? 'Switch to Traveler Marketplace' : 'Switch to Host Platform (0% Fee)'}
          </Link>
        </div>
      </div>
    </div>
  );
}
