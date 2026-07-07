import HeroBanner from '@/components/HeroBanner';
import DealsGrid from '@/components/DealsGrid';
import FeaturedCategories from '@/components/FeaturedCategories';
import TrendingProducts from '@/components/TrendingProducts';
import BestDeals from '@/components/BestDeals';
import FlashSales from '@/components/FlashSales';
import PopularBrands from '@/components/PopularBrands';
import RecommendedProducts from '@/components/RecommendedProducts';
import ComboOffers from '@/components/ComboOffers';
import NewArrivals from '@/components/NewArrivals';
import Footer from '@/components/Footer';
import MobileTopBar from '@/components/MobileTopBar';

export default function HomePage() {
  return (
    <>
      <MobileTopBar />
      <HeroBanner />
      <DealsGrid />
      <FeaturedCategories />

      {/* Trust strip */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-4">
          {[
            { icon: '🚀', title: 'Fast Delivery', desc: 'Same-day delivery available' },
            { icon: '💯', title: '100% Genuine', desc: 'Authentic products only' },
            { icon: '🔄', title: 'Easy Returns', desc: '7-day hassle-free returns' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <span className="text-3xl">{icon}</span>
              <div>
                <p className="font-semibold text-dark text-sm">{title}</p>
                <p className="text-xs text-gray-mid">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <NewArrivals />
      <TrendingProducts />
      <ComboOffers />
      <FlashSales />
      <BestDeals />
      <PopularBrands />
      <RecommendedProducts />
      <Footer />
    </>
  );
}
