import { Link } from 'react-router-dom';
import { Heart, Plus, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import { useTilt } from '../hooks/useTilt';
import { formatPrice, getDiscountPercent } from '../utils/format';
import FoodImage from './FoodImage';
import RatingStars from './RatingStars';

export default function FoodCard({ food }) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();
  const { tiltProps } = useTilt({ maxDeg: 4.5, perspective: 950 });

  const favorite = isFavorite(food.id);
  const discount = getDiscountPercent(food.price, food.originalPrice);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(food, 1);
    showToast(`${food.name} added to your cart`);
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(food.id);
    showToast(
      favorite ? `Removed ${food.name} from favorites` : `Saved ${food.name} to favorites`
    );
  };

  return (
    <Link
      to={`/food/${food.id}`}
      {...tiltProps}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/5 bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <FoodImage
          src={food.image}
          alt={food.name}
          className="h-full w-full"
          imgClassName="group-hover:scale-105 transition-transform duration-500"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          {discount && (
            <span className="rounded-full bg-brand-red px-2.5 py-1 font-display text-xs font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {food.badge && (
            <span className="rounded-full bg-white/95 px-2.5 py-1 font-display text-xs font-semibold text-charcoal backdrop-blur-sm">
              {food.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          className={`absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
            favorite
              ? 'bg-brand-red text-white scale-105 shadow-md'
              : 'bg-white/90 text-charcoal hover:bg-white hover:text-brand-red'
          }`}
        >
          <Heart className={`h-4 w-4 ${favorite ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <Clock className="h-3 w-3 text-brand-orange" />
          {food.prepTime}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-charcoal transition-colors group-hover:text-brand-orange line-clamp-1">
            {food.name}
          </h3>
        </div>

        <p className="mt-1.5 text-sm leading-relaxed text-charcoal-muted line-clamp-2">
          {food.shortDesc}
        </p>

        <div className="mt-3">
          <RatingStars rating={food.rating} count={food.reviews} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-charcoal">
              {formatPrice(food.price)}
            </span>
            {food.originalPrice && (
              <span className="text-xs font-medium text-charcoal-muted line-through">
                {formatPrice(food.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 font-display text-xs font-semibold text-white transition-all duration-200 hover:bg-brand-orange hover:shadow-glow active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}

