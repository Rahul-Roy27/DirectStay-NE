import { useId } from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * DirectStay Northeast architectural twin-peak mark:
 * Gold primary peak + inner gable with window, Ivory secondary peak,
 * and Highland Pine horizontal base bar.
 */
export function DirectStayCrest({ className = '', size = 34 }: LogoProps) {
  const maskId = useId();
  const height = Math.round(size * 0.78);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 64 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="50" fill="white" />
          {/* Transparent gap where the gold peak passes in front of the ivory peak */}
          <path
            d="M11 36L24 11L37 36"
            stroke="black"
            strokeWidth="8.5"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>

      {/* Secondary peak (Warm Ivory) */}
      <path
        d="M27 36L40 11L54 36"
        stroke="#F5F1E8"
        strokeWidth="4.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        mask={`url(#${maskId})`}
      />

      {/* Primary peak (Champagne Gold) */}
      <path
        d="M10 36L24 10L38 36"
        stroke="#C5A46D"
        strokeWidth="4.8"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Inner A-frame gable + window (Champagne Gold) */}
      <path
        d="M17.5 36L24 23.5L30.5 36"
        stroke="#C5A46D"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <rect x="22.1" y="31" width="3.8" height="3.8" fill="#C5A46D" />

      {/* Highland Pine base bar */}
      <rect x="7" y="40.5" width="50" height="4.5" fill="#2F6F5E" />
    </svg>
  );
}

/**
 * Standalone framed badge mark for footers, guest passes, 404, and GST stamps.
 */
export function DneMonogram({ className = '', size = 32 }: LogoProps) {
  const maskId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          <path
            d="M17 40L26.5 21L36 40"
            stroke="black"
            strokeWidth="6.8"
            strokeLinecap="butt"
            strokeLinejoin="miter"
          />
        </mask>
      </defs>

      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="12"
        fill="#121211"
        stroke="#C5A46D"
        strokeWidth="2.2"
      />

      {/* Secondary peak (Warm Ivory) */}
      <path
        d="M28.5 40L38.5 21L49 40"
        stroke="#F5F1E8"
        strokeWidth="3.6"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        mask={`url(#${maskId})`}
      />

      {/* Primary peak (Champagne Gold) */}
      <path
        d="M15 40L26 20L37 40"
        stroke="#C5A46D"
        strokeWidth="3.8"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Inner A-frame gable + window */}
      <path
        d="M21 40L26 30.5L31 40"
        stroke="#C5A46D"
        strokeWidth="2.8"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
      <rect x="24.5" y="36" width="3" height="3" fill="#C5A46D" />

      {/* Highland Pine base bar */}
      <rect x="13" y="43.5" width="38" height="3.6" fill="#2F6F5E" />
    </svg>
  );
}

interface LockupProps {
  className?: string;
  hideWordmarkOnMobile?: boolean;
  crestSize?: number;
}

/**
 * Horizontal navbar / footer lockup: DirectStayCrest + stacked DIRECTSTAY / NORTHEAST.
 */
export function DirectStayLockup({
  className = '',
  hideWordmarkOnMobile = false,
  crestSize = 36,
}: LockupProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <DirectStayCrest size={crestSize} />
      <span
        className={`${
          hideWordmarkOnMobile ? 'hidden sm:flex' : 'flex'
        } flex-col items-center leading-none`}
      >
        <span className="font-display text-[17px] font-semibold uppercase tracking-[2.4px] text-[#C5A46D] whitespace-nowrap">
          DIRECTSTAY
        </span>
        <span className="mt-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[3.4px] text-[#F5F1E8] whitespace-nowrap">
          NORTHEAST
        </span>
      </span>
    </span>
  );
}
