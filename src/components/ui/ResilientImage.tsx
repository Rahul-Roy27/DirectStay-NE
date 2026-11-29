import { useEffect, useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

/**
 * Renders an image with a quiet Deep Slate (#2A2E2B) architectural fallback
 * containing a centered Lucide Mountain icon whenever the source fails to load.
 * Prevents raw broken-image alt text from ever appearing in the UI.
 */
export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-[#2A2E2B] text-[#C5A46D]/75 border border-[rgba(197,164,109,0.2)] ${className}`}
      >
        <Mountain className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8C857B]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
