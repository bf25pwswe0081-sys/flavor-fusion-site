import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SITE } from '../config/site';

const STORAGE_KEY = 'ff_cart_v1';
const CartContext = createContext(null);

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && item.id && Number(item.quantity) > 0)
      : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadInitialCart);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const addItem = useCallback((food, quantity = 1) => {
    const qtyToAdd = Math.max(1, Math.min(20, Number(quantity) || 1));
    setItems((prev) => {
      const existing = prev.find((i) => i.id === food.id);
      if (existing) {
        return prev.map((i) =>
          i.id === food.id ? { ...i, quantity: Math.min(20, i.quantity + qtyToAdd) } : i
        );
      }
      return [
        ...prev,
        {
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image,
          category: food.category,
          quantity: qtyToAdd,
        },
      ];
    });
    setPulseKey((k) => k + 1);
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: Math.min(20, qty) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const summary = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const isFreeDelivery = items.length === 0 || subtotal >= SITE.freeDeliveryThreshold;
    const deliveryFee = items.length === 0 ? 0 : isFreeDelivery ? 0 : SITE.deliveryFee;
    const total = subtotal + deliveryFee;
    const amountForFreeDelivery = Math.max(0, SITE.freeDeliveryThreshold - subtotal);

    return {
      totalCount,
      subtotal,
      deliveryFee,
      total,
      isFreeDelivery,
      amountForFreeDelivery,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        pulseKey,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        ...summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

