import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductGrid } from '../product/ProductGrid';
import { Sparkles, ArrowRight } from 'lucide-react';

export const FeaturedCollection: React.FC = () => {
  const { products, setActiveTab, setFilters } = useShop();
  const [activeTab, setActiveFilterTab] = useState<'ai_top' | 'coastal' | 'outerwear' | 'office' | 'gym'>('ai_top');

  const getFilteredItems = () => {
    switch (activeTab) {
      case 'coastal':
        return products.filter(p =>
          (p.tags && (p.tags.includes('coastal wedding') || p.tags.includes('beach'))) ||
          (p.occasions && p.occasions.some(o => o.toLowerCase().includes('wedding') || o.toLowerCase().includes('beach')))
        ).slice(0, 8);

      case 'outerwear':
        return products.filter(p =>
          p.category === 'Fashion' &&
          (p.subcategory === 'Jackets' || p.subcategory === 'Formal Wear' || p.attributes?.waterproof)
        ).slice(0, 8);

      case 'office':
        return products.filter(p =>
          (p.tags && (p.tags.includes('office') || p.tags.includes('formal'))) ||
          (p.occasions && p.occasions.some(o => o.toLowerCase().includes('office') || o.toLowerCase().includes('formal')))
        ).slice(0, 8);

      case 'gym':
        return products.filter(p =>
          p.category === 'Fitness' ||
          p.category === 'Footwear' ||
          (p.tags && (p.tags.includes('gym') || p.tags.includes('running')))
        ).slice(0, 8);

      case 'ai_top':
      default:
        return [...products].sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0)).slice(0, 8);
    }
  };

  const displayedProducts = getFilteredItems();

  const handleViewAllClick = () => {
    if (activeTab === 'coastal') {
      setFilters(prev => ({ ...prev, occasions: ['coastal wedding'] }));
    } else if (activeTab === 'outerwear') {
      setFilters(prev => ({ ...prev, categories: ['Fashion'] }));
    } else if (activeTab === 'gym') {
      setFilters(prev => ({ ...prev, categories: ['Fitness'] }));
    }
    setActiveTab('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D6B36A]/10 text-[#F4DFA6] text-xs font-semibold border border-[#D6B36A]/30 mb-2 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>AI Ranked Catalog Highlights</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7F4EE] font-display">
            Curated Highlights & Match Leaderboard
          </h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 self-start md:self-auto font-mono text-xs">
          <button
            onClick={() => setActiveFilterTab('ai_top')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'ai_top'
                ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                : 'text-[#C8C2B5] hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#050505]" />
            <span>Top Matches</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('coastal')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'coastal'
                ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                : 'text-[#C8C2B5] hover:text-white'
            }`}
          >
            <span>Coastal & Resort</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('outerwear')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'outerwear'
                ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                : 'text-[#C8C2B5] hover:text-white'
            }`}
          >
            <span>Outerwear</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('office')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'office'
                ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                : 'text-[#C8C2B5] hover:text-white'
            }`}
          >
            <span>Executive</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('gym')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'gym'
                ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                : 'text-[#C8C2B5] hover:text-white'
            }`}
          >
            <span>Performance</span>
          </button>
        </div>
      </div>

      <ProductGrid products={displayedProducts} />
    </section>
  );
};
