import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function FoodImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-cream-deep ${className}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-shimmer animate-shimmer"
        />
      )}

      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-cream-warm to-cream-deep p-4 text-center text-charcoal-muted">
          <UtensilsCrossed className="h-8 w-8 text-brand-orange/70" />
          <span className="text-xs font-medium line-clamp-2">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

