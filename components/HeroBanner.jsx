'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLiveProducts } from '@/lib/liveProducts';

const SLIDES = [
  {
    title: 'Fresh Groceries',
    subtitle: 'Delivered in minutes',
    cta: 'Shop Now',
    href: '/categories?cat=foods',
    bg: 'from-yellow-500 to-orange-500',
    emoji: '🥬',
    badge: 'Up to 40% off',
    category: 'foods',
  },
  {
    title: 'Fun for Kids',
    subtitle: 'Amazing toys for every age',
    cta: 'Explore Toys',
    href: '/categories?cat=toys',
    bg: 'from-blue-600 to-purple-700',
    emoji: '🧸',
    badge: 'New Arrivals',
    category: 'toys',
  },
  {
    title: 'Home Appliances',
    subtitle: 'Top brands at best prices',
    cta: 'Shop Appliances',
    href: '/categories?cat=appliances',
    bg: 'from-emerald-600 to-teal-700',
    emoji: '🏠',
    badge: 'EMI Available',
    category: 'appliances',
  },
  {
    title: 'Supermarket Deals',
    subtitle: 'Everything you need at home',
    cta: 'Shop Now',
    href: '/categories?cat=supermarket',
    bg: 'from-red-600 to-pink-700',
    emoji: '🛒',
    badge: 'Flash Sale',
    category: 'supermarket',
  },
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [imgError, setImgError] = useState(false);
  const { products } = useLiveProducts();

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  // Reset image error on slide change
  useEffect(() => { setImgError(false); }, [current]);

  const slide = SLIDES[current];
  const heroImage = products.find(p => p.category === slide.category && p.image)?.image;

  const next = () => setCurrent(c => (c + 1) % SLIDES.length);
  const prev = () => setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className="relative overflow-hidden lg:mx-0 mx-4 mt-4 lg:mt-0 rounded-2xl lg:rounded-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className={`bg-gradient-to-r ${slide.bg}`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-14 lg:py-16 flex items-center justify-between gap-6 min-h-[260px] md:min-h-[340px]">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="max-w-md"
            >
              <span className="inline-block bg-white/25 text-white text-xs md:text-sm font-semibold px-3 py-1 rounded-full mb-3">
                {slide.badge}
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2 leading-tight">
                {slide.title}
              </h1>
              <p className="text-white/90 text-base md:text-lg mb-6">{slide.subtitle}</p>
              <Link
                href={slide.href}
                className="inline-flex items-center gap-2 bg-white text-dark font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg"
              >
                {slide.cta} →
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="hidden sm:flex items-center justify-center flex-shrink-0 w-40 h-40 md:w-64 md:h-64 lg:w-72 lg:h-72 bg-white/10 rounded-2xl overflow-hidden"
            >
              {heroImage && !imgError ? (
                <img
                  src={heroImage}
                  alt={slide.title}
                  className="w-full h-full object-contain p-4"
                  onError={() => setImgError(true)}
                />
              ) : (
                <span className="text-7xl md:text-9xl select-none">{slide.emoji}</span>
              )}
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/80 hover:bg-white text-dark flex items-center justify-center shadow-md transition-colors"
      >
        <FiChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/80 hover:bg-white text-dark flex items-center justify-center shadow-md transition-colors"
      >
        <FiChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${i === current ? 'bg-white w-6 h-2' : 'bg-white/50 w-2 h-2'}`}
          />
        ))}
      </div>
    </div>
  );
}
