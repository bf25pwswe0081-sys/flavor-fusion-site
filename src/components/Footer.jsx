import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Mail, MapPin, Phone, Send, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import { SITE } from '../config/site';
import { useToast } from '../context/ToastContext';
import { isValidEmail } from '../utils/validation';

const SOCIAL_ICONS = {
  Instagram,
  Twitter,
  Facebook,
  YouTube: Youtube,
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setEmail('');
    showToast(`Subscribed! Weekly deals from ${SITE.name} are on the way.`);
  };

  return (
    <footer className="border-t border-white/10 bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange to-brand-red text-white shadow-glow">
                <Flame className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight">
                {SITE.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {SITE.description}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SITE.social.map((item) => {
                const Icon = SOCIAL_ICONS[item.name] || Instagram;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/" className="transition hover:text-brand-orange">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="transition hover:text-brand-orange">
                  Explore Menu
                </Link>
              </li>
              <li>
                <Link to="/#categories" className="transition hover:text-brand-orange">
                  Food Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-brand-orange">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-brand-orange">
                  Contact &amp; Locations
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
                <span>{SITE.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-orange" />
                <span>{SITE.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-orange" />
                <span>{SITE.contact.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-white/70">
              Get flash BOGO alerts, chef specials, and 15% off your first order.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex overflow-hidden rounded-full border border-white/15 bg-white/10 p-1 focus-within:border-brand-orange">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email"
                  aria-label="Email for newsletter"
                  className="w-full bg-transparent px-3.5 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white transition hover:bg-brand-red"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              {error && <p className="mt-2 text-xs text-brand-red">{error}</p>}
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row">
          <p>
            © {SITE.copyrightYear} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-white">
              Quality Promise
            </Link>
            <Link to="/contact" className="hover:text-white">
              Support
            </Link>
            <Link to="/menu" className="hover:text-white">
              Order Online
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

