'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { placeOrder } from '@/lib/firestore';
import { FiCheck, FiMapPin, FiCreditCard, FiPackage } from 'react-icons/fi';
import Link from 'next/link';

const STEPS = ['Address', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: '', phone: '', line1: '', city: '', state: '', pincode: '' });
  const [payment, setPayment] = useState('cod');
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const delivery = total > 499 ? 0 : 49;
  const tax = Math.round(total * 0.05);
  const grandTotal = total + delivery + tax;

  if (!user) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-5xl mb-4">🔒</p>
      <h2 className="text-xl font-bold mb-2">Login Required</h2>
      <p className="text-gray-mid mb-4">Please login to proceed to checkout</p>
      <Link href="/login?redirect=/checkout" className="btn-primary">Login</Link>
    </div>
  );

  if (items.length === 0 && !orderId) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <p className="text-5xl mb-4">🛒</p>
      <p className="text-xl font-bold mb-4">Your cart is empty</p>
      <Link href="/categories" className="btn-primary">Shop Now</Link>
    </div>
  );

  if (orderId) return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <FiCheck size={40} className="text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-dark mb-2">Order Placed!</h2>
      <p className="text-gray-mid mb-2">Order ID: <span className="font-semibold text-dark">{orderId.slice(0, 8).toUpperCase()}</span></p>
      <p className="text-gray-mid mb-6">We'll deliver your items within 2–3 business days.</p>
      <div className="flex gap-3">
        <Link href="/orders" className="btn-primary">Track Order</Link>
        <Link href="/" className="btn-outline">Continue Shopping</Link>
      </div>
    </div>
  );

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const id = await placeOrder(user.uid, { items, total: grandTotal, address, payment, delivery, tax });
      clearCart();
      setOrderId(id);
    } catch (err) {
      alert('Error placing order. Please try again.');
    } finally {
      setPlacing(false);
    }
  };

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
              <div className="flex items-center gap-2 mb-6">
                <FiMapPin className="text-secondary" />
                <h2 className="font-bold text-dark text-lg">Delivery Address</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name', label: 'Full Name', placeholder: 'Your full name' },
                  { key: 'phone', label: 'Phone Number', placeholder: '+91 XXXXX XXXXX' },
                  { key: 'line1', label: 'Address Line', placeholder: 'House/Flat, Street', full: true },
                  { key: 'city', label: 'City', placeholder: 'City' },
                  { key: 'state', label: 'State', placeholder: 'State' },
                  { key: 'pincode', label: 'Pincode', placeholder: '400001' },
                ].map(f => (
                  <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
                    <label className="block text-sm font-medium text-dark mb-1">{f.label}</label>
                    <input
                      type="text"
                      value={address[f.key]}
                      onChange={e => setAddress(a => ({ ...a, [f.key]: e.target.value }))}
                      placeholder={f.placeholder}
                      className="input-field"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep(1)}
                disabled={!address.name || !address.line1 || !address.city || !address.pincode}
                className="btn-primary mt-6 w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue to Payment →
              </button>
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
                  { value: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when you receive your order' },
                  { value: 'upi', label: 'UPI Payment', icon: '📱', desc: 'Google Pay, PhonePe, Paytm, etc.' },
                  { value: 'card', label: 'Credit / Debit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
                  { value: 'netbanking', label: 'Net Banking', icon: '🏦', desc: 'All major banks supported' },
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
              <div className="flex items-center gap-2 mb-6">
                <FiPackage className="text-secondary" />
                <h2 className="font-bold text-dark text-lg">Review Order</h2>
              </div>
              <div className="mb-4 p-4 bg-gray-soft rounded-xl text-sm">
                <p className="font-semibold text-dark mb-1">Delivering to:</p>
                <p className="text-gray-600">{address.name}</p>
                <p className="text-gray-600">{address.line1}, {address.city}, {address.state} - {address.pincode}</p>
                <p className="text-gray-600">{address.phone}</p>
              </div>
              <div className="space-y-2 mb-6">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-soft rounded-xl text-sm">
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
                  {placing ? 'Placing...' : '✓ Place Order'}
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
            <div className="flex justify-between"><span className="text-gray-mid">Tax</span><span>₹{tax}</span></div>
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
