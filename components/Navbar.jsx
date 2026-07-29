'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { FiSearch, FiShoppingCart, FiUser, FiChevronDown, FiMapPin, FiHeart, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

const CATEGORIES = [
  { label: 'Toys', href: '/categories?cat=toys', emoji: '🧸' },
  { label: 'Foods', href: '/categories?cat=foods', emoji: '🍎' },
  { label: 'Home Appliances', href: '/categories?cat=appliances', emoji: '🏠' },
  { label: 'Supermarket', href: '/categories?cat=supermarket', emoji: '🛒' },
];

export default function Navbar() {
  const [search, setSearch] = useState('');
  const [catOpen, setCatOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user, logout } = useAuth();
  const { count } = useCart();

  const activeCat = pathname === '/categories'
    ? CATEGORIES.find(c => c.href.includes(`cat=${searchParams.get('cat')}`))
    : null;
  const catLabel = activeCat ? activeCat.label : 'All Categories';
  const catRef = useRef(null);
  const userRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) router.push(`/categories?search=${encodeURIComponent(search.trim())}`);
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

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="w-full bg-white rounded-lg pl-4 pr-12 py-2.5 text-sm text-dark placeholder-gray-mid focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="absolute right-0 top-0 h-full px-4 bg-primary rounded-r-lg flex items-center hover:bg-primary-dark transition-colors">
              <FiSearch size={18} className="text-dark" />
            </button>
          </div>
        </form>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Wishlist */}
          <Link href="/account?tab=wishlist" className="text-white hover:text-primary transition-colors">
            <FiHeart size={22} />
          </Link>

          {/* Cart */}
          <Link href="/cart" className="relative text-white hover:text-primary transition-colors">
            <FiShoppingCart size={22} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-dark text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>

          {/* User */}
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
                  <>
                    <Link href="/login" onClick={() => setUserOpen(false)} className="block px-4 py-2.5 hover:bg-gray-soft text-sm text-dark font-medium">Login / Register</Link>
                  </>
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
