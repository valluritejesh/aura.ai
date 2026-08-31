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
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full text-rose-400 bg-rose-950/30 border border-rose-500/30 font-mono">
          Out of Stock
        </span>
      );
    }
    if (isLowStock) {
      return (
        <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full text-amber-400 bg-amber-950/30 border border-amber-500/30 font-mono">
          Low stock &bull; {availableCount} left
        </span>
      );
    }
    return (
      <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full text-emerald-400 bg-emerald-950/30 border border-emerald-500/30 font-mono flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        {availableCount} in stock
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
          'Matches luxury criteria',
          'Tailored for your occasion',
          'Verified catalog specification'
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
      className="group relative flex flex-col rounded-3xl bg-[#0B0B0D]/90 border border-[#D6B36A]/18 hover:border-[#D6B36A]/60 shadow-luxury-card hover:shadow-luxury-hover transition-all duration-500 overflow-hidden"
    >
      {/* Product Image Container */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden bg-[#050505] cursor-pointer"
        onClick={() => openQuickView(product)}
      >
        {/* Primary Image */}
        <ProductImage
          src={primaryImg}
          alt={product.name}
          category={typeof product.category === 'string' ? product.category : undefined}
          className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-106 ${
            isHovered && secondaryImg ? 'opacity-0 scale-106' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary Hover Image */}
        {secondaryImg && (
          <ProductImage
            src={secondaryImg}
            alt={`${product.name} alternate view`}
            category={typeof product.category === 'string' ? product.category : undefined}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'opacity-100 scale-106' : 'opacity-0 scale-100 pointer-events-none'
            }`}
          />
        )}

        {/* Subtle Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-black/20 pointer-events-none opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top Badges: AI Score / Discount / Waterproof */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex flex-col gap-1 items-start">
            {/* AI Fit Match Score Badge */}
            {product.aiScore && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B0B0D]/90 backdrop-blur-md border border-[#D6B36A]/35 text-[#F4DFA6] text-[10px] font-bold shadow-glow-gold pointer-events-auto font-mono">
                <Sparkles className="w-3 h-3 text-[#D6B36A]" />
                <span>{product.aiScore}% Match</span>
              </div>
            )}

            {/* Discount Badge */}
            {discountVal > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#111113]/90 border border-[#D6B36A]/40 text-[#F4DFA6] text-[9px] font-bold tracking-wider uppercase shadow-sm font-mono">
                -{discountVal}%
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1 items-end">
            {/* Waterproof Badge */}
            {isWaterproof && (
              <div className="p-1.5 rounded-full bg-[#0B0B0D]/90 backdrop-blur-md border border-[#D6B36A]/40 text-[#E7CB8A] shadow-sm" title="Waterproof Certified">
                <Droplets className="w-3.5 h-3.5 text-[#D6B36A]" />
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
                : 'bg-[#0B0B0D]/90 text-[#EFE9DD] hover:text-[#F4DFA6] border border-[#D6B36A]/20'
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
            className="p-2.5 rounded-2xl bg-[#0B0B0D]/90 backdrop-blur-md text-[#EFE9DD] hover:text-[#F4DFA6] border border-[#D6B36A]/20 transition-all duration-300 shadow-lg"
            title="Quick View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-gradient-to-b from-transparent to-[#111113]">
        <div>
          {/* Brand & Stock Status */}
          <div className="flex items-center justify-between gap-2 mb-1.5 font-mono">
            <span className="text-[10px] font-bold tracking-widest text-[#D6B36A] uppercase">
              {product.brand}
            </span>
            {getStockBadge()}
          </div>

          {/* Product Title */}
          <h3
            onClick={() => openProductDetail(product)}
            className="font-display font-semibold text-sm text-[#F7F4EE] group-hover:text-[#F4DFA6] transition-colors line-clamp-1 cursor-pointer mb-1"
          >
            {product.name}
          </h3>

          {/* Short Category & Subcategory line */}
          <p className="text-[11px] text-[#9E988C] mb-2 line-clamp-1 font-mono">
            {product.category} &bull; {product.subcategory}
          </p>

          {/* AI Match Reasons / Explanations Pill */}
          {showMatchReason && (
            <div className="relative mb-3">
              <button
                type="button"
                onClick={() => setShowMatchPopover(!showMatchPopover)}
                className="w-full text-left p-2 rounded-xl bg-[#050505] hover:bg-[#151518] border border-[#D6B36A]/20 hover:border-[#D6B36A]/40 transition-all flex items-center justify-between gap-2 group/reason"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3 h-3 text-[#D6B36A] flex-shrink-0" />
                  <span className="text-[10px] text-[#C8C2B5] truncate group-hover/reason:text-[#F4DFA6] font-mono">
                    {matchReasons[0]}
                  </span>
                </div>
                <Info className="w-3 h-3 text-[#9D8148] flex-shrink-0" />
              </button>

              {/* Popover explaining all AI match reasons */}
              <AnimatePresence>
                {showMatchPopover && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                    className="absolute z-30 bottom-full left-0 right-0 mb-2 p-3 rounded-2xl bg-[#0B0B0D]/98 border border-[#D6B36A]/40 shadow-2xl backdrop-blur-xl text-left"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider flex items-center gap-1 font-mono">
                        <Sparkles className="w-3 h-3 text-[#D6B36A]" />
                        Why Recommended
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowMatchPopover(false);
                        }}
                        className="text-[#9D8148] hover:text-white text-xs"
                      >
                        ✕
                      </button>
                    </div>
                    <ul className="space-y-1.5 text-[10px] text-[#C8C2B5] font-mono">
                      {matchReasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3 h-3 text-[#D6B36A] flex-shrink-0 mt-0.5" />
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
        <div className="pt-2 border-t border-[#D6B36A]/12 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold font-mono text-[#F7F4EE]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-[#9D8148] line-through font-mono">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {/* Rating Stars & Count */}
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 fill-[#D6B36A] text-[#D6B36A]" />
              <span className="text-[10px] font-semibold text-[#F7F4EE] font-mono">
                {product.rating}
              </span>
              <span className="text-[10px] text-[#9D8148] font-mono">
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
                ? 'bg-[#151518] text-[#9D8148] cursor-not-allowed'
                : 'bg-[#111113] hover:bg-[#D6B36A] text-[#F7F4EE] hover:text-[#050505] border border-[#D6B36A]/25 hover:border-[#D6B36A] shadow-sm hover:shadow-glow-gold'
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
