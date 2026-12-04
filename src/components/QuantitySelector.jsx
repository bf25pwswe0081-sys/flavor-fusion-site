import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 20,
  size = 'md',
}) {
  const btnSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  const textSize = size === 'sm' ? 'w-7 text-sm' : 'w-9 text-base';

  return (
    <div className="inline-flex items-center rounded-full border border-charcoal/10 bg-cream-warm p-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex ${btnSize} items-center justify-center rounded-full text-charcoal transition hover:bg-white hover:text-brand-orange disabled:opacity-40 disabled:pointer-events-none`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={`text-center font-display font-semibold text-charcoal ${textSize}`}>
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex ${btnSize} items-center justify-center rounded-full text-charcoal transition hover:bg-white hover:text-brand-orange disabled:opacity-40 disabled:pointer-events-none`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

