'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    title: 'Fresh Groceries',
    subtitle: 'Delivered in minutes',
    cta: 'Shop Now',
    href: '/categories?cat=foods',
    bg: 'from-yellow-400 to-orange-400',
    emoji: '🥬',
    badge: 'Up to 40% off',
  },
  {
    title: 'Fun for Kids',
    subtitle: 'Amazing toys for every age',
    cta: 'Explore Toys',
    href: '/categories?cat=toys',
    bg: 'from-blue-400 to-purple-500',
    emoji: '🧸',
    badge: 'New Arrivals',
  },
  {
    title: 'Home Appliances',
    subtitle: 'Top brands at best prices',
    cta: 'Shop Appliances',
    href: '/categories?cat=appliances',
    bg: 'from-green-400 to-teal-500',
    emoji: '🏠',
    badge: 'EMI Available',
  },
  {
    title: 'Supermarket Deals',
    subtitle: 'Everything you need at home',
    cta: 'Shop Now',
    href: '/categories?cat=supermarket',
    bg: 'from-red-400 to-pink-500',
    emoji: '🛒',
    badge: 'Flash Sale',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[current];

  return (
    <div className="relative overflow-hidden rounded-2xl mx-4 mt-4 lg:mx-0 lg:rounded-none lg:mt-0">
      <div className={`bg-gradient-to-r ${slide.bg} transition-all duration-700`}>
        <div className="max-w-7xl mx-auto px-6 py-10 md:py-16 lg:py-20 flex items-center justify-between">
          <div className="animate-fade-in">
            <span className="badge bg-white/30 text-white mb-3 text-sm px-3 py-1">{slide.badge}</span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 leading-tight">
              {slide.title}
            </h1>
            <p className="text-white/90 text-lg md:text-xl mb-6">{slide.subtitle}</p>
            <Link
              href={slide.href}
              className="inline-flex items-center gap-2 bg-white text-dark font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg"
            >
              {slide.cta} →
            </Link>
          </div>
          <div className="text-8xl md:text-[10rem] lg:text-[12rem] opacity-80 select-none animate-bounce">
            {slide.emoji}
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`rounded-full transition-all duration-300 ${i === current ? 'bg-white w-6 h-2' : 'bg-white/50 w-2 h-2'}`}
          />
        ))}
      </div>
    </div>
  );
}
