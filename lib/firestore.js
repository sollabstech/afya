import {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc,
  query, where, orderBy, limit, addDoc, serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// Products
export const getProducts = async (category = null, limitCount = 20) => {
  let q = category
    ? query(collection(db, 'products'), where('category', '==', category), limit(limitCount))
    : query(collection(db, 'products'), limit(limitCount));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getProduct = async (id) => {
  const snap = await getDoc(doc(db, 'products', id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const getTrendingProducts = async () => {
  const q = query(collection(db, 'products'), where('trending', '==', true), limit(12));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

export const getFlashSaleProducts = async () => {
  const q = query(collection(db, 'products'), where('flashSale', '==', true), limit(10));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// Cart
export const getCart = async (userId) => {
  const snap = await getDoc(doc(db, 'carts', userId));
  return snap.exists() ? snap.data().items || [] : [];
};

export const saveCart = async (userId, items) => {
  await setDoc(doc(db, 'carts', userId), { items, updatedAt: serverTimestamp() });
};

// User Profile
export const getUserProfile = async (userId) => {
  const snap = await getDoc(doc(db, 'users', userId));
  return snap.exists() ? snap.data() : null;
};

export const saveUserProfile = async (userId, data) => {
  await setDoc(doc(db, 'users', userId), { ...data, updatedAt: serverTimestamp() }, { merge: true });
};

// Orders
export const placeOrder = async (userId, orderData) => {
  const ref = await addDoc(collection(db, 'orders'), {
    ...orderData, userId, createdAt: serverTimestamp(), status: 'pending',
  });
  return ref.id;
};

export const getUserOrders = async (userId) => {
  const q = query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
};

// Wishlist
export const getWishlist = async (userId) => {
  const snap = await getDoc(doc(db, 'wishlists', userId));
  return snap.exists() ? snap.data().items || [] : [];
};

export const saveWishlist = async (userId, items) => {
  await setDoc(doc(db, 'wishlists', userId), { items, updatedAt: serverTimestamp() });
};
