/**
 * Central site configuration.
 * Change `SITE.name` or any contact/delivery fields here to rebrand the entire site.
 */
export const SITE = {
  name: 'Flavor Fusion',
  shortName: 'FF',
  tagline: 'Chef-Crafted Comfort Food, Delivered Hot in 30 Minutes.',
  description:
    'A modern culinary kitchen blending bold street-food classics with fresh farm-to-table ingredients — cooked to order and delivered fast.',
  heroHeadline: 'Delicious Food, Delivered to Your Door.',
  heroDescription:
    'Craving flame-seared smash burgers, wood-fired artisan pizza, crispy golden chicken, or silky handcrafted pasta? Taste chef-made perfection in 30 minutes or less.',
  deliveryFee: 3.99,
  freeDeliveryThreshold: 35,
  currency: '$',
  contact: {
    phone: '+1 (555) 234-8910',
    email: 'hello@flavorfusion.co',
    address: '742 Culinary Avenue, Suite 100, Austin, TX 78701',
    hours: 'Mon – Sun: 10:00 AM – 11:30 PM',
  },
  social: [
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'Twitter', href: 'https://x.com' },
    { name: 'Facebook', href: 'https://facebook.com' },
    { name: 'YouTube', href: 'https://youtube.com' },
  ],
  copyrightYear: new Date().getFullYear(),
};

