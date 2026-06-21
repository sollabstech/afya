import Link from 'next/link';

const CATS = [
  { label: 'Toys', emoji: '🧸', href: '/categories?cat=toys', color: 'bg-blue-50 border-blue-200', text: 'text-blue-700' },
  { label: 'Foods', emoji: '🍎', href: '/categories?cat=foods', color: 'bg-green-50 border-green-200', text: 'text-green-700' },
  { label: 'Home Appliances', emoji: '🏠', href: '/categories?cat=appliances', color: 'bg-orange-50 border-orange-200', text: 'text-orange-700' },
  { label: 'Supermarket', emoji: '🛒', href: '/categories?cat=supermarket', color: 'bg-purple-50 border-purple-200', text: 'text-purple-700' },
  { label: 'Beverages', emoji: '🧃', href: '/categories?cat=beverages', color: 'bg-yellow-50 border-yellow-200', text: 'text-yellow-700' },
  { label: 'Snacks', emoji: '🍿', href: '/categories?cat=snacks', color: 'bg-red-50 border-red-200', text: 'text-red-700' },
  { label: 'Baby Products', emoji: '👶', href: '/categories?cat=baby', color: 'bg-pink-50 border-pink-200', text: 'text-pink-700' },
  { label: 'Personal Care', emoji: '🧴', href: '/categories?cat=personal', color: 'bg-teal-50 border-teal-200', text: 'text-teal-700' },
];

export default function FeaturedCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="section-title">Shop by Category</h2>
      <p className="section-subtitle">Find exactly what you need</p>
      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {CATS.map(cat => (
          <Link
            key={cat.label}
            href={cat.href}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl border ${cat.color} hover:scale-105 transition-transform duration-200 cursor-pointer`}
          >
            <span className="text-3xl md:text-4xl">{cat.emoji}</span>
            <span className={`text-xs font-semibold text-center ${cat.text} leading-tight`}>{cat.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
