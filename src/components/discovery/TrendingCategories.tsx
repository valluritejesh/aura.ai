import React from 'react';
import { useShop } from '../../context/ShopContext';
import { CategoryCard3D } from './CategoryCard3D';
import { Sparkles } from 'lucide-react';
import { TRENDING_CATEGORIES } from '../../data/categories';

export const TrendingCategories: React.FC = () => {
  const { categories, setFilters, setActiveTab } = useShop();

  const handleSelectCategory = (tag: string, _catName: string) => {
    setFilters(prev => ({
      ...prev,
      categories: [tag]
    }));
    setActiveTab('search');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const displayCategories = categories && categories.length > 0 ? categories : TRENDING_CATEGORIES;

  return (
    <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive 3D Worlds</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            Shop by Category
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Hover over any category card to experience real-time 3D depth and parallax response.
          </p>
        </div>
      </div>

      {/* 10 Interactive 3D Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
        {displayCategories.map((cat: any, idx) => (
          <CategoryCard3D
            key={cat.id}
            category={{
              id: cat.id,
              name: cat.name,
              tag: cat.name,
              description: cat.description,
              image: cat.image,
              featured: cat.featured ?? true,
              productCount: cat.productCount || cat.itemCount || 100,
              itemCount: cat.itemCount || cat.productCount || 100
            }}
            index={idx}
            onSelect={handleSelectCategory}
          />
        ))}
      </div>
    </section>
  );
};
