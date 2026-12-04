import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Flame, Heart, ShieldCheck, ShoppingBag } from 'lucide-react';
import { FOODS } from '../data/foods';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, getDiscountPercent } from '../utils/format';
import Button from '../components/Button';
import FoodCard from '../components/FoodCard';
import FoodImage from '../components/FoodImage';
import QuantitySelector from '../components/QuantitySelector';
import RatingStars from '../components/RatingStars';

export default function FoodDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showToast } = useToast();

  const food = useMemo(() => FOODS.find((f) => f.id === id), [id]);

  const related = useMemo(() => {
    if (!food) return [];
    return FOODS.filter((f) => f.category === food.category && f.id !== food.id).slice(0, 4);
  }, [food]);

  if (!food) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-charcoal">Dish Not Found</h1>
        <p className="mt-3 text-charcoal-muted">
          The dish you are looking for may have moved or is no longer on today&apos;s menu.
        </p>
        <div className="mt-6">
          <Button to="/menu">Back to Menu</Button>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(food.id);
  const discount = getDiscountPercent(food.price, food.originalPrice);

  const handleAddToCart = () => {
    addItem(food, quantity);
    showToast(`Added ${quantity} × ${food.name} to your cart`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/menu"
        className="inline-flex items-center gap-2 font-display text-sm font-semibold text-charcoal-muted transition hover:text-brand-orange"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Menu
      </Link>

      <div className="mt-6 grid gap-10 rounded-[2rem] border border-charcoal/5 bg-white p-6 shadow-card sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl">
            <FoodImage
              src={food.image}
              alt={food.name}
              loading="eager"
              className="aspect-[4/3.4] w-full"
            />
            {discount && (
              <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3.5 py-1.5 font-display text-xs font-bold text-white shadow">
                Save {discount}%
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-brand-orange/10 px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-brand-orange">
              {food.category}
            </span>
            <RatingStars rating={food.rating} count={food.reviews} size="md" />
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
            {food.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-3xl font-extrabold text-brand-orange">
              {formatPrice(food.price)}
            </span>
            {food.originalPrice && (
              <span className="text-lg font-medium text-charcoal-muted line-through">
                {formatPrice(food.originalPrice)}
              </span>
            )}
          </div>

          <p className="mt-5 text-base leading-relaxed text-charcoal-muted">
            {food.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-charcoal">
            <span className="inline-flex items-center gap-2 rounded-2xl bg-cream-warm px-4 py-2 font-medium">
              <Clock className="h-4 w-4 text-brand-orange" /> Prep: {food.prepTime}
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl bg-cream-warm px-4 py-2 font-medium">
              <Flame className="h-4 w-4 text-brand-orange" /> {food.calories}
            </span>
            <span className="inline-flex items-center gap-2 rounded-2xl bg-cream-warm px-4 py-2 font-medium">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> Freshly Cooked
            </span>
          </div>

          {food.ingredients?.length > 0 && (
            <div className="mt-6">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-charcoal-muted">
                Key Ingredients
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {food.ingredients.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-charcoal/10 bg-cream px-3.5 py-1 text-xs font-medium text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-charcoal/10 pt-6">
            <QuantitySelector value={quantity} onChange={setQuantity} />

            <Button onClick={handleAddToCart} size="lg" className="flex-1 sm:flex-none">
              <ShoppingBag className="h-4 w-4" />
              Add to Cart • {formatPrice(food.price * quantity)}
            </Button>

            <button
              type="button"
              onClick={() => {
                toggleFavorite(food.id);
                showToast(
                  favorite ? `Removed ${food.name} from favorites` : `Saved ${food.name} to favorites`
                );
              }}
              aria-label="Toggle favorite"
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                favorite
                  ? 'border-brand-red bg-brand-red text-white'
                  : 'border-charcoal/15 bg-white text-charcoal hover:border-brand-red hover:text-brand-red'
              }`}
            >
              <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-charcoal">
            More from this Category
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <FoodCard key={item.id} food={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
