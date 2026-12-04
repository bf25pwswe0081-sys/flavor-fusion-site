import { useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Banknote, CheckCircle2, CreditCard, Lock, Smartphone, ArrowRight } from 'lucide-react';
import { SITE } from '../config/site';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';
import { validateCheckout } from '../utils/validation';
import Button from '../components/Button';
import FoodImage from '../components/FoodImage';
import SectionHeading from '../components/SectionHeading';

const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    desc: 'Pay in cash or tap at your doorstep when your order arrives.',
    icon: Banknote,
  },
  {
    id: 'card',
    label: 'Credit / Debit Card',
    desc: 'Instant checkout with Visa, Mastercard, or Amex.',
    icon: CreditCard,
  },
  {
    id: 'wallet',
    label: 'Digital Wallet',
    desc: 'Apple Pay or Google Pay express confirmation.',
    icon: Smartphone,
  },
];

export default function Checkout() {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { showToast } = useToast();

  const [values, setValues] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'cod',
  });
  const [errors, setErrors] = useState({});
  const [orderReceipt, setOrderReceipt] = useState(null);
  const placedRef = useRef(false);

  if (items.length === 0 && !placedRef.current && !orderReceipt) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateCheckout(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the highlighted checkout fields', { type: 'error' });
      return;
    }

    const orderId = `FF-${Math.floor(100000 + Math.random() * 900000)}`;
    placedRef.current = true;
    setOrderReceipt({
      orderId,
      customer: values.name.trim(),
      address: `${values.address.trim()}, ${values.city.trim()}`,
      paymentLabel:
        PAYMENT_OPTIONS.find((p) => p.id === values.paymentMethod)?.label ||
        'Cash on Delivery',
      total,
      itemCount: items.reduce((sum, i) => sum + i.quantity, 0),
    });
    clearCart();
    showToast(`Order ${orderId} confirmed! Fresh cooking has started.`);
  };

  if (orderReceipt) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:py-20">
        <div className="rounded-[2rem] border border-emerald-500/20 bg-white p-8 text-center shadow-card-hover sm:p-12 animate-fade-up">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <span className="mt-5 inline-block rounded-full bg-brand-orange/10 px-4 py-1 font-display text-xs font-bold uppercase tracking-wider text-brand-orange">
            Order #{orderReceipt.orderId}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-charcoal">
            Order Confirmed, {orderReceipt.customer}!
          </h1>
          <p className="mt-3 text-charcoal-muted">
            Our kitchen is firing up your {orderReceipt.itemCount}{' '}
            {orderReceipt.itemCount === 1 ? 'dish' : 'dishes'} right now. Expected delivery in{' '}
            <strong>25–30 minutes</strong>.
          </p>

          <div className="mt-7 space-y-2.5 rounded-2xl bg-cream-warm p-5 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-charcoal-muted">Delivering to</span>
              <span className="font-semibold text-charcoal">{orderReceipt.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-charcoal-muted">Payment Method</span>
              <span className="font-semibold text-charcoal">{orderReceipt.paymentLabel}</span>
            </div>
            <div className="flex justify-between border-t border-charcoal/10 pt-2.5">
              <span className="font-semibold text-charcoal">Total Amount</span>
              <span className="font-display text-lg font-extrabold text-brand-orange">
                {formatPrice(orderReceipt.total)}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/menu" size="lg">
              Order More Food <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/" variant="ghost" size="lg">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Fast & Secure"
        title="Complete Your"
        highlight="Order"
        subtitle={`Fresh food from ${SITE.name} straight to your doorstep in 30 minutes.`}
      />

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Customer Details */}
          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-charcoal">
              Delivery Information
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Customer Name *
                </label>
                <input
                  type="text"
                  value={values.name}
                  onChange={handleChange('name')}
                  placeholder="Jordan Blake"
                  className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                    errors.name
                      ? 'border-brand-red'
                      : 'border-charcoal/15 focus:border-brand-orange'
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-brand-red">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  placeholder="+1 (555) 123-4567"
                  className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                    errors.phone
                      ? 'border-brand-red'
                      : 'border-charcoal/15 focus:border-brand-orange'
                  }`}
                />
                {errors.phone && <p className="mt-1 text-xs text-brand-red">{errors.phone}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={values.email}
                  onChange={handleChange('email')}
                  placeholder="jordan@example.com"
                  className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                    errors.email
                      ? 'border-brand-red'
                      : 'border-charcoal/15 focus:border-brand-orange'
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-brand-red">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Delivery Address *
                </label>
                <input
                  type="text"
                  value={values.address}
                  onChange={handleChange('address')}
                  placeholder="245 Congress Ave, Apt 4B"
                  className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                    errors.address
                      ? 'border-brand-red'
                      : 'border-charcoal/15 focus:border-brand-orange'
                  }`}
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-brand-red">{errors.address}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  City *
                </label>
                <input
                  type="text"
                  value={values.city}
                  onChange={handleChange('city')}
                  placeholder="Austin"
                  className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                    errors.city
                      ? 'border-brand-red'
                      : 'border-charcoal/15 focus:border-brand-orange'
                  }`}
                />
                {errors.city && <p className="mt-1 text-xs text-brand-red">{errors.city}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                  Delivery Notes (Optional)
                </label>
                <input
                  type="text"
                  value={values.notes}
                  onChange={handleChange('notes')}
                  placeholder="Gate code, extra napkins..."
                  className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-3 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card sm:p-8">
            <h2 className="font-display text-xl font-bold text-charcoal">
              Payment Method
            </h2>
            <div className="mt-4 space-y-3">
              {PAYMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = values.paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition ${
                      selected
                        ? 'border-brand-orange bg-brand-orange/5 shadow-sm'
                        : 'border-charcoal/10 bg-cream hover:border-charcoal/25'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={opt.id}
                      checked={selected}
                      onChange={handleChange('paymentMethod')}
                      className="mt-1 accent-brand-orange"
                    />
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-orange shadow-sm">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-display text-sm font-bold text-charcoal">
                        {opt.label}
                      </div>
                      <div className="text-xs text-charcoal-muted">{opt.desc}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-charcoal">Order Summary</h2>
              <Link
                to="/cart"
                className="text-xs font-semibold text-brand-orange hover:underline"
              >
                Edit Cart
              </Link>
            </div>

            <div className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-sm font-semibold text-charcoal">
                      {item.name}
                    </div>
                    <div className="text-xs text-charcoal-muted">
                      Qty: {item.quantity} × {formatPrice(item.price)}
                    </div>
                  </div>
                  <div className="font-display text-sm font-bold text-charcoal">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2.5 border-t border-charcoal/10 pt-5 text-sm">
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

            <div className="mt-4 flex items-baseline justify-between border-t border-charcoal/10 pt-4">
              <span className="font-display text-base font-bold text-charcoal">
                Total Amount
              </span>
              <span className="font-display text-2xl font-extrabold text-brand-orange">
                {formatPrice(total)}
              </span>
            </div>

            <Button type="submit" size="lg" className="mt-6 w-full">
              <Lock className="h-4 w-4" /> Place Order • {formatPrice(total)}
            </Button>
          </div>
        </aside>
      </form>
    </div>
  );
}
