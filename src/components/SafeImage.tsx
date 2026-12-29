import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  variant?: 'portrait' | 'project';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  variant = 'project',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (variant === 'portrait') {
      return (
        <div
          className={`relative flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 overflow-hidden ${className}`}
          role="img"
          aria-label={alt}
        >
          <div
            aria-hidden="true"
            className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(252,211,77,0.45)_0%,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(253,186,116,0.45)_0%,transparent_70%)]"
          />
          <div className="relative gold-ring p-[3px] rounded-full mb-5 shadow-lg">
            <div className="w-28 h-28 rounded-full bg-white/95 flex items-center justify-center">
              <span className="font-headline font-extrabold text-4xl shimmer-text tracking-tight">
                PD
              </span>
            </div>
          </div>
          <p className="relative font-headline font-extrabold text-xl text-ink tracking-tight">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="relative font-mono text-xs text-orange-deep font-semibold mt-1.5">
              {fallbackSubtitle}
            </p>
          )}
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 border border-white/95 shadow-sm flex items-center justify-center text-orange-deep mb-3">
          <Layers className="w-6 h-6" />
        </div>
        <p className="font-headline font-bold text-sm text-ink">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="font-mono text-[11px] text-gold-deep mt-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={variant === 'portrait' ? 'eager' : 'lazy'}
      fetchPriority={variant === 'portrait' ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
