/**
 * categoryConfig.js — Storefront edition
 *
 * Central configuration for all product categories.
 * Add a new entry here to support any future category without touching components.
 *
 * Structure per category:
 *   label         — human-readable display name
 *   emoji         — icon for UI
 *   color         — Tailwind color token used for accents
 *   filters       — filter panels shown in the sidebar on the categories page
 *   infoSections  — structured info panels on the product detail page
 *   attributeDisplay — which attribute names to surface prominently
 *   tabs          — extra detail tabs beyond the default description/reviews
 */

export const CATEGORY_CONFIG = {

  // ── NUTS & DRY FRUITS ────────────────────────────────────────
  nuts: {
    label: 'Nuts & Dry Fruits',
    emoji: '🥜',
    color: 'amber',
    filters: [
      { key: 'brand',    label: 'Brand',        type: 'checkbox' },
      { key: 'weight',   label: 'Weight / Pack', type: 'checkbox',
        values: ['50g', '100g', '250g', '500g', '1kg', '2kg', '5kg'] },
      { key: 'Nut Type', label: 'Nut Type',     type: 'checkbox',
        values: ['Almonds', 'Cashews', 'Pistachios', 'Walnuts', 'Raisins', 'Dates', 'Peanuts', 'Mixed Nuts', 'Seeds'] },
      { key: 'Processing', label: 'Raw / Roasted', type: 'checkbox',
        values: ['Raw', 'Roasted', 'Dry Roasted'] },
      { key: 'Salted',   label: 'Salted',       type: 'checkbox',
        values: ['Salted', 'Unsalted'] },
      { key: 'Organic',  label: 'Organic',      type: 'checkbox',
        values: ['Organic', 'Non-Organic'] },
      { key: 'Origin',   label: 'Origin',       type: 'checkbox' },
    ],
    infoSections: [
      { id: 'product-details', label: 'Product Details', fields: [
          'Nut Type', 'Grade', 'Origin', 'Country of Origin', 'Processing Type',
          'Roasting Level', 'Skin', 'Form',
      ]},
      { id: 'nutrition', label: 'Nutritional Information', fields: [
          'Calories', 'Protein', 'Fat', 'Carbohydrates', 'Fiber', 'Sugar',
          'Serving Size',
      ]},
      { id: 'food-info', label: 'Food Information', fields: [
          'Ingredients', 'Allergens', 'Shelf Life', 'Expiry Date',
          'Storage Instructions', 'Packaging Type',
      ]},
    ],
    attributeDisplay: ['Weight', 'Processing', 'Salted', 'Flavour'],
    tabs: ['nutrition', 'storage'],
  },

  // ── GROCERY ──────────────────────────────────────────────────
  grocery: {
    label: 'Grocery',
    emoji: '🛒',
    color: 'green',
    filters: [
      { key: 'brand',     label: 'Brand',       type: 'checkbox' },
      { key: 'Pack Size', label: 'Pack Size',   type: 'checkbox',
        values: ['250g', '500g', '1kg', '2kg', '5kg', '10kg', '25kg', '500ml', '1L', '2L'] },
      { key: 'Organic',   label: 'Organic',     type: 'checkbox', values: ['Organic'] },
      { key: 'Vegetarian', label: 'Dietary',    type: 'checkbox',
        values: ['Vegetarian', 'Vegan', 'Gluten Free', 'Sugar Free'] },
      { key: 'Flavour',   label: 'Flavour',     type: 'checkbox' },
    ],
    infoSections: [
      { id: 'product-details', label: 'Product Details', fields: [
          'Pack Size', 'Unit', 'Flavour', 'Variant', 'Country of Origin',
      ]},
      { id: 'food-flags', label: 'Food Type', fields: [
          'Vegetarian', 'Vegan', 'Organic', 'Gluten Free', 'Sugar Free',
          'Preservative Free',
      ]},
      { id: 'nutrition', label: 'Nutritional Information', fields: [
          'Calories', 'Protein', 'Fat', 'Carbohydrates', 'Fiber', 'Sugar',
          'Sodium', 'Serving Size',
      ]},
      { id: 'food-info', label: 'Food Information', fields: [
          'Ingredients', 'Allergens', 'Manufacturing Date', 'Expiry Date',
          'Best Before', 'Shelf Life', 'Batch Number', 'Storage Instructions',
          'Preparation Instructions',
      ]},
    ],
    attributeDisplay: ['Pack Size', 'Flavour', 'Variant'],
    tabs: ['nutrition', 'ingredients', 'storage'],
  },

  // ── PERFUMES ─────────────────────────────────────────────────
  perfumes: {
    label: 'Perfumes',
    emoji: '🌸',
    color: 'purple',
    filters: [
      { key: 'brand',      label: 'Brand',           type: 'checkbox' },
      { key: 'Gender',     label: 'Gender',          type: 'checkbox',
        values: ['Men', 'Women', 'Unisex'] },
      { key: 'Fragrance Type', label: 'Fragrance Type', type: 'checkbox',
        values: ['Eau de Parfum', 'Eau de Toilette', 'Eau de Cologne', 'Perfume Oil', 'Attar', 'Body Mist'] },
      { key: 'Volume',     label: 'Volume',          type: 'checkbox',
        values: ['30ml', '50ml', '75ml', '100ml', '150ml', '200ml'] },
      { key: 'Scent Family', label: 'Scent Family',  type: 'checkbox',
        values: ['Floral', 'Woody', 'Citrus', 'Fresh', 'Oriental', 'Fruity', 'Aquatic', 'Spicy', 'Musky', 'Gourmand'] },
      { key: 'Occasion',   label: 'Occasion',        type: 'checkbox',
        values: ['Casual', 'Formal', 'Evening', 'Outdoor', 'Office'] },
      { key: 'Season',     label: 'Season',          type: 'checkbox',
        values: ['Summer', 'Winter', 'Spring', 'Autumn', 'All Seasons'] },
    ],
    infoSections: [
      { id: 'fragrance-profile', label: 'Fragrance Profile', fields: [
          'Fragrance Type', 'Gender', 'Scent Family', 'Longevity', 'Sillage',
          'Occasion', 'Season',
      ]},
      { id: 'fragrance-notes', label: 'Fragrance Notes', fields: [
          'Top Notes', 'Middle Notes', 'Heart Notes', 'Base Notes',
      ]},
      { id: 'product-details', label: 'Product Details', fields: [
          'Volume', 'Concentration', 'Country of Origin', 'Manufacturer',
          'Importer', 'Alcohol Content',
      ]},
      { id: 'usage-info', label: 'Usage & Storage', fields: [
          'Usage Instructions', 'Storage Instructions', 'Safety Information',
      ]},
    ],
    attributeDisplay: ['Volume', 'Gender', 'Fragrance Type', 'Scent Family'],
    tabs: ['fragrance-notes', 'usage'],
  },

  // ── TOYS ─────────────────────────────────────────────────────
  toys: {
    label: 'Toys',
    emoji: '🧸',
    color: 'blue',
    filters: [
      { key: 'brand',       label: 'Brand',        type: 'checkbox' },
      { key: 'Age Group',   label: 'Age Group',    type: 'checkbox',
        values: ['0–3 Months', '3–6 Months', '6–12 Months', '1–2 Years', '2–3 Years', '3–5 Years', '5–8 Years', '8–12 Years', '12+ Years'] },
      { key: 'Toy Type',    label: 'Toy Type',     type: 'checkbox',
        values: ['Educational', 'Remote Control', 'Building Blocks', 'Puzzles', 'Board Games', 'Dolls', 'Action Figures', 'Soft Toys', 'Outdoor', 'Electronic'] },
      { key: 'Material',    label: 'Material',     type: 'checkbox',
        values: ['Plastic', 'Wood', 'Fabric', 'Metal', 'Rubber', 'Foam'] },
      { key: 'Color',       label: 'Color',        type: 'checkbox' },
      { key: 'Educational', label: 'Educational',  type: 'checkbox', values: ['Yes'] },
      { key: 'Battery Required', label: 'Battery', type: 'checkbox',
        values: ['Yes', 'No'] },
      { key: 'Indoor/Outdoor', label: 'Indoor/Outdoor', type: 'checkbox',
        values: ['Indoor', 'Outdoor', 'Both'] },
    ],
    infoSections: [
      { id: 'toy-details', label: 'Toy Details', fields: [
          'Toy Type', 'Age Group', 'Recommended Age', 'Material', 'Color',
          'Theme', 'Character', 'Gender',
      ]},
      { id: 'play-info', label: 'Play Information', fields: [
          'Number of Pieces', 'Number of Players', 'Playing Time',
          'Assembly Required', 'Assembly Time', 'Educational Skills',
          'Indoor/Outdoor', 'Skill Type',
      ]},
      { id: 'battery-info', label: 'Battery Information', fields: [
          'Battery Required', 'Battery Type', 'Battery Included',
      ]},
      { id: 'safety', label: 'Safety Information', fields: [
          'Recommended Age', 'Choking Hazard', 'Safety Instructions',
          'Non-Toxic', 'Certifications', 'Adult Supervision',
      ]},
    ],
    attributeDisplay: ['Age Group', 'Color', 'Material', 'Toy Type'],
    tabs: ['safety', 'play-info'],
  },

  // ── GENERIC FALLBACK ─────────────────────────────────────────
  // Used for: appliances, beauty, health, clothing, electronics, other, etc.
  _default: {
    label: 'Products',
    emoji: '📦',
    color: 'secondary',
    filters: [
      { key: 'brand', label: 'Brand', type: 'checkbox' },
    ],
    infoSections: [
      { id: 'product-details', label: 'Product Details', fields: [] },
    ],
    attributeDisplay: [],
    tabs: [],
  },
};

/** Get config for a category slug, falling back to _default */
export function getCategoryConfig(slug) {
  return CATEGORY_CONFIG[slug?.toLowerCase()] || CATEGORY_CONFIG._default;
}

/** All known category slugs (excluding _default) */
export const ALL_CATEGORIES = Object.keys(CATEGORY_CONFIG).filter(k => k !== '_default');

/** All categories as [slug, config] pairs for iteration */
export const CATEGORY_ENTRIES = ALL_CATEGORIES.map(k => [k, CATEGORY_CONFIG[k]]);
