import React from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../product/ProductCard';
import { AIInsightCard } from './AIInsightCard';
import { Sparkles } from 'lucide-react';

export const PersonalizedSection: React.FC = () => {
  const { products } = useShop();

  // Curate 4 items specifically for the personalized profile
  const personalizedItems = products
    .filter(
      p =>
        (p.tags && p.tags.includes('linen')) ||
        (p.style && (p.style.includes('stylish') || p.style.includes('minimalist') || p.style.includes('clean'))) ||
        p.attributes?.waterproof
    )
    .slice(0, 4);

  return (
    <section id="picked-for-you" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Personalized for you · 87%</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Picked for you
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Based on your style & aesthetic preferences
          </p>
        </div>
      </div>

      {/* Featured AI Style Insight Card */}
      <AIInsightCard />

      {/* Grid of Curated Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {personalizedItems.map(product => (
          <ProductCard key={product.productId || product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
