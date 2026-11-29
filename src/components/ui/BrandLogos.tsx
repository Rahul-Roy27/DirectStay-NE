interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Architectural twin-peak mountain crest emblem in Champagne Gold (#C5A46D).
 */
export function DirectStayCrest({ className = '', size = 32 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="2"
        stroke="#C5A46D"
        strokeWidth="1.5"
      />
      <path
        d="M6.5 25.5L14.2 12.5L19.4 20.8L23.5 15.2L29.5 25.5H6.5Z"
        stroke="#C5A46D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 25.5L15.6 19.2L19.4 25.5"
        stroke="#C5A46D"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeOpacity="0.72"
      />
      <circle cx="25.5" cy="9.5" r="1.5" fill="#C5A46D" />
    </svg>
  );
}

/**
 * Compact square DNE architectural monogram in Champagne Gold (#C5A46D)
 * for guest pass badges, receipts, and compact headers.
 */
export function DneMonogram({ className = '', size = 28 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="2"
        fill="#1A1A18"
        stroke="#C5A46D"
        strokeWidth="1.25"
      />
      <path
        d="M6 21L12.5 11L17.5 18.5L21 13.5L26 21H6Z"
        stroke="#C5A46D"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6 24.5H26"
        stroke="#C5A46D"
        strokeWidth="1.2"
        strokeOpacity="0.65"
      />
    </svg>
  );
}
