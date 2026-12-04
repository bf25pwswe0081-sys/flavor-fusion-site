const ITEMS = [
  '30-Minute Express Delivery',
  '100% Farm-Fresh Ingredients',
  'Stone-Baked Sourdough Pizza',
  'Dry-Aged Smash Burgers',
  'Cash on Delivery Available',
  'Free Delivery Over $35',
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-charcoal py-3 text-white">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
          </div>
        ))}
      </div>
    </div>
  );
}

