interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Architectural mountain-shield crest emblem in Champagne Gold (#C5A46D).
 */
export function DirectStayCrest({ className = '', size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.125)}
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 28L32 5L60 28"
        stroke="#C5A46D"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M11 23V44C11 55 21 63 32 67C43 63 53 55 53 44V23"
        stroke="#C5A46D"
        strokeWidth="2.2"
      />
      <path
        d="M15 36L26 24L35 33L42 27L50 36"
        stroke="#C5A46D"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <path d="M20 59L47 35" stroke="#C5A46D" strokeWidth="2.2" />
      <path d="M26 63L51 41" stroke="#C5A46D" strokeWidth="2" />
    </svg>
  );
}

/**
 * Compact DN architectural monogram in Champagne Gold (#C5A46D)
 * for footers, guest pass badges, and GST invoice stamps.
 */
export function DneMonogram({ className = '', size = 28 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 10H20C27 10 31 15 31 24C31 33 27 38 20 38H8V10Z"
        stroke="#C5A46D"
        strokeWidth="2.6"
      />
      <path
        d="M23 38V10L39 38V10"
        stroke="#C5A46D"
        strokeWidth="2.6"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
