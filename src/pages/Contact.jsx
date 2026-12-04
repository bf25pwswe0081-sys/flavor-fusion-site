import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2, Instagram, Twitter, Facebook } from 'lucide-react';
import { SITE } from '../config/site';
import { useToast } from '../context/ToastContext';
import { validateContact } from '../utils/validation';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';

export default function Contact() {
  const { showToast } = useToast();
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContact(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSent(true);
    setValues({ name: '', email: '', subject: '', message: '' });
    showToast(`Message sent! Our ${SITE.name} team will reply shortly.`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Get in Touch"
        title="We Would Love to"
        highlight="Hear From You"
        subtitle="Questions about an order, catering for your team, or feedback on a dish? Drop us a line."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Info + Map */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card">
            <h2 className="font-display text-lg font-bold text-charcoal">Contact Details</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-charcoal">Phone</div>
                  <div className="text-charcoal-muted">{SITE.contact.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-charcoal">Email</div>
                  <div className="text-charcoal-muted">{SITE.contact.email}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-charcoal">Flagship Kitchen</div>
                  <div className="text-charcoal-muted">{SITE.contact.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-orange/10 text-brand-orange">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-charcoal">Opening Hours</div>
                  <div className="text-charcoal-muted">{SITE.contact.hours}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-charcoal/10 pt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                Follow Us:
              </span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-warm text-charcoal transition hover:bg-brand-orange hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-warm text-charcoal transition hover:bg-brand-orange hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-warm text-charcoal transition hover:bg-brand-orange hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Location Map Section */}
          <div className="overflow-hidden rounded-3xl border border-charcoal/5 bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-charcoal/10 px-5 py-3.5">
              <span className="font-display text-sm font-bold text-charcoal">
                Downtown Austin Kitchen
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Open Now
              </span>
            </div>
            <div className="relative h-64 w-full bg-cream-warm">
              <iframe
                title={`${SITE.name} Location Map`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-97.7520%2C30.2620%2C-97.7340%2C30.2730&layer=mapnik"
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-card sm:p-9">
            <h2 className="font-display text-2xl font-bold text-charcoal">Send Us a Message</h2>
            <p className="mt-1.5 text-sm text-charcoal-muted">
              Our hospitality team typically replies within 2 hours.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <h3 className="mt-3 font-display text-lg font-bold text-charcoal">
                  Thanks for reaching out!
                </h3>
                <p className="mt-1 text-sm text-charcoal-muted">
                  Your message is with our team. Need another message?
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 text-sm font-semibold text-brand-orange hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={values.name}
                      onChange={handleChange('name')}
                      placeholder="Taylor Reed"
                      className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                        errors.name
                          ? 'border-brand-red'
                          : 'border-charcoal/15 focus:border-brand-orange'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-brand-red">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={values.email}
                      onChange={handleChange('email')}
                      placeholder="taylor@example.com"
                      className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                        errors.email
                          ? 'border-brand-red'
                          : 'border-charcoal/15 focus:border-brand-orange'
                      }`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-brand-red">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={values.subject}
                    onChange={handleChange('subject')}
                    placeholder="Catering inquiry / Order question"
                    className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                      errors.subject
                        ? 'border-brand-red'
                        : 'border-charcoal/15 focus:border-brand-orange'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-brand-red">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    value={values.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us how we can help..."
                    className={`w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-charcoal focus:outline-none ${
                      errors.message
                        ? 'border-brand-red'
                        : 'border-charcoal/15 focus:border-brand-orange'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-brand-red">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" size="lg">
                  <Send className="h-4 w-4" /> Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
