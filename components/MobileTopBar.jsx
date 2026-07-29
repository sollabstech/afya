'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiSearch, FiMapPin, FiX } from 'react-icons/fi';
import { useLiveProducts } from '@/lib/liveProducts';

export default function MobileTopBar() {
  const [search, setSearch]           = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const { products } = useLiveProducts();
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target))
        setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(p => p.name?.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q))
      .slice(0, 6);
  }, [search, products]);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!search.trim()) return;
    setShowSuggestions(false);
    router.push(`/categories?search=${encodeURIComponent(search.trim())}`);
  };

  const handleSuggestionClick = (p) => {
    setSearch(p.name);
    setShowSuggestions(false);
    router.push(`/products/${p.id}`);
  };

  const clearSearch = () => { setSearch(''); setShowSuggestions(false); };

  return (
    <div className="md:hidden sticky top-0 z-40 bg-dark px-4 pt-3 pb-3 shadow-md">
      <div className="flex items-center justify-between mb-2">
        <Link href="/">
          <span className="text-primary font-extrabold text-xl tracking-tight">ÁFYA</span>
        </Link>
        <button className="flex items-center gap-1 text-gray-300 text-xs">
          <FiMapPin size={12} className="text-primary" />
          <span>Deliver to me</span>
        </button>
      </div>

      <div className="relative" ref={wrapperRef}>
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
            onFocus={() => search.trim() && setShowSuggestions(true)}
            onKeyDown={e => e.key === 'Escape' && setShowSuggestions(false)}
            placeholder="Search products..."
            autoComplete="off"
            className="w-full bg-white rounded-lg pl-4 pr-16 py-2 text-sm text-dark focus:outline-none"
          />
          <div className="absolute right-0 top-0 h-full flex items-center gap-1 pr-2">
            {search.length > 0 && (
              <button type="button" onClick={clearSearch} className="p-1 text-gray-400">
                <FiX size={14} />
              </button>
            )}
            <button type="submit" className="p-1 text-gray-mid">
              <FiSearch size={16} />
            </button>
          </div>
        </form>

        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50">
            {suggestions.map((p) => {
              const q = search.trim().toLowerCase();
              const name = p.name || '';
              const idx = name.toLowerCase().indexOf(q);
              const before = idx >= 0 ? name.slice(0, idx) : name;
              const match  = idx >= 0 ? name.slice(idx, idx + q.length) : '';
              const after  = idx >= 0 ? name.slice(idx + q.length) : '';

              return (
                <button
                  key={p.id}
                  type="button"
                  onMouseDown={() => handleSuggestionClick(p)}
                  onTouchEnd={(e) => { e.preventDefault(); handleSuggestionClick(p); }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left"
                >
                  {p.image
                    ? <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0 bg-gray-100" />
                    : <div className="w-10 h-10 rounded-lg bg-gray-100 flex-shrink-0" />
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-dark font-medium truncate">
                      {before}<span className="text-secondary font-bold">{match}</span>{after}
                    </p>
                    <p className="text-xs text-gray-400 truncate capitalize">
                      {p.brand || ''}{p.brand && p.category ? ' · ' : ''}{p.category || ''}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-dark flex-shrink-0">₹{p.price}</span>
                </button>
              );
            })}

            <button
              type="button"
              onMouseDown={handleSearch}
              onTouchEnd={(e) => { e.preventDefault(); handleSearch(); }}
              className="w-full flex items-center gap-2 px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors text-sm text-secondary font-medium border-t border-gray-100"
            >
              <FiSearch size={13} />
              See all results for &quot;{search.trim()}&quot;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
