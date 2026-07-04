'use client';
import { useCart } from '@/context/CartContext';
import { COMBO_OFFERS } from '@/lib/mockData';

export default function ComboOffers() {
  const { addToCart } = useCart();

  const handleAdd = (combo) => {
    addToCart({
      id: combo.id,
      name: combo.title,
      price: combo.price,
      originalPrice: combo.originalPrice,
      emoji: combo.emoji,
      category: 'combo',
    }, 1);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="section-title">🎁 Combo Offers</h2>
          <p className="text-sm text-gray-mid">Save more with bundled deals</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {COMBO_OFFERS.map(combo => {
          const discount = Math.round(((combo.originalPrice - combo.price) / combo.originalPrice) * 100);
          return (
            <div key={combo.id} className="card p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <span className="text-4xl">{combo.emoji}</span>
                <span className="badge bg-green-500 text-white text-xs px-2 py-1">{combo.badge}</span>
              </div>
              <h3 className="font-bold text-dark text-base mb-1">{combo.title}</h3>
              <p className="text-xs text-gray-mid mb-2">{combo.desc}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {combo.items.map(item => (
                  <span key={item} className="text-[10px] bg-white border border-gray-200 px-2 py-0.5 rounded-full text-gray-600">{item}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-dark text-lg">₹{combo.price}</span>
                  <span className="text-xs text-gray-mid line-through ml-2">₹{combo.originalPrice}</span>
                </div>
                <button onClick={() => handleAdd(combo)} className="btn-primary px-4 py-1.5 text-sm">Add</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
