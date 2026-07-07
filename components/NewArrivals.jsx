'use client';
import ProductCard from './ProductCard';
import { useLiveProducts } from '@/lib/liveProducts';
import Link from 'next/link';

export default function NewArrivals() {
  const { products: allProducts } = useLiveProducts();
  const products = allProducts.filter(p => p.isNew).slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="section-title">✨ New Arrivals</h2>
          <p className="text-sm text-gray-mid">Fresh products just added</p>
        </div>
        <Link href="/categories?filter=new" className="text-secondary text-sm font-semibold hover:underline">View All →</Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
