import { useState } from 'react';
import { CakeSlice } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B2825] via-[#3A312A] to-[#1A1816] text-[#FAF3EB] ${className}`}
      >
        <CakeSlice className="h-8 w-8 text-[#E88F2A] mb-2" aria-hidden="true" />
        {fallbackLabel && (
          <span className="px-3 text-center text-xs font-medium tracking-wide text-[#FAF3EB]/80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
