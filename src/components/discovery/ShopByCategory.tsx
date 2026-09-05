import React from 'react';
import {
  Laptop,
  Shirt,
  Footprints,
  Sparkles,
  Home,
  Dumbbell,
  Compass,
  ShoppingBag,
  Gamepad2,
  Watch
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface ShopByCategoryProps {
  onSelectCategory: (category: string) => void;
  className?: string;
}

export const ShopByCategory: React.FC<ShopByCategoryProps> = ({
  onSelectCategory,
  className = ''
}) => {
  const { filters } = useShop();

  const categories = [
    { name: 'Electronics', icon: <Laptop className="w-5 h-5 text-blue-600" />, bg: 'bg-blue-50', count: '128 items' },
    { name: 'Fashion', icon: <Shirt className="w-5 h-5 text-rose-600" />, bg: 'bg-rose-50', count: '128 items' },
    { name: 'Footwear', icon: <Footprints className="w-5 h-5 text-purple-600" />, bg: 'bg-purple-50', count: '96 items' },
    { name: 'Beauty & Grooming', icon: <Sparkles className="w-5 h-5 text-pink-600" />, bg: 'bg-pink-50', count: '112 items' },
    { name: 'Home', icon: <Home className="w-5 h-5 text-amber-600" />, bg: 'bg-amber-50', count: '128 items' },
    { name: 'Sports & Fitness', icon: <Dumbbell className="w-5 h-5 text-emerald-600" />, bg: 'bg-emerald-50', count: '112 items' },
    { name: 'Travel & Outdoor', icon: <Compass className="w-5 h-5 text-cyan-600" />, bg: 'bg-cyan-50', count: '128 items' },
    { name: 'Bags & Accessories', icon: <ShoppingBag className="w-5 h-5 text-indigo-600" />, bg: 'bg-indigo-50', count: '128 items' },
    { name: 'Gaming', icon: <Gamepad2 className="w-5 h-5 text-violet-600" />, bg: 'bg-violet-50', count: '112 items' },
    { name: 'Lifestyle', icon: <Watch className="w-5 h-5 text-teal-600" />, bg: 'bg-teal-50', count: '96 items' }
  ];

  return (
    <div className={`space-y-3.5 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">
          Shop by category
        </h2>
        <span className="text-xs text-slate-400 font-medium">10 Canonical Categories</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {categories.map(cat => {
          const isSelected = filters.categories?.includes(cat.name);
          return (
            <div
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              className={`clean-card p-3.5 flex flex-col items-center text-center cursor-pointer group transition-all duration-200 ${
                isSelected
                  ? 'border-purple-400 bg-purple-50/40 ring-2 ring-purple-200'
                  : 'hover:border-purple-200 hover:bg-slate-50/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl ${cat.bg} flex items-center justify-center mb-2 group-hover:scale-105 transition-transform shadow-2xs`}>
                {cat.icon}
              </div>
              <span className="text-xs font-semibold text-slate-800 group-hover:text-purple-700 transition-colors line-clamp-1">
                {cat.name}
              </span>
              <span className="text-[10px] text-slate-400 font-medium mt-0.5">
                {cat.count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
