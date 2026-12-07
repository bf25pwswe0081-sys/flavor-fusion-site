import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquarePlus, Quote, Star, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { useToast } from '../context/ToastContext';
import Button from './Button';

const STORAGE_KEY = 'ff_reviews_v1';

function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return TESTIMONIALS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : TESTIMONIALS;
  } catch {
    return TESTIMONIALS;
  }
}

export default function TestimonialCarousel() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState(loadReviews);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [dish, setDish] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const count = reviews.length;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  useEffect(() => {
    if (paused || formOpen) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(id);
  }, [paused, formOpen, count]);

  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (text.trim().length < 8) {
      setError('Please write at least 8 characters about the menu.');
      return;
    }

    const newReview = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      role: dish.trim() ? `Reviewed: ${dish.trim()}` : 'Menu Guest Reviewer',
      rating,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        name.trim()
      )}&background=A15C38&color=FFFBF4&bold=true`,
      review: text.trim(),
    };

    const next = [newReview, ...reviews];
    setReviews(next);
    setIndex(0);
    setName('');
    setDish('');
    setRating(5);
    setText('');
    setError('');
    setFormOpen(false);
    showToast('Thank you! Your menu review is now live.');
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative mx-auto max-w-4xl"
    >
      <div className="overflow-hidden rounded-3xl border border-charcoal/5 bg-white shadow-card">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {reviews.map((item) => (
            <article
              key={item.id}
              className="w-full shrink-0 px-6 py-9 sm:px-12 sm:py-12"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/15 text-brand-orange">
                  <Quote className="h-6 w-6" />
                </div>

                <div className="mb-4 flex items-center gap-1" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-4 w-4 fill-brand-amber text-brand-amber"
                    />
                  ))}
                </div>

                <p className="max-w-2xl font-display text-lg font-medium leading-relaxed text-charcoal sm:text-xl">
                  “{item.review}”
                </p>

                <div className="mt-7 flex items-center gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-orange/35"
                  />
                  <div className="text-left">
                    <div className="font-display text-sm font-bold text-charcoal">
                      {item.name}
                    </div>
                    <div className="text-xs text-charcoal-muted">{item.role}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal shadow-sm transition hover:border-brand-orange hover:text-brand-orange"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {reviews.map((item, dotIdx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(dotIdx)}
                aria-label={`View review ${dotIdx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  dotIdx === index
                    ? 'w-7 bg-brand-orange'
                    : 'w-2.5 bg-charcoal/20 hover:bg-charcoal/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal shadow-sm transition hover:border-brand-orange hover:text-brand-orange"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <Button
          onClick={() => setFormOpen((prev) => !prev)}
          variant="dark"
          size="sm"
          className="mx-auto sm:mx-0"
        >
          <MessageSquarePlus className="h-4 w-4" />
          {formOpen ? 'Close Review Form' : 'Write a Menu Review'}
        </Button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-3xl border border-charcoal/10 bg-white p-6 shadow-card animate-fade-up sm:p-8"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-charcoal">
              Share Your Review About Our Menu
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label="Close review form"
              className="rounded-full p-1.5 text-charcoal-muted hover:bg-cream-warm hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                Your Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Ayesha Khan"
                className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-2.5 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                Dish / Menu Item (Optional)
              </label>
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="e.g. Truffle Smash Burger"
                className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-2.5 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Rating
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} stars`}
                  className="p-1 transition hover:scale-110"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating
                        ? 'fill-brand-amber text-brand-amber'
                        : 'text-charcoal/20'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Your Review *
            </label>
            <textarea
              rows={3}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
              placeholder="Tell everyone what you loved about the food & menu..."
              className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-2.5 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
            />
          </div>

          {error && <p className="mt-2 text-xs font-medium text-brand-red">{error}</p>}

          <div className="mt-5 flex justify-end">
            <Button type="submit" size="md">
              Post Review
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
