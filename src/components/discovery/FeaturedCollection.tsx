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
          (p.occasion && p.occasion.some(o => o.toLowerCase().includes('wedding') || o.toLowerCase().includes('beach')))
        ).slice(0, 8);

      case 'outerwear':
        return products.filter(p =>
          p.category === 'Fashion' &&
          (p.subcategory === 'Jackets' || p.subcategory === 'Formal Wear' || p.attributes?.waterproof)
        ).slice(0, 8);

      case 'office':
        return products.filter(p =>
          (p.tags && (p.tags.includes('office') || p.tags.includes('formal'))) ||
          (p.occasion && p.occasion.some(o => o.toLowerCase().includes('office') || o.toLowerCase().includes('formal')))
        ).slice(0, 8);

      case 'gym':
        return products.filter(p =>
          p.category === 'Fitness' ||
          p.category === 'Shoes' ||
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Ranked Catalog</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Curated Highlights & Match Leaderboard
          </h2>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl glass-panel bg-slate-900/80 border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setActiveFilterTab('ai_top')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'ai_top'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-glow-indigo'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Top AI Matches</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('coastal')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'coastal'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-glow-indigo'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Coastal & Resort</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('outerwear')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'outerwear'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-glow-indigo'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>HydroShield Outerwear</span>
          </button>

          <button
            onClick={() => setActiveFilterTab('office')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'office'
                ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-glow-indigo'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Smart Office</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <ProductGrid products={displayedProducts} columns="4" />

      {/* View All in Catalog Link */}
      <div className="mt-10 text-center">
        <button
          onClick={handleViewAllClick}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass-panel bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200 hover:text-white transition-all shadow-md"
        >
          <span>Explore All 100+ Items in Full Search Matrix</span>
          <ArrowRight className="w-4 h-4 text-cyan-400" />
        </button>
      </div>
    </section>
  );
};
