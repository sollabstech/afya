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
      getCart(user.uid).then(setItems).finally(() => setLoading(false));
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
