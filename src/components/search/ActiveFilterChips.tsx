import React from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Sparkles, Droplets, Tag, DollarSign } from 'lucide-react';

export const ActiveFilterChips: React.FC = () => {
  const { filters, setFilters, resetFilters, activeIntent, formatPrice } = useShop();

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.waterproofOnly ||
    filters.inStockOnly ||
    filters.minRating > 0 ||
    filters.minAiScore > 0 ||
    filters.colors.length > 0 ||
    filters.sizes.length > 0 ||
    filters.occasions.length > 0 ||
    filters.priceRange[1] < 25000 ||
    filters.searchQuery.length > 0;

  if (!hasActiveFilters && !activeIntent) return null;

  const removeCategory = (cat: string) => {
    setFilters(prev => ({ ...prev, categories: prev.categories.filter(c => c !== cat) }));
  };

  const removeColor = (col: string) => {
    setFilters(prev => ({ ...prev, colors: prev.colors.filter(c => c !== col) }));
  };

  const removeSize = (sz: string) => {
    setFilters(prev => ({ ...prev, sizes: prev.sizes.filter(s => s !== sz) }));
  };

  const removeOccasion = (occ: string) => {
    setFilters(prev => ({ ...prev, occasions: prev.occasions.filter(o => o !== occ) }));
  };

  return (
    <div className="flex flex-wrap items-center gap-2 py-3">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">
        Active Filters:
      </span>

      {/* Query chip */}
      {filters.searchQuery && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-950/80 text-indigo-300 border border-indigo-500/40">
          <Sparkles className="w-3 h-3 text-cyan-300" />
          "{filters.searchQuery}"
          <button
            onClick={() => setFilters(prev => ({ ...prev, searchQuery: '' }))}
            className="hover:text-white ml-1 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Waterproof chip */}
      {filters.waterproofOnly && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40">
          <Droplets className="w-3 h-3" />
          Waterproof Only
          <button
            onClick={() => setFilters(prev => ({ ...prev, waterproofOnly: false }))}
            className="hover:text-white ml-1 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Price bound chip */}
      {filters.priceRange[1] < 25000 && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
          <DollarSign className="w-3 h-3" />
          ≤ {formatPrice(filters.priceRange[1])}
          <button
            onClick={() => setFilters(prev => ({ ...prev, priceRange: [0, 25000] }))}
            className="hover:text-white ml-1 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Categories */}
      {filters.categories.map(cat => (
        <span
          key={cat}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
        >
          {cat}
          <button onClick={() => removeCategory(cat)} className="hover:text-white ml-1 p-0.5">
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      {/* Colors */}
      {filters.colors.map(col => (
        <span
          key={col}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
        >
          Color: {col}
          <button onClick={() => removeColor(col)} className="hover:text-white ml-1 p-0.5">
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      {/* Sizes */}
      {filters.sizes.map(sz => (
        <span
          key={sz}
          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700"
        >
          Size: {sz}
          <button onClick={() => removeSize(sz)} className="hover:text-white ml-1 p-0.5">
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      {/* In stock only */}
      {filters.inStockOnly && (
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-emerald-300 border border-slate-700">
          In Stock Only
          <button
            onClick={() => setFilters(prev => ({ ...prev, inStockOnly: false }))}
            className="hover:text-white ml-1 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Clear All Button */}
      <button
        onClick={resetFilters}
        className="text-xs text-rose-400 hover:text-rose-300 underline font-semibold ml-2"
      >
        Clear All
      </button>
    </div>
  );
};
