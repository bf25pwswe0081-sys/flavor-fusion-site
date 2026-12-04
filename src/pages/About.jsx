import { useEffect, useState } from 'react';
import { Award, ChefHat, Clock, Leaf, ArrowRight } from 'lucide-react';
import { SITE } from '../config/site';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Button from '../components/Button';
import FoodImage from '../components/FoodImage';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

function AnimatedCounter({ target, suffix = '' }) {
  const { ref, visible } = useScrollReveal({ threshold: 0.25 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;
    let rafId;
    const start = performance.now();
    const duration = 1200;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, target]);

  return (
    <span ref={ref} className="font-display text-3xl font-extrabold text-brand-orange sm:text-4xl">
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

const PILLARS = [
  {
    icon: Leaf,
    title: 'Farm-Fresh Ingredients',
    text: 'Every morning starts with crisp organic greens, vine-ripened produce, and never-frozen cuts sourced from trusted regional farms.',
  },
  {
    icon: ChefHat,
    title: 'Scratch Culinary Prep',
    text: 'From 72-hour cold-fermented sourdough pizza crust to house-whisked truffle aioli and slow-braised short rib ragu, nothing is pre-packaged.',
  },
  {
    icon: Clock,
    title: '30-Minute Kitchen-to-Door',
    text: 'Smart kitchen batching and custom insulated boxes preserve sear, crunch, and aroma from our flat-top straight to your table.',
  },
  {
    icon: Award,
    title: '99.2% Diner Satisfaction',
    text: 'Every order is quality-checked before dispatch, backed by responsive customer care and an unconditional freshness promise.',
  },
];

export default function About() {
  return (
    <div>
      <section className="bg-gradient-to-b from-cream-warm to-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={`Our Story • ${SITE.name}`}
              title="Reinventing Delivery Food"
              highlight="From Scratch"
              subtitle="Founded by chefs and builders tired of lukewarm delivery boxes, we built a kitchen engineered specifically for flavor, texture, and speed."
            />
            <p className="mt-5 text-base leading-relaxed text-charcoal-muted">
              At {SITE.name}, every burger patty is hand-balled and smashed to order, pizzas hit an
              850°F stone deck moments before pickup, and crisp fried chicken travels in vented
              thermal packaging so it arrives crunchy — every single time.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/menu" size="lg">
                Explore the Menu <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/contact" variant="ghost" size="lg">
                Visit Our Kitchen
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-card">
              <FoodImage
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2160&q=95"
                alt="Restaurant kitchen ambiance"
                loading="eager"
                className="aspect-[3/4] w-full"
              />
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl shadow-card">
              <FoodImage
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2160&q=95"
                alt="Freshly plated culinary spread"
                loading="eager"
                className="aspect-[3/4] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl bg-charcoal p-8 text-center text-white shadow-card sm:grid-cols-3 sm:p-10">
          <div>
            <AnimatedCounter target={54000} suffix="+" />
            <div className="mt-1 text-sm text-white/75">Happy Orders Delivered</div>
          </div>
          <div>
            <AnimatedCounter target={28} suffix=" min" />
            <div className="mt-1 text-sm text-white/75">Average Delivery Time</div>
          </div>
          <div>
            <AnimatedCounter target={99} suffix="%" />
            <div className="mt-1 text-sm text-white/75">Customer Satisfaction</div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Standards"
          title="Why Diners Choose"
          highlight={SITE.name}
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={idx * 70}>
                <div className="h-full rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
