'use client';
import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import CategoryFilters from '@/components/CategoryFilters';
import { useLiveProducts } from '@/lib/liveProducts';
import { CATEGORY_CONFIG, getCategoryConfig } from '@/lib/categoryConfig';
import { FiFilter, FiX } from 'react-icons/fi';
import MobileTopBar from '@/components/MobileTopBar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const SORT_OPTIONS = [
  { value: 'default',    label: 'Relevance' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Customer Rating' },
  { value: 'discount',   label: 'Best Discount' },
];

// All known categories for the nav strip
const ALL_CATS = [
  { value: 'nuts',        label: '🥜 Nuts & Dry Fruits' },
  { value: 'grocery',     label: '🛒 Grocery' },
  { value: 'perfumes',    label: '🌸 Perfumes' },
  { value: 'toys',        label: '🧸 Toys' },
  { value: 'foods',       label: '🍎 Foods' },
  { value: 'appliances',  label: '🏠 Appliances' },
  { value: 'supermarket', label: '🛒 Supermarket' },
  { value: 'beauty',      label: '💄 Beauty' },
  { value: 'health',      label: '💊 Health' },
];

function CategoriesContent() {
  const params = useSearchParams();
  const catParam   = params.get('cat');
  const search     = params.get('search');
  const filter     = params.get('filter');
  const brandParam = params.get('brand');

  const [sort, setSort]             = useState('default');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedCat, setSelectedCat] = useState(catParam || '');
  const [filterOpen, setFilterOpen] = useState(false);
  // Dynamic attribute filters: { [filterKey]: Set<string> }
  const [attrFilters, setAttrFilters] = useState({});

  const { products: allProducts } = useLiveProducts();

  const config = getCategoryConfig(selectedCat);

  // Products pre-filtered to the selected category (for filter value enumeration)
  const catProducts = useMemo(() => (
    selectedCat ? allProducts.filter(p => p.category === selectedCat) : allProducts
  ), [allProducts, selectedCat]);

  // Full filtered + sorted list
  const filtered = useMemo(() => {
    let list = [...allProducts];

    // Text search
    if (search) list = list.filter(p =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.brand?.toLowerCase().includes(search.toLowerCase())
    );
    // Category
    if (selectedCat) list = list.filter(p => p.category === selectedCat);
    // Brand URL param
    if (brandParam) list = list.filter(p => p.brand?.toLowerCase() === brandParam.toLowerCase());
    // Quick filter flags
    if (filter === 'trending')   list = list.filter(p => p.trending);
    if (filter === 'flash')      list = list.filter(p => p.flashSale);
    if (filter === 'deals')      list = list.filter(p => p.originalPrice && ((p.originalPrice - p.price) / p.originalPrice) > 0.15);
    if (filter === 'new')        list = list.slice(0, 8);
    if (filter === 'bestseller') list = list.filter(p => p.bestseller);
    // Price
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Dynamic attribute filters
    Object.entries(attrFilters).forEach(([key, values]) => {
      if (!values || values.size === 0) return;
      list = list.filter(p => {
        // Check brand field directly
        if (key === 'brand') return values.has(p.brand);
        // Check product.attributes array
        const attrMatch = (p.attributes || []).some(a => a.name === key && (a.values || []).some(v => values.has(v)));
        // Check product.customFields
        const cfMatch = (p.customFields || []).some(cf => cf.key === key && values.has(cf.value));
        return attrMatch || cfMatch;
      });
    });

    // Sort
    if (sort === 'price_asc')  list.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    else if (sort === 'discount') list.sort((a, b) => {
      const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
      const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
      return db - da;
    });
    return list;
  }, [allProducts, search, selectedCat, brandParam, filter, priceRange, attrFilters, sort]);

  const title = search
    ? `Results for "${search}"`
    : selectedCat
      ? (config?.label || selectedCat)
      : brandParam
        ? `Brand: ${brandParam}`
        : 'All Products';

  const handleFilterChange = (key, val, checked) => {
    setAttrFilters(prev => {
      const next = { ...prev };
      if (!next[key]) next[key] = new Set();
      else next[key] = new Set(next[key]);
      checked ? next[key].add(val) : next[key].delete(val);
      return next;
    });
  };

  const handleClearAll = () => {
    setAttrFilters({});
    setPriceRange([0, 10000]);
  };

  const handleCatChange = (cat) => {
    setSelectedCat(cat);
    setAttrFilters({});
  };

  const activeFilterCount = Object.values(attrFilters).reduce((s, v) => s + v.size, 0);

  return (
    <>
      <MobileTopBar />
      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* Category nav strip */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5 scrollbar-hide">
          <button
            onClick={() => handleCatChange('')}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${!selectedCat ? 'bg-primary text-dark' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All
          </button>
          {ALL_CATS.map(c => (
            <button
              key={c.value}
              onClick={() => handleCatChange(c.value)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${selectedCat === c.value ? 'bg-primary text-dark' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Header row */}
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold text-dark">{title}</h1>
            <p className="text-sm text-gray-mid">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 border border-gray-200 bg-white px-4 py-2 rounded-lg text-sm font-medium hover:border-primary transition-colors md:hidden"
            >
              <FiFilter size={14} />
              Filters {activeFilterCount > 0 && <span className="bg-primary text-dark text-xs px-1.5 py-0.5 rounded-full">{activeFilterCount}</span>}
            </button>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="border border-gray-200 bg-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(attrFilters).flatMap(([key, vals]) =>
              [...vals].map(val => (
                <span
                  key={`${key}-${val}`}
                  className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-sm text-dark"
                >
                  {val}
                  <button onClick={() => handleFilterChange(key, val, false)}><FiX size={12} /></button>
                </span>
              ))
            )}
            <button onClick={handleClearAll} className="text-xs text-secondary hover:underline px-2">Clear all</button>
          </div>
        )}

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className={`w-64 flex-shrink-0 ${filterOpen ? 'block' : 'hidden'} md:block`}>
            <CategoryFilters
              products={catProducts}
              activeCategory={selectedCat}
              activeFilters={attrFilters}
              priceRange={priceRange}
              onFilterChange={handleFilterChange}
              onPriceChange={setPriceRange}
              onClearAll={handleClearAll}
            />
          </aside>

          {/* Product grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <h3 className="text-xl font-bold text-dark mb-2">No products found</h3>
                <p className="text-gray-mid">Try adjusting your filters or search query</p>
                {activeFilterCount > 0 && (
                  <button onClick={handleClearAll} className="mt-4 btn-secondary text-sm">Clear Filters</button>
                )}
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
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <CategoriesContent />
    </Suspense>
  );
}
