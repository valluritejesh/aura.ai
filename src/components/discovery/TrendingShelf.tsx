import React, { useRef } from 'react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../product/ProductCard';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';

export const TrendingShelf: React.FC = () => {
  const { products } = useShop();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -360 : 360;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const trendingProducts = products.filter(p => p.trending || p.popularityScore >= 90 || p.rating >= 4.8);

  return (
    <section id="trending-shelf" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D6B36A]/10 text-[#F4DFA6] text-xs font-semibold border border-[#D6B36A]/30 mb-2 font-mono">
            <Flame className="w-3.5 h-3.5 text-[#D6B36A]" />
            <span>Community Curation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7F4EE] font-display">
            Trending in the Showroom
          </h2>
          <p className="text-xs sm:text-sm text-[#9E988C] font-mono mt-1">
            Top velocity pieces acquired by luxury collectors this week
          </p>
        </div>

        {/* Scroll Navigation Arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2.5 rounded-full bg-[#0B0B0D]/90 hover:bg-[#151518] text-[#EFE9DD] hover:text-[#F4DFA6] border border-[#D6B36A]/20 hover:border-[#D6B36A]/60 transition-all shadow-sm"
            title="Scroll Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2.5 rounded-full bg-[#0B0B0D]/90 hover:bg-[#151518] text-[#EFE9DD] hover:text-[#F4DFA6] border border-[#D6B36A]/20 hover:border-[#D6B36A]/60 transition-all shadow-sm"
            title="Scroll Right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontally Scrollable Product Shelf */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-none snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {trendingProducts.map(product => (
          <div
            key={product.productId || product.id}
            className="w-[280px] sm:w-[320px] flex-shrink-0 snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};
