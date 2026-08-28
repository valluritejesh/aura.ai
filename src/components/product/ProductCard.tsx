import React, { useState } from 'react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Star, Sparkles, Check, Droplets, Info } from 'lucide-react';
import { ProductImage } from '../ui/ProductImage';

interface ProductCardProps {
  product: Product;
  showMatchReason?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showMatchReason = true
}) => {
  const {
    openQuickView,
    openProductDetail,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [showMatchPopover, setShowMatchPopover] = useState(false);

  const pId = product.productId || product.id!;
  const isFavorited = isInWishlist(pId);

  const availableCount = product.inventoryCount ?? product.inventory ?? (product.stockStatus === 'OUT_OF_STOCK' ? 0 : 18);
  const isOutOfStock = product.stockStatus === 'OUT_OF_STOCK' || availableCount === 0;
  const isLowStock = product.stockStatus === 'LOW_STOCK' || (availableCount >= 1 && availableCount <= 5);

  const getStockBadge = () => {
    if (isOutOfStock) {
      return (
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full badge-out-stock">
          Out of Stock
        </span>
      );
    }
    if (isLowStock) {
      return (
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full badge-low-stock">
          Low stock — {availableCount} left
        </span>
      );
    }
    return (
      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full badge-in-stock flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        {availableCount} available
      </span>
    );
  };

  const discountVal = product.discountPercentage || product.discountPercent || 0;
  const primaryImg = product.thumbnail || product.images?.[0] || '';
  const secondaryImg = product.images?.[1];
  const isWaterproof = product.attributes?.waterproof || product.attributes?.weatherRating === 'Waterproof';

  const matchReasons =
    product.matchReasons && product.matchReasons.length > 0
      ? product.matchReasons
      : [
          'Matches your preferred style',
          'Suitable for your occasion',
          'Comfortably within budget limit'
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowMatchPopover(false);
      }}
      className="group relative flex flex-col rounded-3xl glass-panel bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/40 hover:shadow-card-hover transition-all duration-500 overflow-hidden"
    >
      {/* Product Image Container */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-slate-950 cursor-pointer"
        onClick={() => openQuickView(product)}
      >
        {/* Primary Image */}
        <ProductImage
          src={primaryImg}
          alt={product.name}
          category={typeof product.category === 'string' ? product.category : undefined}
          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
            isHovered && secondaryImg ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary Hover Image */}
        {secondaryImg && (
          <ProductImage
            src={secondaryImg}
            alt={`${product.name} alternate view`}
            category={typeof product.category === 'string' ? product.category : undefined}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          />
        )}

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-black/20 pointer-events-none opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top Badges: AI Score / Discount / Waterproof */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1 items-start">
            {/* AI Fit Match Score Badge */}
            {product.aiScore && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-[10px] font-bold shadow-glow-cyan pointer-events-auto">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>{product.aiScore}% Match</span>
              </div>
            )}

            {/* Discount Badge */}
            {discountVal > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-[9px] font-bold tracking-wider uppercase shadow-sm">
                -{discountVal}%
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1 items-end">
            {/* Waterproof Badge */}
            {isWaterproof && (
              <div className="p-1.5 rounded-full bg-cyan-950/80 backdrop-blur-md border border-cyan-500/40 text-cyan-400 shadow-sm" title="Waterproof Certified">
                <Droplets className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        </div>

        {/* Floating Quick Action Buttons */}
        <div className="absolute right-3 bottom-3 flex flex-col gap-2 transition-all duration-300 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`p-2.5 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-lg ${
              isFavorited
                ? 'bg-rose-500 text-white shadow-glow-rose'
                : 'bg-slate-900/80 text-slate-300 hover:text-rose-400 hover:bg-slate-800'
            }`}
            title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
            className="p-2.5 rounded-2xl bg-slate-900/80 backdrop-blur-md text-slate-300 hover:text-cyan-400 hover:bg-slate-800 transition-all duration-300 shadow-lg"
            title="Quick View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-gradient-to-b from-transparent to-slate-950/50">
        <div>
          {/* Brand & Stock Status */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-bold tracking-widest text-indigo-400 uppercase">
              {product.brand}
            </span>
            {getStockBadge()}
          </div>

          {/* Product Title */}
          <h3
            onClick={() => openProductDetail(product)}
            className="font-display font-semibold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1 cursor-pointer mb-1"
          >
            {product.name}
          </h3>

          {/* Short Category & Subcategory line */}
          <p className="text-[11px] text-slate-400 mb-2 line-clamp-1">
            {product.category} · {product.subcategory}
          </p>

          {/* AI Match Reasons / Explanations Pill */}
          {showMatchReason && (
            <div className="relative mb-3">
              <button
                type="button"
                onClick={() => setShowMatchPopover(!showMatchPopover)}
                className="w-full text-left p-2 rounded-xl bg-slate-950/60 hover:bg-slate-950/90 border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex items-center justify-between gap-2 group/reason"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                  <span className="text-[10px] text-slate-300 truncate group-hover/reason:text-cyan-200">
                    {matchReasons[0]}
                  </span>
                </div>
                <Info className="w-3 h-3 text-slate-500 flex-shrink-0" />
              </button>

              {/* Popover explaining all AI match reasons */}
              <AnimatePresence>
                {showMatchPopover && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                    className="absolute z-30 bottom-full left-0 right-0 mb-2 p-3 rounded-2xl bg-slate-950/95 border border-indigo-500/40 shadow-2xl backdrop-blur-xl text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        Why Recommended
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowMatchPopover(false);
                        }}
                        className="text-slate-400 hover:text-white text-xs"
                      >
                        ✕
                      </button>
                    </div>
                    <ul className="space-y-1.5 text-[10px] text-slate-300">
                      {matchReasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Pricing & Direct Add to Bag */}
        <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold font-display text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-slate-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {/* Rating Stars & Count */}
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-[10px] font-semibold text-slate-300">
                {product.rating}
              </span>
              <span className="text-[10px] text-slate-500">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          {/* Quick Add to Cart Button */}
          <button
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            className={`p-2.5 rounded-xl transition-all duration-300 flex items-center justify-center ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 hover:border-transparent hover:shadow-glow-indigo'
            }`}
            title={isOutOfStock ? 'Out of Stock' : 'Add to Bag'}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
