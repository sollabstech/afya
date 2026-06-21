import Link from 'next/link';
import { BRANDS } from '@/lib/mockData';

export default function PopularBrands() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="section-title">🏷️ Popular Brands</h2>
      <p className="section-subtitle">Top brands you trust</p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {BRANDS.map(brand => (
          <Link
            key={brand.name}
            href={`/categories?brand=${encodeURIComponent(brand.name)}`}
            className={`${brand.color} rounded-2xl p-4 flex flex-col items-center gap-2 hover:scale-105 transition-transform duration-200 cursor-pointer`}
          >
            <span className="text-4xl">{brand.emoji}</span>
            <span className="text-sm font-bold text-dark text-center">{brand.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
