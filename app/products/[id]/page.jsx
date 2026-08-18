'use client';
import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useLiveProducts } from '@/lib/liveProducts';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import {
  FiStar, FiHeart, FiShoppingCart, FiTruck, FiShield, FiRotateCcw,
  FiMinus, FiPlus, FiArrowLeft, FiShare2, FiCheck,
} from 'react-icons/fi';
import ProductCard from '@/components/ProductCard';
import CategoryProductInfo from '@/components/CategoryProductInfo';
import Link from 'next/link';
import { useWishlist } from '@/context/WishlistContext';

function getEstimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
}

export default function ProductDetailPage() {
  const { id }           = useParams();
  const { products: ALL_PRODUCTS } = useLiveProducts();
  const product          = ALL_PRODUCTS.find(p => p.id === id);
  const { addToCart, items } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { user }         = useAuth();
  const router           = useRouter();

  const [qty, setQty]               = useState(1);
  const [tab, setTab]               = useState('description');
  const [selectedVariation, setSelectedVariation] = useState(null);
  const [selectedAttrs, setSelectedAttrs]         = useState({});
  const [addedMsg, setAddedMsg]     = useState(false);

  const wishlisted = product ? isWishlisted(product.id) : false;

  // ── Variation logic ────────────────────────────────────────
  const isVariable = product?.productType === 'variable' && (product?.variations || []).length > 0;

  // Unique values per attribute across all variations
  const variantAttrs = useMemo(() => {
    if (!isVariable) return [];
    const map = {};
    (product.variations || []).forEach(v => {
      Object.entries(v.attributes || {}).forEach(([k, val]) => {
        if (!map[k]) map[k] = new Set();
        map[k].add(val);
      });
    });
    return Object.entries(map).map(([name, vals]) => ({ name, values: [...vals] }));
  }, [isVariable, product]);

  // Find variation that matches selected attrs
  const matchedVariation = useMemo(() => {
    if (!isVariable || Object.keys(selectedAttrs).length === 0) return null;
    return (product.variations || []).find(v =>
      Object.entries(selectedAttrs).every(([k, val]) => v.attributes?.[k] === val)
    ) || null;
  }, [isVariable, product, selectedAttrs]);

  const effectiveProduct = matchedVariation
    ? { ...product, price: matchedVariation.price || product.price, stock: matchedVariation.stock ?? product.stock, image: matchedVariation.image || product.image, sku: matchedVariation.sku || product.sku }
    : product;

  const handleAttrSelect = (name, val) => {
    setSelectedAttrs(prev => ({ ...prev, [name]: val }));
    setSelectedVariation(null);
  };

  // ──────────────────────────────────────────────────────────
  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <p className="text-6xl mb-4">😕</p>
      <h2 className="text-xl font-bold mb-2">Product not found</h2>
      <Link href="/categories" className="btn-secondary mt-4">Browse Products</Link>
    </div>
  );

  const discount = effectiveProduct.originalPrice
    ? Math.round(((effectiveProduct.originalPrice - effectiveProduct.price) / effectiveProduct.originalPrice) * 100)
    : null;

  const related = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 6);

  const handleAddToCart = () => {
    addToCart({ ...effectiveProduct, id: product.id }, qty);
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({ ...effectiveProduct, id: product.id }, qty);
    router.push('/cart');
  };

  const handleWhatsAppShare = () => {
    const msg = `🛍️ Check out *${product.name}* on ÁFYA!\n💰 Only ₹${effectiveProduct.price}${discount ? ` (${discount}% OFF)` : ''}\n\nShop now: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: product.name, text: `Check out ${product.name} for ₹${effectiveProduct.price}`, url: window.location.href });
    } else {
      handleWhatsAppShare();
    }
  };

  // Determine if product info tab has content
  const hasProductInfo = (product.customFields || []).length > 0 || (product.attributes || []).length > 0;

  const tabList = [
    { id: 'description', label: 'Description' },
    ...(hasProductInfo ? [{ id: 'info', label: 'Product Info' }] : []),
    { id: 'reviews', label: `Reviews (${product.reviews || 0})` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-mid mb-6 flex-wrap">
        <button onClick={() => router.back()} className="flex items-center gap-1 hover:text-secondary transition-colors">
          <FiArrowLeft size={14} /> Back
        </button>
        <span>/</span>
        <Link href="/categories" className="hover:text-secondary">Categories</Link>
        {product.category && (
          <>
            <span>/</span>
            <Link href={`/categories?cat=${product.category}`} className="hover:text-secondary capitalize">{product.category}</Link>
          </>
        )}
        <span>/</span>
        <span className="text-dark font-medium line-clamp-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="card p-6 flex items-center justify-center min-h-[300px] md:min-h-[450px] relative">
          {discount && discount > 0 && (
            <span className="absolute top-4 left-4 bg-green-500 text-white text-sm px-3 py-1 rounded-full font-bold">{discount}% OFF</span>
          )}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center transition-colors ${wishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-400'}`}
            >
              <FiHeart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={handleNativeShare}
              className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-500 hover:text-green-600 transition-colors"
            >
              <FiShare2 size={18} />
            </button>
          </div>
          {effectiveProduct.image ? (
            <img src={effectiveProduct.image} alt={product.name} className="max-h-full max-w-full object-contain" />
          ) : (
            <div className="text-[180px] md:text-[220px] leading-none select-none">{product.emoji || '📦'}</div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.brand && <p className="text-secondary font-semibold text-sm mb-1">{product.brand}</p>}
          <h1 className="text-2xl md:text-3xl font-bold text-dark mb-2">{product.name}</h1>
          {product.shortDescription && <p className="text-gray-600 text-sm mb-3">{product.shortDescription}</p>}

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
            <span className="text-3xl font-extrabold text-dark">₹{effectiveProduct.price}</span>
            {effectiveProduct.originalPrice && effectiveProduct.originalPrice > effectiveProduct.price && (
              <>
                <span className="text-gray-mid text-lg line-through mb-1">₹{effectiveProduct.originalPrice}</span>
                <span className="text-green-600 font-bold text-lg mb-1">{discount}% off</span>
              </>
            )}
          </div>

          {/* Variation selector */}
          {isVariable && variantAttrs.length > 0 && (
            <div className="mb-5 space-y-3">
              {variantAttrs.map(attr => (
                <div key={attr.name}>
                  <p className="text-sm font-semibold text-dark mb-2">
                    {attr.name}
                    {selectedAttrs[attr.name] && <span className="font-normal text-gray-500 ml-1">: {selectedAttrs[attr.name]}</span>}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {attr.values.map(val => {
                      // Check if this combo is in stock
                      const testAttrs = { ...selectedAttrs, [attr.name]: val };
                      const variation = (product.variations || []).find(v =>
                        Object.entries(testAttrs).every(([k, v2]) => v.attributes?.[k] === v2)
                      );
                      const outOfStock = variation && Number(variation.stock) === 0;
                      const isSelected = selectedAttrs[attr.name] === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => !outOfStock && handleAttrSelect(attr.name, val)}
                          disabled={outOfStock}
                          className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-colors ${
                            isSelected
                              ? 'border-primary bg-primary/10 text-dark'
                              : outOfStock
                                ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed line-through'
                                : 'border-gray-200 text-gray-600 hover:border-gray-400'
                          }`}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {Object.keys(selectedAttrs).length === variantAttrs.length && !matchedVariation && (
                <p className="text-sm text-red-500">This combination is not available.</p>
              )}
            </div>
          )}

          {/* Stock */}
          {effectiveProduct.stock !== undefined && effectiveProduct.stock !== null && (
            <p className={`text-sm font-medium mb-3 ${Number(effectiveProduct.stock) === 0 ? 'text-red-500' : Number(effectiveProduct.stock) <= 5 ? 'text-orange-500' : 'text-green-600'}`}>
              {Number(effectiveProduct.stock) === 0
                ? '✗ Out of Stock'
                : Number(effectiveProduct.stock) <= 5
                  ? `⚡ Only ${effectiveProduct.stock} left!`
                  : '✓ In Stock'}
            </p>
          )}

          {/* Delivery */}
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

          {/* Qty */}
          <div className="flex items-center gap-4 mb-5">
            <span className="font-semibold text-dark">Quantity:</span>
            <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-soft transition-colors"><FiMinus size={16} /></button>
              <span className="px-4 font-bold text-lg">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 hover:bg-gray-soft transition-colors"><FiPlus size={16} /></button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={isVariable && Object.keys(selectedAttrs).length < variantAttrs.length}
              className="flex-1 btn-outline flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {addedMsg ? <><FiCheck size={18} /> Added!</> : <><FiShoppingCart size={18} /> Add to Cart</>}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={isVariable && Object.keys(selectedAttrs).length < variantAttrs.length}
              className="flex-1 btn-primary flex items-center justify-center gap-2 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { icon: FiTruck,    text: 'Free Delivery',  sub: 'Above ₹499' },
              { icon: FiShield,   text: '100% Genuine',   sub: 'Verified products' },
              { icon: FiRotateCcw, text: 'Easy Returns',  sub: '7-day policy' },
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
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {tabList.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-6 py-3 font-semibold text-sm transition-colors whitespace-nowrap flex-shrink-0 ${
                tab === t.id
                  ? 'text-secondary border-b-2 border-secondary'
                  : 'text-gray-mid hover:text-dark'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Description Tab */}
          {tab === 'description' && (
            <div className="text-gray-600 space-y-3 text-sm">
              {product.description ? (
                <p className="whitespace-pre-line">{product.description}</p>
              ) : (
                <p>High-quality {product.name} from {product.brand || 'top brand'}. Perfect for everyday use with guaranteed satisfaction.</p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-100 text-xs">
                {product.category && <p><span className="font-semibold text-dark">Category:</span> <span className="capitalize">{product.category}</span></p>}
                {product.brand && <p><span className="font-semibold text-dark">Brand:</span> {product.brand}</p>}
                {effectiveProduct.sku && <p><span className="font-semibold text-dark">SKU:</span> {effectiveProduct.sku}</p>}
                {product.condition && <p><span className="font-semibold text-dark">Condition:</span> {product.condition}</p>}
                {product.warranty && <p><span className="font-semibold text-dark">Warranty:</span> {product.warranty}</p>}
                <p><span className="font-semibold text-dark">Sold by:</span> ÁFYA Home Needs</p>
              </div>
            </div>
          )}

          {/* Product Info Tab — category-specific */}
          {tab === 'info' && (
            <CategoryProductInfo product={product} />
          )}

          {/* Reviews Tab */}
          {tab === 'reviews' && (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-center">
                  <p className="text-5xl font-extrabold text-dark">{product.rating || '—'}</p>
                  <div className="flex gap-0.5 justify-center my-1">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} size={14} className={s <= Math.round(product.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-mid">{product.reviews || 0} reviews</p>
                </div>
              </div>
              <p className="text-sm text-gray-mid text-center">Be the first to write a review after your purchase!</p>
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-dark mb-6">Similar Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
