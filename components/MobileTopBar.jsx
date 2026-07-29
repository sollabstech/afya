'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiSearch, FiMapPin } from 'react-icons/fi';

export default function MobileTopBar() {
  const [search, setSearch] = useState('');
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) router.push(`/categories?search=${encodeURIComponent(search.trim())}`);
  };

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
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search products..."
          autoComplete="off"
          className="w-full bg-white rounded-lg pl-4 pr-10 py-2 text-sm text-dark focus:outline-none"
        />
        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-mid">
          <FiSearch size={16} />
        </button>
      </form>
    </div>
  );
}
