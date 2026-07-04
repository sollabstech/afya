'use client';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { placeOrder } from '@/lib/firestore';
import { FiCheck, FiMapPin, FiCreditCard, FiPackage, FiPlus, FiGift, FiTruck } from 'react-icons/fi';
import Link from 'next/link';

const STEPS = ['Address', 'Payment', 'Review'];

function getEstimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });
}

const SAVED_ADDRESSES = [
  { id: 'a1', label: 'Home', name: 'Dr Radika', line1: '123 Main Street', city: 'Chennai', state: 'Tamil Nadu', pincode: '600001', phone: '+91 9999999999' },
  { id: 'a2', label: 'Office', name: 'Dr Radika', line1: '456 Anna Salai', city: 'Chennai', state: 'Tamil Nadu', pincode: '600002', phone: '+91 9999999999' },
];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [selectedAddress, setSelectedAddress] = useState('a1');
  const [newAddress, setNewAddress] = useState(false);
  const [address, setAddress] = useState({ name: '', phone: '', line1: '', city: '', state: '', pincode: '' });
  const [payment, setPayment] = useState('razorpay');
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState('');
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const delivery = total > 499 ? 0 : 49;
  const tax = Math.round(total * 0.05);
  const giftWrapFee = giftWrap ? 49 : 0;
  const grandTotal = total + delivery + tax + giftWrapFee;

  const activeAddress = newAddress ? address : SAVED_ADDRESSES.find(a => a.id === selectedAddress);

  const loadRazorpay = () => new Promise(resolve => {
    if (window.Razorpay) { resolve(true); return; }
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

  const handleRazorpay = async () => {
    const ok = await loadRazorpay();
    if (!ok) { alert('Razorpay failed to load. Please try again.'); return; }
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
      amount: grandTotal * 100,
      currency: 'INR',
      name: 'ÁFYA Home Needs',
      description: `Order of ${items.length} items`,
      image: '/icon-192.png',
      prefill: { name: activeAddress?.name, contact: user?.phoneNumber },
      theme: { color: '#F7D000' },
      handler: async (response) => {
        await finalizeOrder({ razorpayPaymentId: response.razorpay_payment_id });
      },
    };
    new window.Razorpay(options).open();
  };

  const finalizeOrder = async (extra = {}) => {
    setPlacing(true);
    try {
      const id = await placeOrder(user.uid, {
        items, total: grandTotal, address: activeAddress, payment,
        delivery, tax, giftWrap, giftMessage, ...extra,
      });
      clearCart();
      setOrderId(id);
    } catch {
      alert('Error placing order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (payment === 'razorpay') { await handleRazorpay(); return; }
    await finalizeOrder();
  };

  if (!user) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-5xl mb-4">🔒</p>
      <h2 className="text-xl font-bold mb-2">Login Required</h2>
      <Link href="/login?redirect=/checkout" className="btn-primary mt-2">Login</Link>
    </div>
  );

  if (items.length === 0 && !orderId) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-5xl mb-4">🛒</p>
      <Link href="/categories" className="btn-primary">Shop Now</Link>
    </div>
  );

  if (orderId) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <FiCheck size={40} className="text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-dark mb-2">Order Placed! 🎉</h2>
      <p className="text-gray-mid mb-1">Order ID: <span className="font-semibold text-dark">#{orderId.slice(0, 8).toUpperCase()}</span></p>
      <p className="text-gray-mid mb-1 flex items-center justify-center gap-1"><FiTruck size={14} /> Estimated delivery: <strong>{getEstimatedDelivery()}</strong></p>
      {giftWrap && <p className="text-pink-600 text-sm mb-4">🎁 Gift wrapped & message included</p>}
      <div className="flex gap-3 mt-4">
        <Link href="/orders" className="btn-primary">Track Order</Link>
        <Link href="/" className="btn-outline">Continue Shopping</Link>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-8">Checkout</h1>

      {/* Stepper */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-none">
            <div className={`flex items-center gap-2 ${i <= step ? 'text-secondary' : 'text-gray-mid'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-mid'}`}>
                {i < step ? <FiCheck size={14} /> : i + 1}
              </div>
              <span className="font-medium text-sm hidden sm:block">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 ${i < step ? 'bg-green-500' : 'bg-gray-200'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">

          {/* Step 0: Address */}
          {step === 0 && (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-5">
                <FiMapPin className="text-secondary" />
                <h2 className="font-bold text-dark text-lg">Delivery Address</h2>
              </div>

              {/* Saved addresses */}
              <div className="space-y-3 mb-5">
                {SAVED_ADDRESSES.map(addr => (
                  <label key={addr.id} className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedAddress === addr.id && !newAddress ? 'border-secondary bg-blue-50' : 'border-gray-200'}`}>
                    <input type="radio" name="addr" checked={selectedAddress === addr.id && !newAddress} onChange={() => { setSelectedAddress(addr.id); setNewAddress(false); }} className="mt-1 accent-secondary" />
                    <div>
                      <p className="font-semibold text-dark text-sm">{addr.label} — {addr.name}</p>
                      <p className="text-xs text-gray-mid">{addr.line1}, {addr.city}, {addr.state} - {addr.pincode}</p>
                      <p className="text-xs text-gray-mid">{addr.phone}</p>
                    </div>
                  </label>
                ))}

                {/* Add new address */}
                <button onClick={() => setNewAddress(true)} className={`w-full flex items-center gap-2 p-4 rounded-xl border-2 border-dashed transition-all text-sm font-medium ${newAddress ? 'border-secondary text-secondary bg-blue-50' : 'border-gray-300 text-gray-mid hover:border-secondary hover:text-secondary'}`}>
                  <FiPlus size={16} /> Add New Address
                </button>
              </div>

              {newAddress && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 p-4 bg-gray-soft rounded-xl">
                  {[
                    { key: 'name', label: 'Full Name', placeholder: 'Your full name' },
                    { key: 'phone', label: 'Phone', placeholder: '+91 XXXXX XXXXX' },
                    { key: 'line1', label: 'Address', placeholder: 'House, Street', full: true },
                    { key: 'city', label: 'City', placeholder: 'City' },
                    { key: 'state', label: 'State', placeholder: 'State' },
                    { key: 'pincode', label: 'Pincode', placeholder: '600001' },
                  ].map(f => (
                    <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs font-medium text-dark mb-1">{f.label}</label>
                      <input type="text" value={address[f.key]} onChange={e => setAddress(a => ({ ...a, [f.key]: e.target.value }))} placeholder={f.placeholder} className="input-field text-sm" />
                    </div>
                  ))}
                </div>
              )}

              {/* Gift wrap */}
              <div className="border-2 border-dashed border-pink-300 rounded-xl p-4 bg-pink-50 mb-5">
                <label className="flex items-center gap-3 cursor-pointer mb-2">
                  <input type="checkbox" checked={giftWrap} onChange={e => setGiftWrap(e.target.checked)} className="w-4 h-4 accent-pink-500" />
                  <div>
                    <span className="font-semibold text-dark flex items-center gap-1"><FiGift className="text-pink-500" /> Gift Wrap this order</span>
                    <span className="text-xs text-gray-mid">+₹49 for premium gift wrapping</span>
                  </div>
                </label>
                {giftWrap && (
                  <textarea value={giftMessage} onChange={e => setGiftMessage(e.target.value)} placeholder="Write a gift message (optional)..." rows={2} className="input-field text-sm resize-none mt-2" maxLength={150} />
                )}
              </div>

              <button onClick={() => setStep(1)} className="btn-primary w-full py-3">Continue to Payment →</button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-6">
                <FiCreditCard className="text-secondary" />
                <h2 className="font-bold text-dark text-lg">Payment Method</h2>
              </div>
              <div className="space-y-3">
                {[
                  { value: 'razorpay', label: 'Pay Online (Razorpay)', icon: '💳', desc: 'UPI, Cards, Net Banking, Wallets — all in one' },
                  { value: 'upi', label: 'UPI Direct', icon: '📱', desc: 'Google Pay, PhonePe, Paytm' },
                  { value: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive your order' },
                ].map(opt => (
                  <label key={opt.value} className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${payment === opt.value ? 'border-secondary bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input type="radio" name="payment" value={opt.value} checked={payment === opt.value} onChange={() => setPayment(opt.value)} className="mt-0.5 accent-secondary" />
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <p className="font-semibold text-dark text-sm">{opt.label}</p>
                      <p className="text-xs text-gray-mid">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(0)} className="btn-outline flex-1 py-3">← Back</button>
                <button onClick={() => setStep(2)} className="btn-primary flex-1 py-3">Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-5">
                <FiPackage className="text-secondary" />
                <h2 className="font-bold text-dark text-lg">Review Order</h2>
              </div>

              <div className="mb-4 p-4 bg-gray-soft rounded-xl text-sm">
                <p className="font-semibold text-dark mb-1">Delivering to:</p>
                <p className="text-gray-600">{activeAddress?.name} · {activeAddress?.phone}</p>
                <p className="text-gray-600">{activeAddress?.line1}, {activeAddress?.city} - {activeAddress?.pincode}</p>
                <p className="text-secondary text-xs mt-1 flex items-center gap-1"><FiTruck size={12} /> Est. delivery: {getEstimatedDelivery()}</p>
              </div>

              {giftWrap && (
                <div className="mb-4 p-3 bg-pink-50 border border-pink-200 rounded-xl text-sm">
                  <p className="font-semibold text-pink-700 flex items-center gap-1"><FiGift size={14} /> Gift Wrapped</p>
                  {giftMessage && <p className="text-gray-600 text-xs mt-1">"{giftMessage}"</p>}
                </div>
              )}

              <div className="space-y-2 mb-5">
                {items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-soft rounded-xl text-sm">
                    <span className="text-2xl">{item.emoji || '📦'}</span>
                    <div className="flex-1">
                      <p className="font-medium text-dark line-clamp-1">{item.name}</p>
                      <p className="text-gray-mid text-xs">Qty: {item.qty}</p>
                    </div>
                    <span className="font-bold text-dark">₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-outline flex-1 py-3">← Back</button>
                <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary flex-1 py-3 disabled:opacity-70">
                  {placing ? 'Processing...' : payment === 'razorpay' ? '💳 Pay ₹' + grandTotal : '✓ Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Summary sidebar */}
        <div className="card p-5 h-fit sticky top-24">
          <h3 className="font-bold text-dark mb-4">Price Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-mid">Subtotal</span><span>₹{total}</span></div>
            <div className="flex justify-between"><span className="text-gray-mid">Delivery</span><span className={delivery === 0 ? 'text-green-600 font-medium' : ''}>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span></div>
            <div className="flex justify-between"><span className="text-gray-mid">Tax (5%)</span><span>₹{tax}</span></div>
            {giftWrap && <div className="flex justify-between"><span className="text-gray-mid">Gift Wrap</span><span>₹49</span></div>}
            <hr className="border-gray-100" />
            <div className="flex justify-between font-bold text-base text-dark">
              <span>Grand Total</span><span>₹{grandTotal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
