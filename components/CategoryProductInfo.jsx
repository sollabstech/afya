'use client';
/**
 * CategoryProductInfo — renders category-specific structured info panels
 * on the product detail page.
 *
 * Reads product.customFields (array of {key, value}) and product.attributes
 * (array of {name, values[]}) and presents them using the category config.
 *
 * For unknown categories it falls back to showing whatever customFields exist.
 */
import { getCategoryConfig } from '@/lib/categoryConfig';

// Icon map for common field keys
const FIELD_ICONS = {
  'Top Notes': '🎵', 'Middle Notes': '🌸', 'Heart Notes': '🌸', 'Base Notes': '🌲',
  'Calories': '🔥', 'Protein': '💪', 'Fat': '🫙', 'Carbohydrates': '🌾',
  'Fiber': '🥦', 'Sugar': '🍬', 'Sodium': '🧂', 'Serving Size': '⚖️',
  'Ingredients': '📋', 'Allergens': '⚠️', 'Expiry Date': '📅', 'Manufacturing Date': '🏭',
  'Storage Instructions': '❄️', 'Shelf Life': '⏳', 'Safety Instructions': '🦺',
  'Recommended Age': '👶', 'Battery Required': '🔋', 'Battery Included': '🔋',
  'Non-Toxic': '✅', 'Adult Supervision': '👁️', 'Assembly Required': '🔧',
  'Longevity': '⏱️', 'Sillage': '💨', 'Occasion': '🎉', 'Season': '🌤️',
  'Country of Origin': '🌍', 'Manufacturer': '🏭', 'Importer': '📦',
  'Organic': '🌿', 'Vegetarian': '🥦', 'Vegan': '🌱', 'Gluten Free': '🚫',
  'Indoor/Outdoor': '🏠',
};

// Food flag pills for grocery/nuts
const FOOD_FLAGS = ['Vegetarian', 'Vegan', 'Organic', 'Gluten Free', 'Sugar Free', 'Preservative Free'];
const FLAG_COLORS = {
  'Vegetarian': 'bg-green-100 text-green-800',
  'Vegan': 'bg-lime-100 text-lime-800',
  'Organic': 'bg-emerald-100 text-emerald-800',
  'Gluten Free': 'bg-yellow-100 text-yellow-800',
  'Sugar Free': 'bg-blue-100 text-blue-800',
  'Preservative Free': 'bg-purple-100 text-purple-800',
};

function fieldIcon(key) {
  return FIELD_ICONS[key] || '•';
}

// Build a lookup from customFields and attributes
function buildFieldMap(product) {
  const map = {};
  (product.customFields || []).forEach(cf => {
    if (cf.key && cf.value) map[cf.key] = cf.value;
  });
  (product.attributes || []).forEach(attr => {
    if (attr.name && attr.values?.length > 0) {
      map[attr.name] = attr.values.join(', ');
    }
  });
  return map;
}

function NutritionTable({ fields, fieldMap }) {
  const nutriKeys = ['Calories', 'Protein', 'Fat', 'Carbohydrates', 'Fiber', 'Sugar', 'Sodium'];
  const rows = nutriKeys.filter(k => fieldMap[k]);
  if (rows.length === 0) return null;
  const serving = fieldMap['Serving Size'];
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="bg-dark text-white px-4 py-2">
        <p className="font-bold text-sm">Nutritional Information</p>
        {serving && <p className="text-xs text-gray-300">Per serving: {serving}</p>}
      </div>
      <table className="w-full text-sm">
        <tbody className="divide-y divide-gray-100">
          {rows.map(key => (
            <tr key={key}>
              <td className="px-4 py-2 text-gray-600">{key}</td>
              <td className="px-4 py-2 text-right font-semibold text-dark">{fieldMap[key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InfoSection({ section, fieldMap }) {
  const hasData = section.fields.some(f => fieldMap[f]);
  if (!hasData) return null;

  // Special rendering for nutrition section
  if (section.id === 'nutrition') {
    return <NutritionTable fields={section.fields} fieldMap={fieldMap} />;
  }

  // Special rendering for fragrance notes
  if (section.id === 'fragrance-notes') {
    const noteTypes = [
      { key: 'Top Notes',    label: 'Top Notes',    sub: 'First impression',  color: 'bg-yellow-50 border-yellow-200' },
      { key: 'Middle Notes', label: 'Heart Notes',  sub: 'Core character',    color: 'bg-pink-50 border-pink-200' },
      { key: 'Heart Notes',  label: 'Heart Notes',  sub: 'Core character',    color: 'bg-pink-50 border-pink-200' },
      { key: 'Base Notes',   label: 'Base Notes',   sub: 'Lasting impression', color: 'bg-amber-50 border-amber-200' },
    ];
    const present = noteTypes.filter((n, i, arr) => fieldMap[n.key] && arr.findIndex(x => x.key === n.key) === i);
    if (present.length === 0) return null;
    return (
      <div>
        <h3 className="font-bold text-dark mb-3">Fragrance Notes</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {present.map(n => (
            <div key={n.key} className={`border rounded-xl p-3 ${n.color}`}>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{n.label}</p>
              <p className="text-sm font-medium text-dark">{fieldMap[n.key]}</p>
              <p className="text-[10px] text-gray-400 mt-1">{n.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: key-value grid
  const visibleFields = section.fields.filter(f => fieldMap[f]);
  return (
    <div>
      <h3 className="font-bold text-dark mb-3">{section.label}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {visibleFields.map(key => (
          <div key={key} className="flex items-start gap-2 py-2 border-b border-gray-50">
            <span className="text-base flex-shrink-0 w-6 text-center">{fieldIcon(key)}</span>
            <div className="min-w-0">
              <p className="text-xs text-gray-400">{key}</p>
              <p className="text-sm font-medium text-dark break-words">{fieldMap[key]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CategoryProductInfo({ product }) {
  if (!product) return null;
  const config = getCategoryConfig(product.category);
  const fieldMap = buildFieldMap(product);

  // Check if there's anything to show
  const hasCustomData = Object.keys(fieldMap).length > 0;
  if (!hasCustomData) return null;

  // Food flags (for grocery/nuts)
  const presentFlags = FOOD_FLAGS.filter(f => {
    const v = fieldMap[f];
    return v && v !== 'No' && v !== 'Non-Organic' && v !== 'Non-Vegetarian';
  });

  // Fragrance quick stats (for perfumes)
  const isFragrance = product.category === 'perfumes';
  const isToy = product.category === 'toys';
  const isFood = ['grocery', 'nuts', 'foods', 'supermarket'].includes(product.category);

  return (
    <div className="space-y-6">
      {/* Food flags */}
      {isFood && presentFlags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presentFlags.map(f => (
            <span key={f} className={`px-3 py-1 rounded-full text-xs font-semibold ${FLAG_COLORS[f] || 'bg-gray-100 text-gray-700'}`}>
              {f === 'Vegetarian' ? '🥦' : f === 'Vegan' ? '🌱' : f === 'Organic' ? '🌿' : '✓'} {f}
            </span>
          ))}
        </div>
      )}

      {/* Fragrance quick profile */}
      {isFragrance && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { key: 'Gender', label: 'Gender', icon: '👤' },
            { key: 'Fragrance Type', label: 'Type', icon: '🏷️' },
            { key: 'Scent Family', label: 'Scent Family', icon: '🌸' },
            { key: 'Longevity', label: 'Longevity', icon: '⏱️' },
          ].filter(i => fieldMap[i.key]).map(item => (
            <div key={item.key} className="bg-purple-50 border border-purple-100 rounded-xl p-3 text-center">
              <span className="text-2xl">{item.icon}</span>
              <p className="text-xs text-gray-400 mt-1">{item.label}</p>
              <p className="text-sm font-semibold text-dark mt-0.5">{fieldMap[item.key]}</p>
            </div>
          ))}
        </div>
      )}

      {/* Toy age group callout */}
      {isToy && fieldMap['Age Group'] && (
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
          <span className="text-3xl">👶</span>
          <div>
            <p className="text-xs text-blue-500 font-medium">Recommended Age</p>
            <p className="text-lg font-bold text-dark">{fieldMap['Age Group'] || fieldMap['Recommended Age']}</p>
          </div>
          {fieldMap['Choking Hazard'] && (
            <div className="ml-auto bg-red-100 border border-red-200 rounded-lg px-3 py-2 text-right">
              <p className="text-xs font-bold text-red-700">⚠️ Choking Hazard</p>
              <p className="text-xs text-red-500">{fieldMap['Choking Hazard']}</p>
            </div>
          )}
        </div>
      )}

      {/* All info sections from config */}
      {(config?.infoSections || []).map(section => (
        <InfoSection key={section.id} section={section} fieldMap={fieldMap} />
      ))}

      {/* Fallback: show any custom fields not covered by config sections */}
      {!config && Object.keys(fieldMap).length > 0 && (
        <div>
          <h3 className="font-bold text-dark mb-3">Product Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.entries(fieldMap).map(([key, val]) => (
              <div key={key} className="flex items-start gap-2 py-2 border-b border-gray-50">
                <span className="text-base flex-shrink-0 w-6 text-center">{fieldIcon(key)}</span>
                <div>
                  <p className="text-xs text-gray-400">{key}</p>
                  <p className="text-sm font-medium text-dark">{val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
