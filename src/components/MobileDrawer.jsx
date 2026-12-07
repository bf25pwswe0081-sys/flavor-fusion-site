import { Link } from 'react-router-dom';
import { LogOut, X, ShoppingBag, User } from 'lucide-react';
import { SITE } from '../config/site';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function MobileDrawer({
  open,
  onClose,
  navLinks,
  cartCount,
  onOpenAuth,
}) {
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="fixed right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col bg-white p-6 shadow-card-hover">
        <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
          <span className="font-display text-lg font-bold text-charcoal">
            {SITE.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-full p-2 text-charcoal-muted transition hover:bg-cream-warm hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 flex flex-col gap-1.5">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={onClose}
              className="rounded-2xl px-4 py-3 font-display text-base font-medium text-charcoal transition hover:bg-cream-warm hover:text-brand-orange"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-3 border-t border-charcoal/10 pt-5">
          <Link
            to="/cart"
            onClick={onClose}
            className="flex w-full items-center justify-between rounded-2xl bg-cream-warm px-4 py-3 font-display text-sm font-semibold text-charcoal"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-brand-orange" /> Your Cart
            </span>
            <span className="rounded-full bg-brand-orange px-2.5 py-0.5 text-xs text-white">
              {cartCount}
            </span>
          </Link>

          {user ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2.5 rounded-2xl border border-brand-orange/30 bg-cream-warm px-4 py-2.5 text-sm font-semibold text-charcoal">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-orange font-display text-xs font-bold text-charcoal">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="truncate font-display">{user.name}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  showToast('Signed out successfully');
                  onClose();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 font-display text-sm font-semibold text-white transition hover:opacity-90"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-3 font-display text-sm font-semibold text-white transition hover:bg-brand-orange hover:text-charcoal"
            >
              <User className="h-4 w-4" />
              Login / Sign Up
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}

