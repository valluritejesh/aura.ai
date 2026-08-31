import React, { useState } from 'react';
import { SlidersHorizontal, RefreshCw, Activity } from 'lucide-react';
import { Product } from '../../types';
import { ProductCardSpatial } from './ProductCardSpatial';
import { AuraCore } from '../aura-core/AuraCore';
import { IntentVisualizer } from '../aura-core/IntentVisualizer';
import { useShop } from '../../context/ShopContext';

interface DiscoveryFieldProps {
  products: Product[];
  query: string;
  isProcessing?: boolean;
  onOpenStudio?: (product: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
  onOpenFilter?: () => void;
}

export const DiscoveryField: React.FC<DiscoveryFieldProps> = ({
  products,
  query,
  isProcessing = false,
  onOpenStudio,
  onAddToCartAnimation,
  onOpenFilter
}) => {
  const { activeVisualFeatures, removeVisualConstraint } = useShop();
  const [sortMode, setSortMode] = useState<'match' | 'price_asc' | 'price_desc' | 'rating'>('match');
  const [visibleCount, setVisibleCount] = useState(16);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortMode === 'price_asc') return a.price - b.price;
    if (sortMode === 'price_desc') return b.price - a.price;
    if (sortMode === 'rating') return (b.rating || 0) - (a.rating || 0);
    const scoreA = a.aiScore || a.popularityScore || 90;
    const scoreB = b.aiScore || b.popularityScore || 90;
    return scoreB - scoreA;
  });

  const displayedList = sortedProducts.slice(0, visibleCount);

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Luxury Intelligence Anchor Bar */}
      <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-[#0B0B0D]/90 border border-[#D6B36A]/25 backdrop-blur-2xl shadow-luxury-card relative overflow-hidden">
        {/* Subtle Background Neural Grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <AuraCore state={isProcessing ? 'searching' : 'matched'} size="sm" />
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-3 py-0.5 rounded-full bg-[#D6B36A]/10 border border-[#D6B36A]/35 text-[10px] font-mono font-bold text-[#F4DFA6] tracking-widest uppercase">
                  DISCOVERY MATRIX
                </span>
                <span className="text-xs text-[#9D8148] font-mono">
                  {products.length} VERIFIED NODES
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7F4EE] font-display">
                {query ? (
                  <>
                    Discovered for <span className="text-[#F4DFA6] font-mono">"{query}"</span>
                  </>
                ) : (
                  'Curated Showroom Universe'
                )}
              </h2>
            </div>
          </div>

          {/* Quick Filter & Sort Dock in Luxury Glass */}
          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenFilter && (
              <button
                onClick={onOpenFilter}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111113] hover:bg-[#151518] border border-[#D6B36A]/25 text-xs font-mono text-[#EFE9DD] hover:text-[#F4DFA6] hover:border-[#D6B36A] transition-all shadow-hud-card"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D6B36A]" />
                <span className="tracking-wider">FILTERS</span>
              </button>
            )}

            <div className="flex items-center p-1 rounded-xl bg-[#050505] border border-[#D6B36A]/20 text-xs font-mono">
              <button
                onClick={() => setSortMode('match')}
                className={`px-3.5 py-1.5 rounded-lg transition-all ${
                  sortMode === 'match'
                    ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                    : 'text-[#C8C2B5] hover:text-[#F7F4EE]'
                }`}
              >
                AURA MATCH
              </button>
              <button
                onClick={() => setSortMode('price_asc')}
                className={`px-3.5 py-1.5 rounded-lg transition-all ${
                  sortMode === 'price_asc'
                    ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                    : 'text-[#C8C2B5] hover:text-[#F7F4EE]'
                }`}
              >
                PRICE ↑
              </button>
              <button
                onClick={() => setSortMode('rating')}
                className={`px-3.5 py-1.5 rounded-lg transition-all ${
                  sortMode === 'rating'
                    ? 'bg-[#D6B36A] text-[#050505] font-extrabold shadow-glow-gold'
                    : 'text-[#C8C2B5] hover:text-[#F7F4EE]'
                }`}
              >
                RATING
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Intent Nodes & Visual Signals HUD */}
        {(query || activeVisualFeatures) && (
          <div className="mt-6 pt-5 border-t border-[#D6B36A]/15">
            <IntentVisualizer
              query={query}
              visualFeatures={activeVisualFeatures}
              onRemoveVisualConstraint={removeVisualConstraint}
            />
          </div>
        )}
      </div>

      {/* Spatial Product Grid */}
      {displayedList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {displayedList.map((product, idx) => (
            <ProductCardSpatial
              key={product.productId || product.id}
              product={product}
              index={idx}
              onOpenStudio={onOpenStudio}
              onAddToCartAnimation={onAddToCartAnimation}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center rounded-3xl bg-[#0B0B0D]/80 border border-[#D6B36A]/20">
          <Activity className="w-8 h-8 text-[#D6B36A] mx-auto mb-3 animate-pulse" />
          <h3 className="text-lg font-bold text-[#F7F4EE] font-display">No Exact Nodes Located</h3>
          <p className="text-xs text-[#9D8148] font-mono mt-1">Expanding search parameters across 1,168 catalog items...</p>
        </div>
      )}

      {/* Progressive Expansion Trigger */}
      {visibleCount < sortedProducts.length && (
        <div className="mt-12 text-center">
          <button
            onClick={() => setVisibleCount(prev => prev + 16)}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#0B0B0D]/90 hover:bg-[#151518] border border-[#D6B36A]/35 hover:border-[#D6B36A] text-[#F4DFA6] font-mono text-xs font-bold tracking-widest uppercase transition-all shadow-glow-gold hover:scale-105"
          >
            <RefreshCw className="w-4 h-4 text-[#D6B36A]" />
            <span>LOAD MORE SHOWROOM PIECES ({sortedProducts.length - visibleCount} REMAINING)</span>
          </button>
        </div>
      )}
    </div>
  );
};
