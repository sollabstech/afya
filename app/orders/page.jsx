'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { getUserOrders } from '@/lib/firestore';
import { FiPackage, FiClock, FiCheck, FiTruck } from 'react-icons/fi';
import Link from 'next/link';

const STATUS_CONFIG = {
  pending: { label: 'Order Placed', icon: FiClock, color: 'text-orange-500 bg-orange-50' },
  confirmed: { label: 'Confirmed', icon: FiCheck, color: 'text-blue-500 bg-blue-50' },
  shipped: { label: 'Shipped', icon: FiTruck, color: 'text-purple-500 bg-purple-50' },
  delivered: { label: 'Delivered', icon: FiPackage, color: 'text-green-500 bg-green-50' },
};

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) router.replace('/login?redirect=/orders');
    if (user) {
      getUserOrders(user.uid).then(setOrders).finally(() => setFetching(false));
    }
  }, [user, loading]);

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
            const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            const StatusIcon = status.icon;
            return (
              <div key={order.id} className="card p-5">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                  <div>
                    <p className="font-bold text-dark">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                    <p className="text-xs text-gray-mid mt-0.5">
                      {order.createdAt?.toDate ? new Date(order.createdAt.toDate()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                    </p>
                  </div>
                  <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${status.color}`}>
                    <StatusIcon size={14} /> {status.label}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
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

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="text-sm">
                    <span className="text-gray-mid">Total: </span>
                    <span className="font-bold text-dark text-base">₹{order.total}</span>
                  </div>
                  <span className="text-xs text-gray-mid capitalize">{order.payment === 'cod' ? 'Cash on Delivery' : order.payment?.toUpperCase()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
