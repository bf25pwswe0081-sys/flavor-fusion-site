import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { SITE } from '../config/site';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import Button from '../components/Button';
import FoodImage from '../components/FoodImage';
import QuantitySelector from '../components/QuantitySelector';
import SectionHeading from '../components/SectionHeading';

export default function Cart() {
  const {
    items,
    subtotal,
    deliveryFee,
    total,
    isFreeDelivery,
    amountForFreeDelivery,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-orange/10 text-brand-orange">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-charcoal">
          Your cart is empty
        </h1>
        <p className="mt-2 text-charcoal-muted">
          Looks like you haven&apos;t added any delicious dishes yet. Explore our fresh menu to start ordering.
        </p>
        <div className="mt-8">
          <Button to="/menu" size="lg">
            Browse the Menu <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  const freeProgress = Math.min(
    100,
    Math.round((subtotal / SITE.freeDeliveryThreshold) * 100)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Your Order Bag"
        title="Shopping"
        highlight="Cart"
        rightSlot={
          <button
            type="button"
            onClick={() => {
              clearCart();
              showToast('Cart cleared');
            }}
            className="text-sm font-semibold text-charcoal-muted transition hover:text-brand-red"
          >
            Clear Cart
          </button>
        }
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {/* Free Delivery Progress */}
          <div className="rounded-3xl border border-brand-orange/20 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2.5 text-sm font-medium text-charcoal">
              <Truck className="h-4 w-4 text-brand-orange" />
              {isFreeDelivery ? (
                <span>
                  Unlocked <strong className="text-emerald-600">Free Delivery</strong> on this order!
                </span>
              ) : (
                <span>
                  Add <strong>{formatPrice(amountForFreeDelivery)}</strong> more for{' '}
                  <strong className="text-brand-orange">Free Delivery</strong>
                </span>
              )}
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-cream-deep">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-orange to-brand-red transition-all duration-500"
                style={{ width: `${freeProgress}%` }}
              />
            </div>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl border border-charcoal/5 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5"
            >
              <Link to={`/food/${item.id}`} className="shrink-0">
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-full rounded-2xl sm:w-28"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-orange">
                  {item.category}
                </span>
                <Link
                  to={`/food/${item.id}`}
                  className="block font-display text-lg font-bold text-charcoal hover:text-brand-orange"
                >
                  {item.name}
                </Link>
                <div className="mt-1 text-sm font-medium text-charcoal-muted">
                  {formatPrice(item.price)} each
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <QuantitySelector
                  size="sm"
                  value={item.quantity}
                  onChange={(qty) => updateQuantity(item.id, qty)}
                />
                <div className="min-w-[76px] text-right font-display text-lg font-bold text-charcoal">
                  {formatPrice(item.price * item.quantity)}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeItem(item.id);
                    showToast(`Removed ${item.name} from cart`);
                  }}
                  aria-label={`Remove ${item.name}`}
                  className="rounded-full p-2 text-charcoal-muted transition hover:bg-brand-red/10 hover:text-brand-red"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-bold text-charcoal">Order Summary</h2>

            <div className="mt-5 space-y-3 border-b border-charcoal/10 pb-5 text-sm">
              <div className="flex justify-between text-charcoal-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-charcoal">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>Delivery Fee</span>
                <span className="font-semibold text-charcoal">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-600">FREE</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-baseline justify-between">
              <span className="font-display text-base font-bold text-charcoal">Total</span>
              <span className="font-display text-2xl font-extrabold text-brand-orange">
                {formatPrice(total)}
              </span>
            </div>

            <Button to="/checkout" size="lg" className="mt-6 w-full">
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Button>

            <Link
              to="/menu"
              className="mt-4 block text-center text-sm font-semibold text-charcoal-muted hover:text-brand-orange"
            >
              Continue Adding Food
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
