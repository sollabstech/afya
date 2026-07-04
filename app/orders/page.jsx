'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { getUserOrders } from '@/lib/firestore';
import { useCart } from '@/context/CartContext';
import { FiPackage, FiClock, FiCheck, FiTruck, FiRefreshCw } from 'react-icons/fi';
import Link from 'next/link';

const TRACKING_STEPS = [
  { key: 'pending', label: 'Order Placed', icon: FiClock },
  { key: 'confirmed', label: 'Confirmed', icon: FiCheck },
  { key: 'shipped', label: 'Shipped', icon: FiTruck },
  { key: 'delivered', label: 'Delivered', icon: FiPackage },
];

const STATUS_INDEX = { pending: 0, confirmed: 1, shipped: 2, delivered: 3 };

function OrderTracker({ status }) {
  const currentIdx = STATUS_INDEX[status] ?? 0;
  return (
    <div className="flex items-center mt-4 mb-2">
      {TRACKING_STEPS.map((step, i) => {
        const Icon = step.icon;
        const done = i <= currentIdx;
        const active = i === currentIdx;
        return (
          <div key={step.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${done ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-mid'} ${active ? 'ring-2 ring-secondary ring-offset-2' : ''}`}>
                <Icon size={14} />
              </div>
              <span className={`text-[9px] mt-1 text-center font-medium ${done ? 'text-secondary' : 'text-gray-mid'}`}>{step.label}</span>
            </div>
            {i < TRACKING_STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-4 ${i < currentIdx ? 'bg-secondary' : 'bg-gray-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const { addToCart } = useCart();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) router.replace('/login?redirect=/orders');
    if (user) getUserOrders(user.uid).then(setOrders).finally(() => setFetching(false));
  }, [user, loading]);

  const handleReorder = (order) => {
    order.items?.forEach(item => addToCart(item, item.qty));
    router.push('/cart');
  };

  if (loading || fetching) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-dark mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-6xl mb-4">📦</p>
          <h2 className="text-xl font-bold text-dark mb-2">No orders yet</h2>
          <p className="text-gray-mid mb-6">Your order history will appear here once you make a purchase.</p>
          <Link href="/categories" className="btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const statusIdx = STATUS_INDEX[order.status] ?? 0;
            return (
              <div key={order.id} className="card p-5">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-3">
                  <div>
                    <p className="font-bold text-dark">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-xs text-gray-mid">
                      {order.createdAt?.toDate
                        ? new Date(order.createdAt.toDate()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                        : 'Recently placed'}
                    </p>
                  </div>
                  <button onClick={() => handleReorder(order)} className="flex items-center gap-1.5 text-secondary border border-secondary px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-secondary hover:text-white transition-colors">
                    <FiRefreshCw size={13} /> Reorder
                  </button>
                </div>

                {/* Live tracking */}
                <OrderTracker status={order.status || 'pending'} />

                <div className="space-y-2 my-4">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <span className="text-xl">{item.emoji || '📦'}</span>
                      <div className="flex-1">
                        <p className="font-medium text-dark line-clamp-1">{item.name}</p>
                        <p className="text-gray-mid text-xs">Qty: {item.qty} × ₹{item.price}</p>
                      </div>
                      <p className="font-semibold text-dark">₹{item.price * item.qty}</p>
                    </div>
                  ))}
                </div>

                {order.giftWrap && (
                  <p className="text-pink-600 text-xs mb-3 flex items-center gap-1">🎁 Gift wrapped{order.giftMessage ? ` · "${order.giftMessage}"` : ''}</p>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-sm">
                    <span className="text-gray-mid">Total: </span>
                    <span className="font-bold text-dark text-base">₹{order.total}</span>
                  </div>
                  <span className="text-xs text-gray-mid capitalize">
                    {order.payment === 'cod' ? 'Cash on Delivery' : order.payment === 'razorpay' ? 'Paid Online' : order.payment?.toUpperCase()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
