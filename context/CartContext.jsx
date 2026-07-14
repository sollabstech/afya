'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getCart, saveCart } from '@/lib/firestore';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      // Read any guest cart from localStorage before fetching Firestore
      const localRaw = localStorage.getItem('ayfa_cart');
      const guestItems = localRaw ? JSON.parse(localRaw) : [];

      getCart(user.uid).then(firestoreItems => {
        if (guestItems.length === 0) {
          // No guest items — just use whatever is in Firestore
          setItems(firestoreItems);
        } else {
          // Merge: start from Firestore, fold in guest items
          const merged = [...firestoreItems];
          for (const g of guestItems) {
            const existing = merged.find(i => i.id === g.id);
            if (existing) {
              existing.qty += g.qty;
            } else {
              merged.push(g);
            }
          }
          setItems(merged);
          saveCart(user.uid, merged);
          localStorage.removeItem('ayfa_cart');
        }
      }).finally(() => setLoading(false));
    } else {
      const local = localStorage.getItem('ayfa_cart');
      setItems(local ? JSON.parse(local) : []);
    }
  }, [user]);

  const persist = (newItems) => {
    setItems(newItems);
    if (user) {
      saveCart(user.uid, newItems);
    } else {
      localStorage.setItem('ayfa_cart', JSON.stringify(newItems));
    }
  };

  const addToCart = (product, qty = 1) => {
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      persist(items.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i));
    } else {
      persist([...items, { ...product, qty }]);
    }
  };

  const removeFromCart = (productId) => persist(items.filter(i => i.id !== productId));

  const updateQty = (productId, qty) => {
    if (qty <= 0) return removeFromCart(productId);
    persist(items.map(i => i.id === productId ? { ...i, qty } : i));
  };

  const clearCart = () => persist([]);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, loading, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
