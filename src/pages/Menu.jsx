import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { MENU_FILTERS } from '../data/categories';
import { FOODS } from '../data/foods';
import FoodCard from '../components/FoodCard';
import SectionHeading from '../components/SectionHeading';

export default function Menu() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [activeCategory, setActiveCategory] = useState(
    MENU_FILTERS.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'all';
    const paramQ = searchParams.get('q') || '';
    setActiveCategory(MENU_FILTERS.some((c) => c.id === paramCat) ? paramCat : 'all');
    setQuery(paramQ);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next, { replace: true });
  };

  const filteredFoods = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = FOODS.filter((food) => {
      const catMatch = activeCategory === 'all' || food.category === activeCategory;
      const queryMatch =
        !q ||
        food.name.toLowerCase().includes(q) ||
        food.shortDesc.toLowerCase().includes(q) ||
        food.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, query, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Full Kitchen Menu"
        title="Crafted Fresh,"
        highlight="Ready to Order"
        subtitle="Filter by category, search your favorites, or sort by rating and price."
      />

      {/* Search & Sort Controls */}
      <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-charcoal/5 bg-white p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search burgers, burrata pizza, chicken, lava cake..."
            className="w-full rounded-full border border-charcoal/10 bg-cream py-2.5 pl-11 pr-10 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-charcoal-muted hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-brand-orange" />
          <label htmlFor="menu-sort" className="text-xs font-semibold text-charcoal-muted">
            Sort:
          </label>
          <select
            id="menu-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-full border border-charcoal/10 bg-cream px-4 py-2 text-sm font-medium text-charcoal focus:border-brand-orange focus:outline-none"
          >
            <option value="featured">Recommended</option>
            <option value="rating">Top Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="no-scrollbar mt-6 flex items-center gap-2.5 overflow-x-auto pb-2">
        {MENU_FILTERS.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-glow'
                  : 'border border-charcoal/10 bg-white text-charcoal-muted hover:border-brand-orange/40 hover:text-charcoal'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 text-xs font-medium text-charcoal-muted">
        Showing {filteredFoods.length} {filteredFoods.length === 1 ? 'dish' : 'dishes'}
      </div>

      {filteredFoods.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-charcoal/10 bg-white p-12 text-center shadow-card">
          <h3 className="font-display text-xl font-bold text-charcoal">No dishes found</h3>
          <p className="mt-2 text-sm text-charcoal-muted">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('all');
            }}
            className="mt-5 rounded-full bg-charcoal px-6 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-brand-orange"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          key={`${activeCategory}-${sortBy}-${query}`}
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-up"
        >
          {filteredFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
}
