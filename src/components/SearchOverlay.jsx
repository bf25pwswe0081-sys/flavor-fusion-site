import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { FOODS } from '../data/foods';
import { formatPrice } from '../utils/format';
import FoodImage from './FoodImage';

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FOODS.filter((f) => f.featured).slice(0, 5);
    return FOODS.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    navigate(`/menu?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-charcoal/55 px-4 pt-20 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search dishes"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-charcoal/10 bg-white shadow-card-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-charcoal/10 px-5 py-4">
          <Search className="h-5 w-5 text-brand-orange" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search burgers, burrata pizza, lava cake..."
            className="w-full bg-transparent text-base text-charcoal placeholder:text-charcoal-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-1.5 text-charcoal-muted transition hover:bg-cream-warm hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              {query.trim() ? 'Matching Dishes' : 'Popular Picks'}
            </span>
            <Link
              to={`/menu${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-orange hover:underline"
            >
              View in Menu <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-charcoal-muted">
              No dishes matched “{query}”. Try burgers, pizza, or pasta.
            </div>
          ) : (
            <div className="space-y-1.5">
              {matches.map((food) => (
                <Link
                  key={food.id}
                  to={`/food/${food.id}`}
                  onClick={onClose}
                  className="flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-cream-warm"
                >
                  <FoodImage
                    src={food.image}
                    alt={food.name}
                    className="h-14 w-14 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-sm font-semibold text-charcoal truncate">
                      {food.name}
                    </div>
                    <div className="text-xs text-charcoal-muted truncate">{food.shortDesc}</div>
                  </div>
                  <div className="font-display text-sm font-bold text-brand-orange">
                    {formatPrice(food.price)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

