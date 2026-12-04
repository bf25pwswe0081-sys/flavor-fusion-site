import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-glow hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0',
  dark: 'bg-charcoal text-white shadow-card hover:bg-charcoal-soft hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-white/90 text-charcoal border border-charcoal/15 hover:border-brand-orange hover:text-brand-orange hover:-translate-y-0.5 active:translate-y-0',
  outlineLight:
    'bg-white/10 text-white border border-white/30 backdrop-blur-sm hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

