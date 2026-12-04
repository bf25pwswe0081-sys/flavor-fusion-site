import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Flame,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { SITE } from '../config/site';
import { CATEGORIES } from '../data/categories';
import { FOODS } from '../data/foods';
import { OFFERS } from '../data/offers';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import CountdownTimer from '../components/CountdownTimer';
import FoodCard from '../components/FoodCard';
import FoodImage from '../components/FoodImage';
import HeroBurgerStage from '../components/HeroBurgerStage';
import MarqueeStrip from '../components/MarqueeStrip';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';

const ABOUT_IMAGES = [
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2160&q=95',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2160&q=95',
];

const HOME_MENU_TABS = [
  { id: 'all', label: 'All' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'pasta', label: 'Pasta' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

export default function Home() {
  const [menuTab, setMenuTab] = useState('all');
  const { addItem } = useCart();
  const { showToast } = useToast();

  const featuredFoods = useMemo(
    () => FOODS.filter((f) => f.featured).slice(0, 6),
    []
  );

  const filteredHomeFoods = useMemo(() => {
    const list =
      menuTab === 'all' ? FOODS : FOODS.filter((food) => food.category === menuTab);
    return list.slice(0, 8);
  }, [menuTab]);

  const handleOrderOffer = (offer) => {
    const targetFood = FOODS.find((f) => f.id === offer.targetFoodId) || FOODS[0];
    addItem(targetFood, 1);
    showToast(`${offer.title} (${targetFood.name}) added to your cart! Use code ${offer.code}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-cream-warm to-cream-deep/60 pb-20 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-brand-orange/15 blur-3xl animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-brand-red/10 blur-3xl animate-float"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/20 bg-white/90 px-4 py-1.5 text-xs font-semibold text-brand-orange shadow-sm backdrop-blur-sm animate-fade-up">
              <Flame className="h-3.5 w-3.5 fill-brand-orange text-brand-orange" />
              Freshly Prepared • Free Delivery Over ${SITE.freeDeliveryThreshold}
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-charcoal sm:text-5xl lg:text-6xl animate-fade-up">
              Delicious Food,{' '}
              <span className="text-gradient">Delivered to Your Door.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-muted sm:text-lg animate-fade-up">
              {SITE.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up">
              <Button to="/menu" size="lg">
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#interactive-menu" variant="ghost" size="lg">
                Explore Menu
              </Button>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-5 border-t border-charcoal/10 pt-7">
              <div>
                <div className="font-display text-2xl font-extrabold text-charcoal">30m</div>
                <div className="text-xs font-medium text-charcoal-muted">Avg. Delivery</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-charcoal">4.9★</div>
                <div className="text-xs font-medium text-charcoal-muted">12k+ Reviews</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-charcoal">100%</div>
                <div className="text-xs font-medium text-charcoal-muted">Fresh Produce</div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <HeroBurgerStage />
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* Food Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Browse Cravings"
            title="Explore Our"
            highlight="Food Categories"
            subtitle="Pick a category below to jump straight into freshly crafted favorites made to order."
            rightSlot={
              <Button to="/menu" variant="ghost" size="sm">
                Full Menu <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {CATEGORIES.map((category, idx) => (
            <ScrollReveal key={category.id} delay={idx * 45}>
              <Link
                to={`/menu?category=${category.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-charcoal/5 bg-white p-3 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/30 hover:shadow-card-hover"
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl">
                  <FoodImage
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-charcoal transition-colors group-hover:text-brand-orange">
                  {category.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-charcoal-muted">
                  {category.countLabel}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Popular & Featured Foods */}
      <section id="featured" className="bg-cream-warm/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Most Loved"
              title="Popular &"
              highlight="Featured Dishes"
              subtitle="Signature bestsellers crafted by our culinary team and rated highest by diners across the city."
              rightSlot={
                <Button to="/menu" size="sm">
                  View All Dishes <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />
          </ScrollReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredFoods.map((food, idx) => (
              <ScrollReveal key={food.id} delay={idx * 60}>
                <FoodCard food={food} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Food Menu */}
      <section id="interactive-menu" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Order Fresh Now"
            title="Interactive"
            highlight="Food Menu"
            subtitle="Filter dishes instantly by craving and add them straight to your cart."
            align="center"
          />
        </ScrollReveal>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {HOME_MENU_TABS.map((tab) => {
            const active = menuTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMenuTab(tab.id)}
                className={`rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-glow'
                    : 'border border-charcoal/10 bg-white text-charcoal-muted hover:border-brand-orange/40 hover:text-charcoal'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={menuTab}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-fade-up"
        >
          {filteredHomeFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button
            to={menuTab === 'all' ? '/menu' : `/menu?category=${menuTab}`}
            variant="dark"
            size="lg"
          >
            Explore Full Menu ({FOODS.length} Dishes)
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Special Offers */}
      <section id="offers" className="bg-charcoal py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-brand-orange/15 p-7 sm:p-11 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-red px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-white">
                <Sparkles className="h-3.5 w-3.5" /> Limited-Time Buy 1 Get 1 Deal
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                {OFFERS[0].title}
              </h2>
              <p className="mt-3 max-w-xl text-base text-white/75">
                {OFFERS[0].description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <CountdownTimer />
                <Button onClick={() => handleOrderOffer(OFFERS[0])} size="lg">
                  {OFFERS[0].ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-card-hover">
                <FoodImage
                  src={OFFERS[0].image}
                  alt={OFFERS[0].title}
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {OFFERS.slice(1).map((offer) => (
              <div
                key={offer.id}
                className="group flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-brand-orange/50 sm:flex-row sm:items-center"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-brand-orange/20 px-3 py-1 font-display text-xs font-bold text-brand-orange">
                      {offer.discountText}
                    </span>
                    <span className="text-xs font-medium text-white/65">{offer.tag}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold">{offer.title}</h3>
                  <p className="mt-1.5 text-sm text-white/70">{offer.description}</p>
                  <div className="mt-5">
                    <Button onClick={() => handleOrderOffer(offer)} size="sm">
                      {offer.ctaLabel}
                    </Button>
                  </div>
                </div>
                <div className="h-36 w-full shrink-0 overflow-hidden rounded-2xl sm:h-36 sm:w-36">
                  <FoodImage
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Preview */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl shadow-card">
                <FoodImage
                  src={ABOUT_IMAGES[0]}
                  alt="Chef kitchen crafting fresh dishes"
                  className="aspect-[3/4] w-full"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-3xl shadow-card">
                <FoodImage
                  src={ABOUT_IMAGES[1]}
                  alt="Fresh farm ingredients plated beautifully"
                  className="aspect-[3/4] w-full"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="lg:col-span-6">
            <SectionHeading
              eyebrow={`About ${SITE.name}`}
              title="Chef-Driven Craft,"
              highlight="Delivered Fast."
              subtitle="We started with a simple obsession: delivery food should taste just as crisp, vibrant, and thoughtful as dining at the chef's counter."
            />

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-charcoal/5 bg-white p-4 shadow-sm">
                <Leaf className="h-6 w-6 text-brand-orange" />
                <h3 className="mt-2.5 font-display text-base font-bold text-charcoal">
                  Fresh Daily Sourcing
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Local greens, artisanal cheeses, and never-frozen meats prepped every morning.
                </p>
              </div>
              <div className="rounded-2xl border border-charcoal/5 bg-white p-4 shadow-sm">
                <ShieldCheck className="h-6 w-6 text-brand-orange" />
                <h3 className="mt-2.5 font-display text-base font-bold text-charcoal">
                  Heat-Lock Packaging
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Vented eco boxes keep smash burgers crispy and pizzas stone-oven hot.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button to="/about" variant="dark">
                Read Our Story <ArrowRight className="h-4 w-4" />
              </Button>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-charcoal-muted">
                <Truck className="h-4 w-4 text-brand-orange" />
                99.2% on-time satisfaction rate
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream-warm/80 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Customer Love"
              title="What Our Diners"
              highlight="Are Saying"
              subtitle="Real feedback from food lovers who order from us week after week."
              align="center"
            />
          </ScrollReveal>

          <div className="mt-10">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-charcoal/10 bg-white p-8 shadow-card sm:p-10 lg:flex-row lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
              Need Catering or Quick Help?
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-charcoal sm:text-3xl">
              Visit Our Kitchen or Reach Out Anytime
            </h2>
            <div className="mt-4 flex flex-wrap gap-6 text-sm text-charcoal-muted">
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-orange" /> {SITE.contact.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-orange" /> {SITE.contact.address}
              </span>
            </div>
          </div>

          <Button to="/contact" size="lg" className="shrink-0">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
