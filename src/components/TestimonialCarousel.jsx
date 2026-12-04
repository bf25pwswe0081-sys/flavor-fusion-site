import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(id);
  }, [paused, count]);

  const goPrev = () => setIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setIndex((prev) => (prev + 1) % count);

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
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="w-full shrink-0 px-6 py-9 sm:px-12 sm:py-12"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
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
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-orange/25"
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

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous testimonial"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal shadow-sm transition hover:border-brand-orange hover:text-brand-orange"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {TESTIMONIALS.map((item, dotIdx) => (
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
    </div>
  );
}

