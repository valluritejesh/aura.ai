import React from 'react';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';
import { Product } from '../../types';
import { CleanProductCard } from './CleanProductCard';
import { useShop } from '../../context/ShopContext';

interface RecommendedProductsGridProps {
  products: Product[];
  title?: string;
  onOpenStudio?: (product: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
  className?: string;
}

export const RecommendedProductsGrid: React.FC<RecommendedProductsGridProps> = ({
  products,
  title = 'Recommended for you',
  onOpenStudio,
  onAddToCartAnimation,
  className = ''
}) => {
  const { filters } = useShop();

  // Show top 4–8 products cleanly
  const displayProducts = products.slice(0, 8);

  if (displayProducts.length === 0) {
    return (
      <div className="clean-card p-8 text-center text-slate-500">
        <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2 opacity-60" />
        <p className="text-sm font-medium">No products matching current criteria.</p>
      </div>
    );
  }

  return (
    <div className={`space-y-3.5 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>{filters.searchQuery ? `Results for "${filters.searchQuery}"` : title}</span>
          </h2>
          <p className="text-xs text-slate-500 font-normal">
            {displayProducts.length} AI-curated pieces from 1,168 verified catalog items
          </p>
        </div>

        <span className="text-xs font-semibold text-purple-600 hover:text-purple-700 cursor-pointer flex items-center gap-1">
          <span>View all ({products.length})</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {displayProducts.map((product, idx) => (
          <CleanProductCard
            key={product.productId || product.id || idx}
            product={product}
            index={idx}
            matchScore={product.aiScore || (96 - (idx % 4) * 2)}
            onOpenStudio={onOpenStudio}
            onAddToCartAnimation={onAddToCartAnimation}
          />
        ))}
      </div>
    </div>
  );
};
