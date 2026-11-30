import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products.js';

const storageKey = 'nurr-parfum-cart-v1';
const CartContext = createContext(null);

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((item) => item && typeof item.id === 'string' && typeof item.volume === 'string' && Number.isInteger(item.quantity) && item.quantity > 0);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(readCart);
  const [open, setOpen] = useState(false);

  const items = useMemo(() => entries.flatMap((entry) => {
    const product = products.find((candidate) => candidate.id === entry.id);
    const unitPrice = product?.pricesByVolume[entry.volume];
    return product && Number.isFinite(unitPrice) ? [{ ...entry, product, unitPrice }] : [];
  }), [entries]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items.map(({ id, volume, quantity }) => ({ id, volume, quantity }))));
    } catch {
      // The cart remains available for this session if storage is disabled.
    }
  }, [items]);

  const addItem = (product, volume) => {
    if (!Number.isFinite(product?.pricesByVolume[volume])) return;
    setEntries((current) => {
      const exists = current.some((item) => item.id === product.id && item.volume === volume);
      return exists
        ? current.map((item) => item.id === product.id && item.volume === volume ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { id: product.id, volume, quantity: 1 }];
    });
    setOpen(true);
  };

  const setQuantity = (id, volume, quantity) => setEntries((current) => current
    .map((item) => item.id === id && item.volume === volume ? { ...item, quantity } : item)
    .filter((item) => item.quantity > 0));
  const removeItem = (id, volume) => setEntries((current) => current.filter((item) => item.id !== id || item.volume !== volume));
  const clearCart = () => setEntries([]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

  return <CartContext.Provider value={{ items, count, total, open, setOpen, addItem, setQuantity, removeItem, clearCart }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
