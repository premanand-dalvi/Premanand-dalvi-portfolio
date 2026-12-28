import { useState } from 'react';
import { Cloud, Layers } from 'lucide-react';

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
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-amber-100 via-orange-50 to-amber-50 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-2xl bg-white/80 border border-white/95 shadow-sm flex items-center justify-center text-orange-deep mb-3">
          {variant === 'portrait' ? <Cloud className="w-6 h-6" /> : <Layers className="w-6 h-6" />}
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
