'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { getWishlist, saveWishlist } from '@/lib/firestore';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (user) {
      const localRaw = localStorage.getItem('ayfa_wishlist');
      const guestItems = localRaw ? JSON.parse(localRaw) : [];

      getWishlist(user.uid).then(firestoreItems => {
        if (guestItems.length === 0) {
          setItems(firestoreItems);
        } else {
          // Merge guest wishlist into Firestore wishlist (no duplicates)
          const ids = new Set(firestoreItems.map(i => i.id));
          const merged = [...firestoreItems, ...guestItems.filter(i => !ids.has(i.id))];
          setItems(merged);
          saveWishlist(user.uid, merged);
          localStorage.removeItem('ayfa_wishlist');
        }
      });
    } else {
      const local = localStorage.getItem('ayfa_wishlist');
      setItems(local ? JSON.parse(local) : []);
    }
  }, [user]);

  const persist = (newItems) => {
    setItems(newItems);
    if (user) {
      saveWishlist(user.uid, newItems);
    } else {
      localStorage.setItem('ayfa_wishlist', JSON.stringify(newItems));
    }
  };

  const toggleWishlist = (product) => {
    const exists = items.find(i => i.id === product.id);
    if (exists) {
      persist(items.filter(i => i.id !== product.id));
    } else {
      persist([...items, { id: product.id, name: product.name, price: product.price, image: product.image, category: product.category }]);
    }
  };

  const isWishlisted = (productId) => items.some(i => i.id === productId);

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
