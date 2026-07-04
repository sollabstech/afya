import Link from 'next/link';
import { MOCK_PRODUCTS } from '@/lib/mockData';
import ProductCard from '@/components/ProductCard';

const CAMPAIGNS = {
  'summer-sale': { title: '☀️ Summer Sale', subtitle: 'Up to 50% off on selected items', color: 'from-orange-400 to-yellow-400', filter: p => p.flashSale || p.trending },
  'toy-fest': { title: '🧸 Toy Festival', subtitle: 'Best deals on all toys for kids', color: 'from-blue-400 to-purple-500', filter: p => p.category === 'toys' },
  'kitchen-deals': { title: '🍳 Kitchen Deals', subtitle: 'Premium appliances at great prices', color: 'from-green-400 to-teal-500', filter: p => p.category === 'appliances' },
  'grocery-fresh': { title: '🥬 Fresh Grocery', subtitle: 'Farm-fresh foods delivered to you', color: 'from-green-500 to-emerald-400', filter: p => p.category === 'foods' },
};

export function generateStaticParams() {
  return Object.keys(CAMPAIGNS).map(slug => ({ slug }));
}

export default function CampaignPage({ params }) {
  const campaign = CAMPAIGNS[params.slug];

  if (!campaign) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl mb-4">🚫</p>
      <h2 className="text-xl font-bold text-dark mb-2">Campaign not found</h2>
      <Link href="/" className="btn-primary mt-3">Go Home</Link>
    </div>
  );

  const products = MOCK_PRODUCTS.filter(campaign.filter);

  return (
    <div>
      {/* Hero */}
      <div className={`bg-gradient-to-r ${campaign.color} py-16 px-4`}>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-3">{campaign.title}</h1>
          <p className="text-white/90 text-xl mb-6">{campaign.subtitle}</p>
          <Link href="/categories" className="inline-flex items-center gap-2 bg-white text-dark font-bold px-8 py-3 rounded-xl hover:scale-105 transition-transform shadow-lg">
            Shop Now →
          </Link>
        </div>
      </div>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-dark mb-6">Featured Products</h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <p className="text-center text-gray-mid py-12">No products in this campaign yet.</p>
        )}
      </div>
    </div>
  );
}
