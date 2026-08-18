'use client';
/**
 * CategoryFilters — dynamic filter sidebar driven by categoryConfig.
 * Reads the category config for the active category and renders
 * the appropriate filter checkboxes / options.
 *
 * Works for any category; unknown categories show generic price + brand filters.
 */
import { useMemo } from 'react';
import { getCategoryConfig } from '@/lib/categoryConfig';

export default function CategoryFilters({
  products,           // full product list for this category (to derive live values)
  activeCategory,     // current category slug
  activeFilters,      // { [key]: Set<string> }
  priceRange,         // [min, max]
  onFilterChange,     // (key, value, checked) => void
  onPriceChange,      // ([min, max]) => void
  onClearAll,         // () => void
}) {
  const config = getCategoryConfig(activeCategory);

  // Derive live brand list from products
  const liveBrands = useMemo(() => (
    [...new Set(products.map(p => p.brand).filter(Boolean))].sort()
  ), [products]);

  // Derive live values for attribute-based filters
  const liveAttrValues = useMemo(() => {
    const map = {};
    products.forEach(p => {
      // From structured attributes array
      (p.attributes || []).forEach(attr => {
        if (!map[attr.name]) map[attr.name] = new Set();
        (attr.values || []).forEach(v => map[attr.name].add(v));
      });
      // From customFields array
      (p.customFields || []).forEach(cf => {
        if (!map[cf.key]) map[cf.key] = new Set();
        if (cf.value) map[cf.key].add(cf.value);
      });
    });
    return map;
  }, [products]);

  const activeCount = Object.values(activeFilters).reduce((sum, s) => sum + s.size, 0);

  const isChecked = (key, val) => activeFilters[key]?.has(val);

  const renderFilter = (filter) => {
    // Decide value list: use config values OR live values, whichever is richer
    let values = filter.values || [];
    if (filter.key === 'brand') {
      values = liveBrands;
    } else if (values.length === 0 && liveAttrValues[filter.key]) {
      values = [...liveAttrValues[filter.key]].sort();
    } else if (liveAttrValues[filter.key]) {
      // merge config values with live values
      values = [...new Set([...values, ...liveAttrValues[filter.key]])];
    }
    if (values.length === 0) return null;

    return (
      <div key={filter.key} className="mb-5">
        <h4 className="font-semibold text-sm text-dark mb-2">{filter.label}</h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {values.map(val => (
            <label key={val} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={isChecked(filter.key, val)}
                onChange={e => onFilterChange(filter.key, val, e.target.checked)}
                className="w-4 h-4 accent-primary flex-shrink-0"
              />
              <span className="text-sm text-gray-600 group-hover:text-dark transition-colors">{val}</span>
            </label>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="card p-4 sticky top-24">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-dark">Filters</h3>
        {activeCount > 0 && (
          <button onClick={onClearAll} className="text-secondary text-xs hover:underline">
            Clear All ({activeCount})
          </button>
        )}
      </div>

      {/* Category-specific attribute filters */}
      {(config?.filters || []).map(f => renderFilter(f))}

      {/* Price Range — always shown */}
      <div className="mb-5">
        <h4 className="font-semibold text-sm text-dark mb-2">Price Range</h4>
        <div className="flex items-center gap-2 mb-2">
          <input
            type="number"
            value={priceRange[0]}
            onChange={e => onPriceChange([+e.target.value, priceRange[1]])}
            className="input-field w-20 text-xs py-1.5"
            placeholder="Min"
          />
          <span className="text-gray-400">—</span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={e => onPriceChange([priceRange[0], +e.target.value])}
            className="input-field w-20 text-xs py-1.5"
            placeholder="Max"
          />
        </div>
        <input
          type="range"
          min="0" max="10000"
          value={priceRange[1]}
          onChange={e => onPriceChange([priceRange[0], +e.target.value])}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
          <span>₹0</span><span>₹{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Quick Filters */}
      <div>
        <h4 className="font-semibold text-sm text-dark mb-2">Quick Filters</h4>
        <div className="flex flex-wrap gap-2">
          {[
            { label: '⚡ Flash Sale', val: 'flash' },
            { label: '🔥 Trending', val: 'trending' },
            { label: '💰 Best Deals', val: 'deals' },
            { label: '🆕 New Arrivals', val: 'new' },
          ].map(f => (
            <a
              key={f.val}
              href={`/categories?filter=${f.val}`}
              className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-dark hover:bg-primary transition-colors"
            >
              {f.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
