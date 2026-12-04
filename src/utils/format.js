import { SITE } from '../config/site';

export function formatPrice(amount) {
  const num = Number(amount) || 0;
  return `${SITE.currency}${num.toFixed(2)}`;
}

export function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function padTwo(num) {
  return String(Math.max(0, Math.floor(num))).padStart(2, '0');
}
