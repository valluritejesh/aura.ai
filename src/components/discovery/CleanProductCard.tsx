import React from 'react';
import { Heart, Star, Plus, CheckCircle, Sparkles, Droplets, Shield, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface CleanProductCardProps {
  product: Product;
  matchScore?: number;
  matchReasons?: string[];
  index?: number;
  onOpenStudio?: (product: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

export const CleanProductCard: React.FC<CleanProductCardProps> = ({
  product,
  matchScore,
  matchReasons,
  index = 0,
  onOpenStudio,
  onAddToCartAnimation
}) => {
  const { formatPrice, addToCart, openQuickView, toggleWishlist, isInWishlist } = useShop();

  const productId = product.productId || product.id || '';
  const isFavorite = productId ? isInWishlist(productId) : false;
  const score = matchScore || product.aiScore || (product.popularityScore ? Math.min(99, Math.round(product.popularityScore * 0.95) + 5) : 95 - (index % 4) * 2);
  const primaryImg = product.thumbnail || product.images?.[0] || '';
  const isWaterproof = product.attributes?.waterproof || product.attributes?.weatherRating === 'Waterproof';

  // Semantic feature tags
  const getTags = () => {
    const tags: string[] = [];
    if (isWaterproof) tags.push('Waterproof');
    if (product.attributes?.insulated || (Array.isArray(product.tags) && product.tags.includes('winter'))) {
      tags.push('Insulated');
    }
    if (product.attributes?.breathable || product.category === 'Sports & Fitness') {
      tags.push('Lightweight');
    }
    if (typeof product.material === 'string') {
      tags.push(product.material.split(' ')[0]);
    } else if (Array.isArray(product.materials) && product.materials[0]) {
      tags.push(product.materials[0].split(' ')[0]);
    }
    if (typeof product.style === 'string') {
      tags.push(product.style);
    } else if (Array.isArray(product.style) && product.style[0]) {
      tags.push(product.style[0]);
    }
    return tags.slice(0, 3);
  };

  const tags = getTags();

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    if (onAddToCartAnimation) {
      onAddToCartAnimation(e, product);
    }
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: (index % 4) * 0.05 }}
      whileHover={{ y: -3 }}
      className="clean-card p-3.5 flex flex-col justify-between cursor-pointer group bg-white border border-slate-200/90 hover:border-purple-300 hover:shadow-card-hover"
      onClick={() => {
        if (onOpenStudio) onOpenStudio(product);
        else openQuickView(product);
      }}
    >
      {/* Top: Image Container with Match Badge and Wishlist Button */}
      <div>
        <div className="relative aspect-[4/3.8] w-full rounded-xl bg-slate-50/80 flex items-center justify-center p-3 mb-3 overflow-hidden border border-slate-100">
          
          {/* Match Score Badge (Light Green) */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{score}% Match</span>
            </span>
          </div>

          {/* Wishlist Heart Button */}
          <button
            onClick={handleWishlistClick}
            className={`absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
              isFavorite
                ? 'bg-rose-50 text-rose-500 border border-rose-200'
                : 'bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white border border-slate-200/80 shadow-2xs'
            }`}
            title="Add to Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>

          {/* Clean Product Image with subtle hover zoom */}
          <img
            src={primaryImg}
            alt={product.name}
            className="max-h-[85%] max-w-[90%] object-contain object-center transition-transform duration-300 group-hover:scale-102"
          />
        </div>

        {/* Product Brand & Category */}
        <div className="text-[11px] font-medium text-slate-400 mb-0.5 flex items-center justify-between">
          <span className="truncate">{product.brand || product.category}</span>
          <span className="text-[10px] text-purple-600 font-semibold uppercase">{product.category}</span>
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-semibold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-1 mb-1.5">
          {product.name}
        </h3>

        {/* Price & Rating Row */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-900 font-sans">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[11px] text-slate-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.rating ? product.rating.toFixed(1) : '4.8'}</span>
            <span className="text-[10px] text-slate-400">({product.reviewCount || 120})</span>
          </div>
        </div>

        {/* Semantic Tag Pills */}
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-medium text-slate-500 bg-slate-100/90 px-2 py-0.5 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Actions: View Details + Add to Bag */}
      <div className="flex items-center gap-2 pt-2.5 border-t border-slate-100">
        <button
          onClick={e => {
            e.stopPropagation();
            if (onOpenStudio) onOpenStudio(product);
            else openQuickView(product);
          }}
          className="flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-purple-50 hover:text-purple-700 border border-slate-200/80 transition-colors text-center"
        >
          View details
        </button>

        <button
          onClick={handleAddClick}
          className="p-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-all shadow-xs hover:shadow-sm"
          title="Add to Bag"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
