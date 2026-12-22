import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { buildCartItemKey } from '../utils/format';

const CartContext = createContext(null);
const STORAGE_KEY = 'homefoods_enquiry_cart_v1';

function readInitialCart() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addItem = useCallback(
    ({ product, variant, packSize, quantity = 1 }) => {
      if (!product || !packSize) return;
      const safeQty = Math.max(1, Math.min(99, Number(quantity) || 1));
      const key = buildCartItemKey(product.id, variant, packSize.label);

      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.key === key);
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex
              ? { ...entry, quantity: Math.min(99, entry.quantity + safeQty) }
              : entry
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            teluguName: product.teluguName || '',
            image: product.image,
            category: product.category,
            variant,
            packLabel: packSize.label,
            samplePrice: packSize.samplePrice,
            quantity: safeQty,
          },
        ];
      });

      showToast(`Added ${safeQty} × ${product.name} (${packSize.label}) to enquiry list`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (Number.isNaN(qty) || qty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(99, qty) } : item
      )
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const summary = useMemo(() => {
    const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.samplePrice * item.quantity, 0);
    return { totalCount, subtotal };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      totalCount: summary.totalCount,
      subtotal: summary.subtotal,
      isDrawerOpen,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      dismissToast: () => setToast(null),
    }),
    [items, summary, isDrawerOpen, toast, addItem, updateQuantity, removeItem, clearCart, openDrawer, closeDrawer]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
