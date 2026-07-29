'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FiHome, FiGrid, FiSearch, FiShoppingCart, FiUser, FiX, FiArrowRight } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';

const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: FiHome },
  { label: 'Categories', href: '/categories', icon: FiGrid },
  { label: 'Cart', href: '/cart', icon: FiShoppingCart },
  { label: 'Account', href: '/account', icon: FiUser },
];

const QUICK_SEARCHES = ['Toys', 'Foods', 'Appliances', 'Biscuits', 'Rice', 'LEGO'];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/categories?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  const handleQuick = (term) => {
    router.push(`/categories?search=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <>
      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-end md:hidden" onClick={() => setSearchOpen(false)}>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative bg-white rounded-t-2xl p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
            {/* Handle bar */}
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-dark text-lg">Search Products</h3>
              <button onClick={() => setSearchOpen(false)} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-mid hover:bg-gray-200">
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={handleSearch} className="mb-5">
              <div className="relative mb-3">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search for products, brands..."
                  autoComplete="off"
                  className="input-field pr-12"
                  autoFocus
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <FiSearch size={15} className="text-dark" />
                </button>
              </div>
              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <FiSearch size={16} /> Search <FiArrowRight size={16} />
              </button>
            </form>

            <div>
              <p className="text-xs font-semibold text-gray-mid uppercase tracking-wider mb-3">Quick Searches</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SEARCHES.map(term => (
                  <button key={term} onClick={() => handleQuick(term)} className="px-4 py-2 bg-gray-soft rounded-full text-sm font-medium text-dark hover:bg-primary transition-colors">
                    {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Safe area spacer */}
            <div className="h-2" />
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden">
        <div className="flex items-center justify-around h-16">
          {/* Regular nav items */}
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const isCart = label === 'Cart';
            const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={label}
                href={href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 relative transition-colors ${
                  isActive ? 'text-secondary' : 'text-gray-mid'
                }`}
              >
                <div className="relative">
                  <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                  {isCart && count > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-primary text-dark text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {count > 9 ? '9+' : count}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium">{label}</span>
                {isActive && <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-secondary rounded-full" />}
              </Link>
            );
          })}

          {/* Search button — opens overlay, never navigates */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-gray-mid hover:text-secondary transition-colors"
          >
            <FiSearch size={22} strokeWidth={1.8} />
            <span className="text-[10px] font-medium">Search</span>
          </button>
        </div>
      </nav>
    </>
  );
}
