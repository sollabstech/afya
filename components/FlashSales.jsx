'use client';
import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { useLiveProducts } from '@/lib/liveProducts';
import Link from 'next/link';
import { FiZap } from 'react-icons/fi';

function useCountdown(targetMs) {
  const [timeLeft, setTimeLeft] = useState(targetMs);
  useEffect(() => {
    const t = setInterval(() => setTimeLeft(p => Math.max(0, p - 1000)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(timeLeft / 3600000);
  const m = Math.floor((timeLeft % 3600000) / 60000);
  const s = Math.floor((timeLeft % 60000) / 1000);
  return { h, m, s };
}

export default function FlashSales() {
  const { products: allProducts } = useLiveProducts();
  const products = allProducts.filter(p => p.flashSale).slice(0, 6);
  const { h, m, s } = useCountdown(6 * 3600000 + 23 * 60000 + 45000);

  const pad = n => String(n).padStart(2, '0');

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FiZap className="text-white" size={28} />
            <div>
              <h2 className="text-2xl font-extrabold text-white">⚡ Flash Sale</h2>
              <p className="text-red-100 text-sm">Hurry! Deals expire soon</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {[['H', pad(h)], ['M', pad(m)], ['S', pad(s)]].map(([unit, val]) => (
              <div key={unit} className="flex flex-col items-center">
                <span className="bg-white text-red-600 font-black text-xl w-12 h-12 rounded-xl flex items-center justify-center">{val}</span>
                <span className="text-red-100 text-[10px] mt-0.5">{unit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <div className="text-center mt-6">
        <Link href="/categories?filter=flash" className="btn-secondary inline-block">
          View All Flash Deals
        </Link>
      </div>
    </section>
  );
}
