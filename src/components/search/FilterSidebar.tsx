import React from 'react';
import { useShop } from '../../context/ShopContext';
import { Filter, Droplets, Check, Sparkles, X } from 'lucide-react';

interface FilterSidebarProps {
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

const CATEGORY_OPTIONS = [
  'Fashion',
  'Footwear',
  'Bags & Accessories',
  'Electronics',
  'Travel & Outdoor',
  'Sports & Fitness',
  'Home',
  'Beauty & Grooming',
  'Gaming',
  'Lifestyle'
];
const COLOR_OPTIONS = [
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Navy', hex: '#1E293B' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#0F172A' },
  { name: 'Olive', hex: '#4D7C0F' },
  { name: 'Tan', hex: '#B45309' },
  { name: 'Red', hex: '#DC2626' }
];
const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', '7', '8', '9', '10', '11', '38mm', '40mm', '42mm', 'One Size'];
const OCCASION_OPTIONS = ['beach wedding', 'wedding', 'monsoon', 'gym', 'travel', 'date night', 'college', 'home office'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  isMobileDrawer = false,
  onCloseMobile
}) => {
  const { filters, setFilters, resetFilters, formatPrice } = useShop();

  const toggleCategory = (cat: string) => {
    setFilters(prev => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists ? prev.categories.filter(c => c !== cat) : [...prev.categories, cat]
      };
    });
  };

  const toggleColor = (col: string) => {
    setFilters(prev => {
      const exists = prev.colors.includes(col);
      return {
        ...prev,
        colors: exists ? prev.colors.filter(c => c !== col) : [...prev.colors, col]
      };
    });
  };

  const toggleSize = (sz: string) => {
    setFilters(prev => {
      const exists = prev.sizes.includes(sz);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter(s => s !== sz) : [...prev.sizes, sz]
      };
    });
  };

  const toggleOccasion = (occ: string) => {
    setFilters(prev => {
      const exists = prev.occasions.includes(occ);
      return {
        ...prev,
        occasions: exists ? prev.occasions.filter(o => o !== occ) : [...prev.occasions, occ]
      };
    });
  };

  return (
    <div className="flex flex-col gap-6 p-5 sm:p-6 rounded-3xl glass-panel bg-slate-900/70 border border-slate-800">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display">
            Filters & Guardrails
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetFilters}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold"
          >
            Reset
          </button>
          {isMobileDrawer && onCloseMobile && (
            <button onClick={onCloseMobile} className="p-1 rounded-lg text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Weather & Functional Toggles */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
          Functional Specs
        </label>

        {/* Waterproof Toggle */}
        <button
          onClick={() => setFilters(prev => ({ ...prev, waterproofOnly: !prev.waterproofOnly }))}
          className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all text-xs font-semibold ${
            filters.waterproofOnly
              ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-200 shadow-glow-cyan'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <span>Waterproof / Weather-Resistant</span>
          </div>
          <div
            className={`w-4 h-4 rounded flex items-center justify-center border ${
              filters.waterproofOnly ? 'bg-cyan-500 border-cyan-400 text-black' : 'border-slate-700'
            }`}
          >
            {filters.waterproofOnly && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
        </button>

        {/* In Stock Only Toggle */}
        <button
          onClick={() => setFilters(prev => ({ ...prev, inStockOnly: !prev.inStockOnly }))}
          className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all text-xs font-semibold ${
            filters.inStockOnly
              ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
              : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <span>In-Stock Only (Verified)</span>
          <div
            className={`w-4 h-4 rounded flex items-center justify-center border ${
              filters.inStockOnly ? 'bg-emerald-500 border-emerald-400 text-black' : 'border-slate-700'
            }`}
          >
            {filters.inStockOnly && <Check className="w-3 h-3 stroke-[3]" />}
          </div>
        </button>
      </div>

      {/* Price Ceiling Range Slider */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Budget Ceiling:
          </label>
          <span className="text-xs font-extrabold text-white font-mono">
            ≤ {formatPrice(filters.priceRange[1])}
          </span>
        </div>
        <input
          type="range"
          min="1000"
          max="150000"
          step="1000"
          value={filters.priceRange[1]}
          onChange={e =>
            setFilters(prev => ({ ...prev, priceRange: [0, parseInt(e.target.value, 10)] }))
          }
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
          <span>₹1,000</span>
          <span>₹75,000</span>
          <span>₹150,000</span>
        </div>
      </div>

      {/* Minimum AI Match Score */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Min AI Match Score:
          </label>
          <span className="text-xs font-extrabold text-indigo-300">
            {filters.minAiScore > 0 ? `${filters.minAiScore}%+` : 'All'}
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="95"
          step="5"
          value={filters.minAiScore}
          onChange={e => setFilters(prev => ({ ...prev, minAiScore: parseInt(e.target.value, 10) }))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
      </div>

      {/* Categories */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
          Categories
        </label>
        <div className="space-y-1.5">
          {CATEGORY_OPTIONS.map(cat => {
            const isChecked = filters.categories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isChecked
                    ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <span>{cat}</span>
                <div
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                    isChecked ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-700'
                  }`}
                >
                  {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Palette Swatches */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
          Color Filter
        </label>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map(col => {
            const isSelected = filters.colors.includes(col.name.toLowerCase());
            return (
              <button
                key={col.name}
                onClick={() => toggleColor(col.name.toLowerCase())}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition-all ${
                  isSelected
                    ? 'bg-indigo-600/30 border-indigo-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col.hex }} />
                <span>{col.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
          Sizes
        </label>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_OPTIONS.map(sz => {
            const isSelected = filters.sizes.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => toggleSize(sz)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                  isSelected
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-glow-indigo'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Occasions */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
          Occasion Themes
        </label>
        <div className="flex flex-wrap gap-1.5">
          {OCCASION_OPTIONS.map(occ => {
            const isSelected = filters.occasions.includes(occ);
            return (
              <button
                key={occ}
                onClick={() => toggleOccasion(occ)}
                className={`capitalize px-2.5 py-1 rounded-lg text-xs border transition-all ${
                  isSelected
                    ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {occ}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
