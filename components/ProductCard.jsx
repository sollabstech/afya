'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiStar, FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }) {
  const { addToCart, items, updateQty, removeFromCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [wishlisted, setWishlisted] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  const cartItem = items.find(i => i.id === product.id);
  const qty = cartItem?.qty || 0;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!user) { router.push('/login'); return; }
    setWishlisted(w => !w);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  const handleInc = (e) => { e.preventDefault(); updateQty(product.id, qty + 1); };
  const handleDec = (e) => { e.preventDefault(); qty > 1 ? updateQty(product.id, qty - 1) : removeFromCart(product.id); };

  return (
    <Link href={`/products/${product.id}`} className="block">
    <motion.div
      className="card group flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
    >
      {/* Image */}
      <div className="relative bg-gray-soft aspect-square overflow-hidden">
        {product.image && !imgErr ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgErr(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {product.emoji || '📦'}
          </div>
        )}
        {discount && (
          <span className="absolute top-2 left-2 badge bg-green-500 text-white">{discount}% OFF</span>
        )}
        {product.flashSale && (
          <span className="absolute top-2 right-8 badge bg-red-500 text-white">⚡ Sale</span>
        )}
        <button
          onClick={handleWishlist}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center transition-colors ${wishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
        >
          <FiHeart size={14} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-gray-mid mb-0.5">{product.brand || product.category}</p>
        <h3 className="text-sm font-semibold text-dark line-clamp-2 mb-1 flex-1">{product.name}</h3>
        {product.weight && <p className="text-xs text-gray-mid mb-1">{product.weight}</p>}

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <span className="flex items-center gap-0.5 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded">
              {product.rating} <FiStar size={10} fill="white" />
            </span>
            <span className="text-xs text-gray-mid">({product.reviews || 0})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-bold text-dark text-base">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-xs text-gray-mid line-through">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Add to cart */}
        <AnimatePresence mode="wait" initial={false}>
          {qty === 0 ? (
            <motion.button
              key="add"
              onClick={handleAdd}
              whileTap={{ scale: 0.92 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="w-full flex items-center justify-center gap-1.5 border-2 border-primary text-dark text-sm font-semibold py-1.5 rounded-lg hover:bg-primary transition-colors"
            >
              <FiShoppingCart size={14} />
              Add
            </motion.button>
          ) : (
            <motion.div
              key="stepper"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-between border-2 border-primary rounded-lg overflow-hidden"
            >
              <motion.button whileTap={{ scale: 0.85 }} onClick={handleDec} className="px-3 py-1.5 bg-primary hover:bg-primary-dark transition-colors font-bold">
                <FiMinus size={14} />
              </motion.button>
              <motion.span key={qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-bold text-sm flex-1 text-center">{qty}</motion.span>
              <motion.button whileTap={{ scale: 0.85 }} onClick={handleInc} className="px-3 py-1.5 bg-primary hover:bg-primary-dark transition-colors font-bold">
                <FiPlus size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
    </Link>
  );
}
