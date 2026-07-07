'use client';
import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { useLiveProducts } from '@/lib/liveProducts';
import { FiFilter } from 'react-icons/fi';
import MobileTopBar from '@/components/MobileTopBar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const CATEGORY_LABELS = {
  toys: '🧸 Toys',
  foods: '🍎 Foods',
  appliances: '🏠 Home Appliances',
  supermarket: '🛒 Supermarket',
};

const SORT_OPTIONS = [
  { value: 'default', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Best Discount' },
];

function CategoriesContent() {
  const params = useSearchParams();
  const cat = params.get('cat');
  const search = params.get('search');
  const filter = params.get('filter');
  const brand = params.get('brand');

  const [sort, setSort] = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedCat, setSelectedCat] = useState(cat || '');
  const [filterOpen, setFilterOpen] = useState(false);
  const { products: allProducts } = useLiveProducts();

  const filtered = useMemo(() => {
    let list = [...allProducts];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase()));
    if (selectedCat) list = list.filter(p => p.category === selectedCat);
    if (brand) list = list.filter(p => p.brand?.toLowerCase() === brand.toLowerCase());
    if (filter === 'trending') list = list.filter(p => p.trending);
    if (filter === 'flash') list = list.filter(p => p.flashSale);
    if (filter === 'deals') list = list.filter(p => p.originalPrice && ((p.originalPrice - p.price) / p.originalPrice) > 0.15);
    if (filter === 'new') list = list.slice(0, 8);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sort === 'discount') list.sort((a, b) => {
      const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
      const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
      return db - da;
    });
    return list;
  }, [allProducts, search, selectedCat, brand, filter, priceRange, sort]);

  const title = search ? `Results for "${search}"` : selectedCat ? CATEGORY_LABELS[selectedCat] : brand ? `Brand: ${brand}` : 'All Products';

  return (
    <>
      <MobileTopBar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-dark">{title}</h1>
            <p className="text-sm text-gray-mid">{filtered.length} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setFilterOpen(!filterOpen)} className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2 rounded-lg text-sm font-medium hover:border-primary transition-colors md:hidden">
              <FiFilter size={14} /> Filters
            </button>
            <select value={sort} onChange={e => setSort(e.target.value)} className="border border-gray-200 bg-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          <aside className={`w-64 flex-shrink-0 ${filterOpen ? 'block' : 'hidden'} md:block`}>
            <div className="card p-4 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-dark">Filters</h3>
                <button onClick={() => { setSelectedCat(''); setPriceRange([0, 10000]); }} className="text-secondary text-xs">Clear All</button>
              </div>
              <div className="mb-6">
                <h4 className="font-semibold text-sm text-dark mb-3">Category</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="cat" value="" checked={selectedCat === ''} onChange={() => setSelectedCat('')} className="accent-primary" />
                    <span className="text-sm">All Categories</span>
                  </label>
                  {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="cat" value={key} checked={selectedCat === key} onChange={() => setSelectedCat(key)} className="accent-primary" />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <h4 className="font-semibold text-sm text-dark mb-3">Price Range</h4>
                <div className="flex items-center gap-2 mb-2">
                  <input type="number" value={priceRange[0]} onChange={e => setPriceRange([+e.target.value, priceRange[1]])} className="input-field w-20 text-xs py-1.5" placeholder="Min" />
                  <span className="text-gray-mid">—</span>
                  <input type="number" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="input-field w-20 text-xs py-1.5" placeholder="Max" />
                </div>
                <input type="range" min="0" max="10000" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-full accent-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-dark mb-3">Quick Filters</h4>
                <div className="flex flex-wrap gap-2">
                  {[{ label: '⚡ Flash Sale', val: 'flash' }, { label: '🔥 Trending', val: 'trending' }, { label: '💰 Best Deals', val: 'deals' }].map(f => (
                    <a key={f.val} href={`/categories?filter=${f.val}`} className="badge bg-gray-100 text-dark hover:bg-primary transition-colors cursor-pointer text-xs py-1">{f.label}</a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <h3 className="text-xl font-bold text-dark mb-2">No products found</h3>
                <p className="text-gray-mid">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <CategoriesContent />
    </Suspense>
  );
}
