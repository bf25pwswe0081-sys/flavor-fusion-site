import { useEffect, useState } from 'react';

const STORAGE_KEY = 'ff_offer_deadline_v1';
const OFFER_DURATION_MS = 14 * 60 * 60 * 1000 + 38 * 60 * 1000;

function getOrCreateTargetTime() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    if (saved && saved > Date.now() + 60_000) {
      return saved;
    }
    const next = Date.now() + OFFER_DURATION_MS;
    localStorage.setItem(STORAGE_KEY, String(next));
    return next;
  } catch {
    return Date.now() + OFFER_DURATION_MS;
  }
}

export function useCountdown() {
  const [target, setTarget] = useState(() => getOrCreateTargetTime());
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      const current = Date.now();
      if (current >= target) {
        const refreshed = current + OFFER_DURATION_MS;
        try {
          localStorage.setItem(STORAGE_KEY, String(refreshed));
        } catch {
          // ignore storage failure
        }
        setTarget(refreshed);
      }
      setNow(current);
    }, 1000);
    return () => clearInterval(timer);
  }, [target]);

  const diff = Math.max(0, target - now);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { hours, minutes, seconds, expired: diff <= 0 };
}
