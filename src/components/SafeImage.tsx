import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0d1629] via-[#0b1120] to-[#17122b] text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="h-9 w-9 text-cyan-400/70 mb-2" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-xs font-medium text-slate-300 px-4 text-center">{fallbackTitle}</span>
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
