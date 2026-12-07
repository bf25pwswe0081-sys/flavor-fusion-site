import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Flame, LogOut, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { SITE } from '../config/site';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useScrolled } from '../hooks/useScrolled';
import SearchOverlay from './SearchOverlay';
import AuthModal from './AuthModal';
import MobileDrawer from './MobileDrawer';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalCount, pulseKey } = useCart();
  const { showToast } = useToast();
  const scrolled = useScrolled(16);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-charcoal/10 bg-white/90 shadow-sm backdrop-blur-lg'
            : 'bg-cream/85 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange to-brand-red text-white shadow-glow transition-transform duration-300 group-hover:rotate-6">
              <Flame className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-charcoal">
              {SITE.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isHash = item.to.includes('#');
              if (isHash) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="relative font-display text-sm font-medium text-charcoal-muted transition-colors hover:text-brand-orange"
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative font-display text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-brand-orange after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-brand-orange'
                        : 'text-charcoal-muted hover:text-brand-orange'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal transition hover:border-brand-orange hover:text-brand-orange"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              to="/cart"
              aria-label={`Shopping cart with ${totalCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal transition hover:border-brand-orange hover:text-brand-orange"
            >
              <ShoppingBag className="h-4 w-4" />
              {totalCount > 0 && (
                <span
                  key={pulseKey}
                  className="animate-badge-pulse absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-red px-1 font-display text-[11px] font-bold text-white shadow-sm"
                >
                  {totalCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="hidden items-center gap-2 sm:inline-flex">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-cream-warm px-3.5 py-1.5 text-xs font-semibold text-charcoal">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-orange font-display text-[11px] font-bold text-charcoal">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[110px] truncate font-display">
                    {user.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    showToast('Signed out successfully');
                  }}
                  aria-label="Logout"
                  className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-brand-red"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="hidden items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-brand-orange hover:text-charcoal hover:shadow-glow sm:inline-flex"
              >
                <User className="h-4 w-4" />
                Login / Sign Up
              </button>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open mobile menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-charcoal transition hover:border-brand-orange lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navLinks={NAV_LINKS}
        cartCount={totalCount}
        onOpenAuth={() => setAuthOpen(true)}
      />
    </>
  );
}

