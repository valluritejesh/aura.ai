import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../product/ProductCard';
import { Compass } from 'lucide-react';

export const RecentlyViewed: React.FC = () => {
  const { recentlyViewed, products } = useShop();

  // If no items have been viewed yet, show curated discoveries
  const displayItems = recentlyViewed.length > 0 ? recentlyViewed : products.slice(4, 8);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
      <div className="flex items-center gap-2 mb-6">
        <Compass className="w-4 h-4 text-cyan-400" />
        <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
          Continue exploring
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {displayItems.slice(0, 4).map(p => (
          <ProductCard key={p.productId || p.id} product={p} showMatchReason={false} />
        ))}
      </div>
    </section>
  );
};
