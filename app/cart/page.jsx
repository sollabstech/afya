'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowRight, FiTag, FiTruck, FiCheck } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { COUPONS } from '@/lib/mockData';

function getEstimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
}

export default function CartPage() {
  const { items, removeFromCart, updateQty, total, count } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const delivery = total > 499 ? 0 : 49;
  const tax = Math.round(total * 0.05);
  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === 'percent' ? Math.round(total * appliedCoupon.discount / 100) : appliedCoupon.discount
    : 0;
  const grandTotal = total + delivery + tax - couponDiscount;

  const applyCoupon = () => {
    setCouponError('');
    const found = COUPONS.find(c => c.code === couponCode.trim().toUpperCase());
    if (!found) { setCouponError('Invalid coupon code'); return; }
    if (total < found.minOrder) { setCouponError(`Min order ₹${found.minOrder} required`); return; }
    setAppliedCoupon(found);
    setCouponCode('');
  };

  if (items.length === 0) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <p className="text-7xl mb-4">🛒</p>
      <h2 className="text-2xl font-bold text-dark mb-2">Your cart is empty</h2>
      <p className="text-gray-mid mb-6 text-center">Add items to your cart to see them here</p>
      <Link href="/categories" className="btn-primary">Start Shopping</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-6">My Cart ({count} items)</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-3">
          {/* Delivery info */}
          <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 text-sm">
            <FiTruck className="text-secondary flex-shrink-0" />
            <span>Estimated delivery: <strong className="text-secondary">{getEstimatedDelivery()}</strong></span>
          </div>

          {items.map(item => (
            <div key={item.id} className="card p-4 flex gap-4">
              <Link href={`/products/${item.id}`} className="w-20 h-20 bg-gray-soft rounded-xl flex items-center justify-center flex-shrink-0 text-4xl">
                {item.emoji || '📦'}
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.id}`} className="font-semibold text-dark text-sm hover:text-secondary line-clamp-2">{item.name}</Link>
                {item.weight && <p className="text-xs text-gray-mid mt-0.5">{item.weight}</p>}
                {item.brand && <p className="text-xs text-secondary mt-0.5">{item.brand}</p>}
                <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-dark">₹{item.price}</span>
                    {item.originalPrice && <span className="text-xs text-gray-mid line-through">₹{item.originalPrice}</span>}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                      <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2.5 py-1.5 hover:bg-gray-soft transition-colors"><FiMinus size={13} /></button>
                      <span className="px-3 font-bold text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2.5 py-1.5 hover:bg-gray-soft transition-colors"><FiPlus size={13} /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 transition-colors p-1.5">
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Available coupons */}
          <div className="card p-4">
            <h3 className="font-semibold text-dark text-sm mb-3 flex items-center gap-2"><FiTag className="text-primary" /> Available Coupons</h3>
            <div className="space-y-2">
              {COUPONS.map(c => (
                <div key={c.code} className="flex items-center justify-between p-2.5 bg-yellow-50 border border-dashed border-yellow-300 rounded-lg">
                  <div>
                    <span className="font-bold text-dark text-sm font-mono">{c.code}</span>
                    <p className="text-xs text-gray-mid">{c.desc}</p>
                  </div>
                  <button onClick={() => { setCouponCode(c.code); }} className="text-secondary text-xs font-semibold hover:underline">Apply</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="card p-5 sticky top-24">
            <h3 className="font-bold text-dark text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-mid">Items ({count})</span>
                <span className="font-medium">₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-mid">Delivery</span>
                {delivery === 0 ? <span className="text-green-600 font-medium">FREE</span> : <span className="font-medium">₹{delivery}</span>}
              </div>
              <div className="flex justify-between">
                <span className="text-gray-mid">Tax (5%)</span>
                <span className="font-medium">₹{tax}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center gap-1"><FiCheck size={12} /> {appliedCoupon.code}</span>
                  <span className="font-medium">-₹{couponDiscount}</span>
                </div>
              )}
              {delivery === 0 && <p className="text-green-600 text-xs bg-green-50 px-3 py-2 rounded-lg">🎉 You saved on delivery!</p>}
              {delivery > 0 && <p className="text-orange-600 text-xs bg-orange-50 px-3 py-2 rounded-lg">Add ₹{499 - total} more for free delivery</p>}
              <hr className="border-gray-100" />
              <div className="flex justify-between font-bold text-base text-dark">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            {/* Coupon input */}
            <div className="mt-4">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                  <span className="text-green-700 text-sm font-semibold flex items-center gap-1"><FiCheck size={14} /> {appliedCoupon.code} applied!</span>
                  <button onClick={() => setAppliedCoupon(null)} className="text-red-400 text-xs hover:underline">Remove</button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input type="text" value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} placeholder="Enter coupon code" className="input-field text-sm" />
                    <button onClick={applyCoupon} className="px-4 py-2 bg-primary rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors whitespace-nowrap">Apply</button>
                  </div>
                  {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
                </>
              )}
            </div>

            <button
              onClick={() => user ? router.push('/checkout') : router.push('/login?redirect=/checkout')}
              className="w-full btn-primary mt-5 py-3 flex items-center justify-center gap-2 text-base"
            >
              Proceed to Checkout <FiArrowRight size={18} />
            </button>
            <Link href="/categories" className="block text-center text-secondary text-sm mt-3 hover:underline">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
