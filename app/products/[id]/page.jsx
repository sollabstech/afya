'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useLiveProducts } from '@/lib/liveProducts';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { FiStar, FiHeart, FiShoppingCart, FiTruck, FiShield, FiRotateCcw, FiMinus, FiPlus, FiArrowLeft, FiShare2 } from 'react-icons/fi';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';

function getEstimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const { products: ALL_PRODUCTS } = useLiveProducts();
  const product = ALL_PRODUCTS.find(p => p.id === id);
  const { addToCart, items, updateQty, removeFromCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { user } = useAuth();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const wishlisted = product ? isWishlisted(product.id) : false;
  const [tab, setTab] = useState('description');
  const [shareMsg, setShareMsg] = useState('');

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-6xl mb-4">😕</p>
      <h2 className="text-xl font-bold mb-2">Product not found</h2>
      <Link href="/categories" className="btn-secondary mt-4">Browse Products</Link>
    </div>
  );

  const cartItem = items.find(i => i.id === product.id);
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : null;
  const related = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);

  const handleBuyNow = () => { addToCart(product, qty); router.push('/cart'); };

  const handleWhatsAppShare = () => {
    const msg = `🛍️ Check out *${product.name}* on ÁFYA!\n💰 Only ₹${product.price}${discount ? ` (${discount}% OFF)` : ''}\n\nShop now: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, text: `Check out ${product.name} for ₹${product.price}`, url: window.location.href });
    } else {
      handleWhatsAppShare();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-mid mb-6">
        <button onClick={() => router.back()} className="flex items-center gap-1 hover:text-secondary transition-colors">
          <FiArrowLeft size={14} /> Back
        </button>
        <span>/</span>
        <Link href="/categories" className="hover:text-secondary">Categories</Link>
        <span>/</span>
        <Link href={`/categories?cat=${product.category}`} className="hover:text-secondary capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-dark font-medium line-clamp-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="card p-6 flex items-center justify-center min-h-[300px] md:min-h-[450px] relative">
          {discount && <span className="absolute top-4 left-4 badge bg-green-500 text-white text-sm px-3 py-1">{discount}% OFF</span>}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button onClick={() => toggleWishlist(product)} className={`w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center transition-colors ${wishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}>
              <FiHeart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
            <button onClick={handleNativeShare} className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-500 hover:text-green-600 transition-colors">
              <FiShare2 size={18} />
            </button>
          </div>
          {product.image ? (
            <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="text-[180px] md:text-[220px] leading-none select-none">{product.emoji || '📦'}</div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.brand && <p className="text-secondary font-semibold text-sm mb-1">{product.brand}</p>}
          <h1 className="text-2xl md:text-3xl font-bold text-dark mb-2">{product.name}</h1>
          {product.weight && <p className="text-gray-mid text-sm mb-3">{product.weight}</p>}

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {product.rating} <FiStar size={12} fill="white" />
              </span>
              <span className="text-gray-mid text-sm">{product.reviews?.toLocaleString()} ratings</span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-end gap-3 mb-4 p-4 bg-yellow-50 rounded-xl">
            <span className="text-3xl font-extrabold text-dark">₹{product.price}</span>
            {product.originalPrice && (
              <>
                <span className="text-gray-mid text-lg line-through mb-1">₹{product.originalPrice}</span>
                <span className="text-green-600 font-bold text-lg mb-1">{discount}% off</span>
              </>
            )}
          </div>

          {/* Estimated Delivery */}
          <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-4">
            <FiTruck className="text-secondary flex-shrink-0" size={18} />
            <div>
              <p className="text-sm font-semibold text-dark">Estimated Delivery: <span className="text-secondary">{getEstimatedDelivery()}</span></p>
              <p className="text-xs text-gray-mid">Free delivery on orders above ₹499</p>
            </div>
          </div>

          {/* WhatsApp Share */}
          <button onClick={handleWhatsAppShare} className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-xl mb-4 transition-colors">
            <span className="text-lg">📲</span> Share on WhatsApp
          </button>

          {/* Qty selector */}
          <div className="flex items-center gap-4 mb-5">
            <span className="font-semibold text-dark">Quantity:</span>
            <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-soft transition-colors"><FiMinus size={16} /></button>
              <span className="px-4 font-bold text-lg">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 hover:bg-gray-soft transition-colors"><FiPlus size={16} /></button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button onClick={() => addToCart(product, qty)} className="flex-1 btn-outline flex items-center justify-center gap-2 py-3">
              <FiShoppingCart size={18} /> Add to Cart
            </button>
            <button onClick={handleBuyNow} className="flex-1 btn-primary flex items-center justify-center gap-2 py-3">
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { icon: FiTruck, text: 'Free Delivery', sub: 'Above ₹499' },
              { icon: FiShield, text: '100% Genuine', sub: 'Verified products' },
              { icon: FiRotateCcw, text: 'Easy Returns', sub: '7-day policy' },
            ].map(({ icon: Icon, text, sub }) => (
              <div key={text} className="bg-gray-soft rounded-xl p-3">
                <Icon size={20} className="text-secondary mx-auto mb-1" />
                <p className="text-xs font-semibold text-dark">{text}</p>
                <p className="text-[10px] text-gray-mid">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="card mb-12">
        <div className="flex border-b border-gray-100">
          {['description', 'reviews'].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`px-6 py-3 font-semibold capitalize text-sm transition-colors ${tab === t ? 'text-secondary border-b-2 border-secondary' : 'text-gray-mid hover:text-dark'}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="p-6">
          {tab === 'description' && (
            <div className="text-gray-600 space-y-2 text-sm">
              <p>High-quality {product.name} from {product.brand || 'top brand'}. Perfect for everyday use with guaranteed satisfaction.</p>
              {product.weight && <p><strong>Net Weight:</strong> {product.weight}</p>}
              <p><strong>Category:</strong> <span className="capitalize">{product.category}</span></p>
              {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
              <p><strong>Sold by:</strong> ÁFYA Home Needs</p>
            </div>
          )}
          {tab === 'reviews' && (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-center">
                  <p className="text-5xl font-extrabold text-dark">{product.rating}</p>
                  <div className="flex gap-0.5 justify-center my-1">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} size={14} className={s <= Math.round(product.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-mid">{product.reviews} reviews</p>
                </div>
              </div>
              <p className="text-sm text-gray-mid text-center">Be the first to write a review after your purchase!</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="section-title mb-6">Similar Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
