'use client';
import { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { FiSearch, FiShoppingCart, FiUser, FiChevronDown, FiMapPin, FiHeart } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useLiveProducts } from '@/lib/liveProducts';

const CATEGORIES = [
  { label: 'Toys', href: '/categories?cat=toys', emoji: '🧸' },
  { label: 'Foods', href: '/categories?cat=foods', emoji: '🍎' },
  { label: 'Home Appliances', href: '/categories?cat=appliances', emoji: '🏠' },
  { label: 'Supermarket', href: '/categories?cat=supermarket', emoji: '🛒' },
];

export default function Navbar() {
  const [search, setSearch]             = useState('');
  const [catOpen, setCatOpen]           = useState(false);
  const [userOpen, setUserOpen]         = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const router      = useRouter();
  const pathname    = usePathname();
  const searchParams = useSearchParams();
  const { user, logout } = useAuth();
  const { count }   = useCart();
  const { products } = useLiveProducts();

  const catRef    = useRef(null);
  const userRef   = useRef(null);
  const searchRef = useRef(null);

  const activeCat = pathname === '/categories'
    ? CATEGORIES.find(c => c.href.includes(`cat=${searchParams.get('cat')}`))
    : null;
  const catLabel = activeCat ? activeCat.label : 'All Categories';

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSuggestions(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Compute suggestions from product list
  const suggestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(p => p.name?.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q))
      .slice(0, 8);
  }, [search, products]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    setShowSuggestions(false);
    router.push(`/categories?search=${encodeURIComponent(search.trim())}`);
  };

  const handleSuggestionClick = (p) => {
    setSearch(p.name);
    setShowSuggestions(false);
    router.push(`/products/${p.id}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') setShowSuggestions(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-dark shadow-lg hidden md:block">
      {/* Top bar */}
      <div className="bg-secondary text-white text-xs py-1.5 px-4 text-center">
        Free delivery on orders above ₹499 | Use code <span className="font-bold text-primary">AYFA10</span> for 10% off
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="flex flex-col items-center">
            <span className="text-primary font-extrabold text-2xl tracking-tight leading-none">ÁFYA</span>
            <span className="text-gray-400 text-[9px] tracking-widest uppercase">Home Needs</span>
          </div>
        </Link>

        {/* Location */}
        <button className="flex items-center gap-1 text-white hover:text-primary transition-colors flex-shrink-0">
          <FiMapPin size={14} className="text-primary" />
          <span className="text-xs hidden lg:block">Deliver to<br /><span className="font-semibold text-sm text-white">Your Location</span></span>
        </button>

        {/* Categories dropdown */}
        <div className="relative flex-shrink-0" ref={catRef}>
          <button
            onClick={() => setCatOpen(!catOpen)}
            className="flex items-center gap-1 text-white hover:text-primary transition-colors text-sm font-medium"
          >
            {catLabel} <FiChevronDown className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
          </button>
          {catOpen && (
            <div className="absolute top-full left-0 mt-2 w-52 bg-white rounded-xl shadow-2xl py-2 animate-fade-in">
              {CATEGORIES.map(c => (
                <Link
                  key={c.label}
                  href={c.href}
                  onClick={() => setCatOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-soft transition-colors text-dark text-sm"
                >
                  <span className="text-lg">{c.emoji}</span>
                  <span className="font-medium">{c.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Search bar with suggestions */}
        <div className="relative flex-1 max-w-2xl" ref={searchRef}>
          <form onSubmit={handleSearch}>
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
                onFocus={() => search.trim() && setShowSuggestions(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search for products, brands and more..."
                autoComplete="off"
                className="w-full bg-white rounded-lg pl-4 pr-12 py-2.5 text-sm text-dark placeholder-gray-mid focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-primary rounded-r-lg flex items-center hover:bg-primary-dark transition-colors">
                <FiSearch size={18} className="text-dark" />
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
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                  >
                    {p.image
                      ? <img src={p.image} alt={p.name} className="w-9 h-9 rounded-lg object-cover flex-shrink-0 bg-gray-100" />
                      : <div className="w-9 h-9 rounded-lg bg-gray-100 flex-shrink-0" />
                    }
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dark font-medium truncate">
                        {before}<span className="text-secondary font-bold">{match}</span>{after}
                      </p>
                      <p className="text-xs text-gray-400 truncate capitalize">{p.brand || ''}{p.brand && p.category ? ' · ' : ''}{p.category || ''}</p>
                    </div>
                    <span className="text-sm font-semibold text-dark flex-shrink-0">₹{p.price}</span>
                  </button>
                );
              })}

              {/* "See all results" footer */}
              <button
                type="button"
                onMouseDown={handleSearch}
                className="w-full flex items-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 transition-colors text-sm text-secondary font-medium border-t border-gray-100"
              >
                <FiSearch size={13} />
                See all results for &quot;{search.trim()}&quot;
              </button>
            </div>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link href="/account?tab=wishlist" className="text-white hover:text-primary transition-colors">
            <FiHeart size={22} />
          </Link>

          <Link href="/cart" className="relative text-white hover:text-primary transition-colors">
            <FiShoppingCart size={22} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>

          <div className="relative" ref={userRef}>
            <button
              onClick={() => setUserOpen(!userOpen)}
              className="flex items-center gap-1.5 text-white hover:text-primary transition-colors text-sm"
            >
              <FiUser size={20} />
              <span className="hidden lg:block font-medium">{user ? 'Account' : 'Login'}</span>
              <FiChevronDown size={14} className={`transition-transform ${userOpen ? 'rotate-180' : ''}`} />
            </button>
            {userOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl py-2 animate-fade-in">
                {user ? (
                  <>
                    <Link href="/account" onClick={() => setUserOpen(false)} className="block px-4 py-2.5 hover:bg-gray-soft text-sm text-dark font-medium">My Account</Link>
                    <Link href="/orders" onClick={() => setUserOpen(false)} className="block px-4 py-2.5 hover:bg-gray-soft text-sm text-dark">My Orders</Link>
                    <Link href="/account?tab=wishlist" onClick={() => setUserOpen(false)} className="block px-4 py-2.5 hover:bg-gray-soft text-sm text-dark">Wishlist</Link>
                    <hr className="my-1 border-gray-100" />
                    <button onClick={() => { logout(); setUserOpen(false); }} className="w-full text-left px-4 py-2.5 hover:bg-gray-soft text-sm text-red-500">Logout</button>
                  </>
                ) : (
                  <Link href="/login" onClick={() => setUserOpen(false)} className="block px-4 py-2.5 hover:bg-gray-soft text-sm text-dark font-medium">Login / Register</Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category strip */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 py-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(c => (
            <Link key={c.label} href={c.href} className="flex items-center gap-1.5 text-gray-300 hover:text-primary transition-colors text-sm whitespace-nowrap">
              <span>{c.emoji}</span>
              <span>{c.label}</span>
            </Link>
          ))}
          <span className="text-gray-700">|</span>
          <Link href="/categories" className="text-gray-300 hover:text-primary transition-colors text-sm whitespace-nowrap">All Deals</Link>
          <Link href="/categories?filter=new" className="text-gray-300 hover:text-primary transition-colors text-sm whitespace-nowrap">New Arrivals</Link>
          <Link href="/categories?filter=bestseller" className="text-gray-300 hover:text-primary transition-colors text-sm whitespace-nowrap">Best Sellers</Link>
        </div>
      </div>
    </header>
  );
}
