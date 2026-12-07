import { useEffect, useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { SITE } from '../config/site';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/validation';
import Button from './Button';

export default function AuthModal({ open, onClose }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signup' && form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    login({ name: mode === 'signup' ? form.name : '', email: form.email });
    showToast(
      mode === 'login'
        ? `Welcome back to ${SITE.name}!`
        : `Account created! Welcome to ${SITE.name}.`
    );
    setForm({ name: '', email: '', password: '' });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/55 px-4 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Account access"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-charcoal/10 bg-white p-7 shadow-card-hover"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange/10 px-3 py-1 text-xs font-semibold text-brand-orange">
              <Sparkles className="h-3.5 w-3.5" /> {SITE.name} Club
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-charcoal">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h3>
            <p className="mt-1 text-sm text-charcoal-muted">
              {mode === 'login'
                ? 'Sign in for faster checkout and saved favorites.'
                : 'Join for member-only BOGO drops & free delivery perks.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-charcoal-muted transition hover:bg-cream-warm hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 rounded-full bg-cream-warm p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-full py-2 font-display text-sm font-semibold transition ${
              mode === 'login' ? 'bg-white text-charcoal shadow-sm' : 'text-charcoal-muted'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`rounded-full py-2 font-display text-sm font-semibold transition ${
              mode === 'signup' ? 'bg-white text-charcoal shadow-sm' : 'text-charcoal-muted'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                Full Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Alex Morgan"
                className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-3 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="alex@example.com"
              className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-3 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-charcoal/15 bg-cream px-4 py-3 text-sm text-charcoal focus:border-brand-orange focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-brand-red">{error}</p>}

          <Button type="submit" className="w-full">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>
      </div>
    </div>
  );
}

