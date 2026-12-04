import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, count, size = 'sm' }) {
  const starClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rating >= star - 0.25;
          return (
            <Star
              key={star}
              className={`${starClass} ${
                filled ? 'fill-brand-amber text-brand-amber' : 'fill-charcoal/10 text-charcoal/15'
              }`}
            />
          );
        })}
      </div>
      <span className="text-xs font-semibold text-charcoal">{Number(rating).toFixed(1)}</span>
      {typeof count === 'number' && (
        <span className="text-xs text-charcoal-muted">({count})</span>
      )}
    </div>
  );
}

