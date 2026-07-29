'use client';
import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { MOCK_PRODUCTS, NEW_ARRIVALS } from './mockData';

const CATEGORIES = ['toys', 'foods', 'appliances', 'supermarket'];
const FALLBACK = [...MOCK_PRODUCTS, ...NEW_ARRIVALS];

function mapDummyProduct(p, index) {
  const category = CATEGORIES[index % CATEGORIES.length];
  const price = Math.round(p.price * 80);
  const originalPrice = Math.round(price * (1 + (p.discountPercentage || 12) / 100));
  return {
    id: `live-${p.id}`,
    name: p.title,
    category,
    brand: p.brand || p.category,
    price,
    originalPrice,
    rating: Math.round((p.rating || 4) * 10) / 10,
    reviews: Math.round((p.rating || 4) * 47),
    image: p.thumbnail,
    images: p.images && p.images.length ? p.images : [p.thumbnail],
    description: p.description,
    stock: p.stock,
    trending: index % 3 === 0,
    flashSale: index % 4 === 0,
    isNew: index % 5 === 0,
  };
}

let cachedProducts = null;
let inflightPromise = null;

async function fetchFirestoreProducts() {
  const snap = await getDocs(collection(db, 'products'));
  if (snap.empty) return null;
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

async function fetchDummyProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=80');
  if (!res.ok) throw new Error('Bad response');
  const data = await res.json();
  return (data.products || []).map(mapDummyProduct);
}

function fetchProducts() {
  if (cachedProducts) return Promise.resolve(cachedProducts);
  if (inflightPromise) return inflightPromise;

  inflightPromise = Promise.allSettled([
    fetchFirestoreProducts(),
    fetchDummyProducts(),
  ]).then(([fsResult, dummyResult]) => {
    const fsProducts = fsResult.status === 'fulfilled' ? (fsResult.value || []) : [];
    const dummyProducts = dummyResult.status === 'fulfilled' ? (dummyResult.value || []) : [];
    // Firestore products first; dummyjson fills in the rest (IDs never overlap)
    const fsIds = new Set(fsProducts.map(p => p.id));
    const merged = [...fsProducts, ...dummyProducts.filter(p => !fsIds.has(p.id))];
    cachedProducts = merged.length > 0 ? merged : FALLBACK;
    return cachedProducts;
  }).catch(() => {
    cachedProducts = FALLBACK;
    return cachedProducts;
  });

  return inflightPromise;
}

export function invalidateProductCache() {
  cachedProducts = null;
  inflightPromise = null;
}

export function useLiveProducts() {
  const [products, setProducts] = useState(cachedProducts || FALLBACK);
  const [loading, setLoading] = useState(!cachedProducts);

  useEffect(() => {
    let active = true;
    fetchProducts().then(list => {
      if (active) {
        setProducts(list);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  return { products, loading };
}
