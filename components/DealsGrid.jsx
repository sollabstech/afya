'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLiveProducts } from '@/lib/liveProducts';

const CARDS = [
  { title: 'Toys for your little ones | Up to 50% off', category: 'toys', href: '/categories?cat=toys' },
  { title: 'Fresh foods & groceries', category: 'foods', href: '/categories?cat=foods' },
  { title: 'Appliances for your home | Up to 55% off', category: 'appliances', href: '/categories?cat=appliances' },
  { title: 'Starting ₹49 | Supermarket essentials', category: 'supermarket', href: '/categories?cat=supermarket' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

export default function DealsGrid() {
  const { products } = useLiveProducts();

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
    >
      {CARDS.map(card => {
        const items = products.filter(p => p.category === card.category).slice(0, 4);
        return (
          <motion.div key={card.category} variants={item} className="card p-4 flex flex-col">
            <h3 className="font-bold text-dark text-sm mb-3 leading-snug">{card.title}</h3>
            <div className="grid grid-cols-2 gap-2 mb-3 flex-1">
              {items.map(p => (
                <Link key={p.id} href={`/products/${p.id}`} className="group">
                  <div className="bg-gray-soft rounded-lg aspect-square overflow-hidden mb-1">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl">{p.emoji || '📦'}</div>
                    )}
                  </div>
                  <p className="text-xs text-gray-mid line-clamp-1">{p.name}</p>
                </Link>
              ))}
            </div>
            <Link href={card.href} className="text-secondary text-sm font-semibold hover:underline">
              See more →
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
