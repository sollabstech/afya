'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiGrid, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';
import { useCart } from '@/context/CartContext';

const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: FiHome },
  { label: 'Categories', href: '/categories', icon: FiGrid },
  { label: 'Search', href: '/categories', icon: FiSearch },
  { label: 'Cart', href: '/cart', icon: FiShoppingCart },
  { label: 'Account', href: '/account', icon: FiUser },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden">
      <div className="flex items-center justify-around h-16">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isCart = label === 'Cart';
          const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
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
      </div>
    </nav>
  );
}
