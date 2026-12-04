export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  rightSlot,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-orange/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {eyebrow}
          </span>
        )}
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {title}{' '}
          {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}

