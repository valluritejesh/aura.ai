import React, { useState, useEffect } from 'react';
import { useShop } from '../../context/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, Sparkles, Check, ArrowRight } from 'lucide-react';
import { ProductImage } from '../ui/ProductImage';

export const ProductQuickView: React.FC = () => {
  const {
    selectedProduct,
    isQuickViewOpen,
    setIsQuickViewOpen,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
    openProductDetail
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setActiveImageIndex(0);

      const defaultSize =
        selectedProduct.availableSizes?.[0] ||
        (typeof selectedProduct.sizes?.[0] === 'string'
          ? selectedProduct.sizes[0]
          : (selectedProduct.sizes?.[0] as any)?.size) ||
        'Standard';
      setSelectedSize(defaultSize);

      const defaultColor =
        typeof selectedProduct.colors?.[0] === 'string'
          ? selectedProduct.colors[0]
          : (selectedProduct.colors?.[0] as any)?.name || 'Standard';
      setSelectedColor(defaultColor);

      setQuantity(1);
    }
  }, [selectedProduct]);

  if (!isQuickViewOpen || !selectedProduct) return null;

  const pId = selectedProduct.productId || selectedProduct.id!;
  const isFavorited = isInWishlist(pId);
  const isOutOfStock = selectedProduct.stockStatus === 'OUT_OF_STOCK' || selectedProduct.inventory === 0;

  const imagesList = selectedProduct.images && selectedProduct.images.length > 0
    ? selectedProduct.images
    : [selectedProduct.thumbnail];

  const handleAddToCart = async () => {
    const success = await addToCart(selectedProduct, selectedSize, selectedColor, quantity);
    if (success) {
      setIsQuickViewOpen(false);
    }
  };

  const colorList: string[] = (selectedProduct.colors || []).map(c =>
    typeof c === 'string' ? c : (c as any).name || 'Standard'
  );

  const sizeList: string[] = (selectedProduct.sizes || []).map(s =>
    typeof s === 'string' ? s : (s as any).size || 'Standard'
  );

  const discountVal = selectedProduct.discountPercentage || selectedProduct.discountPercent || 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsQuickViewOpen(false)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl rounded-3xl bg-[#0B0B0D]/95 border border-[#D6B36A]/30 shadow-2xl overflow-hidden z-10 my-8 text-[#F7F4EE]"
        >
          {/* Close button */}
          <button
            onClick={() => setIsQuickViewOpen(false)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#111113]/90 hover:bg-[#1C1C22] text-[#C8C2B5] hover:text-white transition-all border border-[#D6B36A]/20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Column: Large Product Imagery */}
            <div className="p-6 bg-[#050505] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#D6B36A]/15">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#0B0B0D] border border-[#D6B36A]/20">
                <ProductImage
                  src={imagesList[activeImageIndex] || selectedProduct.thumbnail}
                  alt={selectedProduct.name}
                  category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
                  className="w-full h-full object-cover object-center"
                />

                {/* Match Score Badge */}
                {selectedProduct.aiScore && (
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold bg-[#0B0B0D]/90 text-[#F4DFA6] border border-[#D6B36A]/40 backdrop-blur-md flex items-center gap-1.5 shadow-glow-gold font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
                    <span>{selectedProduct.aiScore}% Match</span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {imagesList.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-1">
                  {imagesList.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeImageIndex === idx
                          ? 'border-[#D6B36A] shadow-glow-gold scale-105'
                          : 'border-[#D6B36A]/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={img}
                        alt="thumb"
                        category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Details & Actions */}
            <div className="p-6 sm:p-8 flex flex-col max-h-[85vh] overflow-y-auto bg-[#0B0B0D]">
              {/* Brand & Stock */}
              <div className="flex items-center justify-between gap-2 mb-1.5 font-mono">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#D6B36A]">
                  {selectedProduct.brand}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    isOutOfStock
                      ? 'text-rose-400 bg-rose-950/30 border border-rose-500/30'
                      : selectedProduct.stockStatus === 'LOW_STOCK'
                      ? 'text-amber-400 bg-amber-950/30 border border-amber-500/30'
                      : 'text-emerald-400 bg-emerald-950/30 border border-emerald-500/30'
                  }`}
                >
                  {isOutOfStock
                    ? 'Out of Stock'
                    : selectedProduct.stockStatus === 'LOW_STOCK'
                    ? `Only ${selectedProduct.inventory} left`
                    : 'In Stock & Verified'}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-[#F7F4EE] font-display leading-tight mb-2">
                {selectedProduct.name}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-amber-400 text-sm">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 font-bold text-[#F7F4EE]">{selectedProduct.rating}</span>
                </div>
                <span className="text-xs text-[#9E988C] font-mono">({selectedProduct.reviewCount} reviews)</span>
                {selectedProduct.material && (
                  <>
                    <span className="text-[#9D8148]">&bull;</span>
                    <span className="text-xs text-[#C8C2B5] font-medium">{selectedProduct.material}</span>
                  </>
                )}
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-[#111113] border border-[#D6B36A]/20 mb-5">
                <span className="text-2xl font-extrabold text-[#F7F4EE] font-mono">
                  {formatPrice(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-sm text-[#9D8148] line-through font-mono">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                )}
                {discountVal > 0 && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#D6B36A]/15 text-[#F4DFA6] border border-[#D6B36A]/30 font-mono">
                    Save {discountVal}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-[#C8C2B5] leading-relaxed mb-5 font-sans">
                {selectedProduct.description}
              </p>

              {/* Why AI Recommends This */}
              <div className="p-4 rounded-2xl bg-[#111113] border border-[#D6B36A]/25 mb-5">
                <div className="flex items-center gap-2 mb-2.5 text-[#F4DFA6] font-bold text-xs uppercase tracking-wider font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span>Why AURA Selected This</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#EFE9DD]">
                  {selectedProduct.matchReasons ? (
                    selectedProduct.matchReasons.slice(0, 4).map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D6B36A] mt-0.5 flex-shrink-0" />
                        <span>{reason}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D6B36A] mt-0.5" />
                        <span>Matches specified discovery parameters</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#D6B36A] mt-0.5" />
                        <span>Verified authentic inventory & craftsmanship</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Color Selection */}
              {colorList.length > 0 && (
                <div className="mb-4">
                  <label className="block text-xs font-bold text-[#9D8148] mb-2 uppercase tracking-wider font-mono">
                    Color: <span className="text-[#F7F4EE] normal-case">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colorList.map(col => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all font-mono ${
                          selectedColor === col
                            ? 'bg-[#151518] border-[#D6B36A] text-[#F7F4EE] shadow-glow-gold'
                            : 'bg-[#111113] border-[#D6B36A]/20 text-[#C8C2B5] hover:text-white'
                        }`}
                      >
                        {col}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {sizeList.length > 0 && (
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2 font-mono">
                    <label className="text-xs font-bold text-[#9D8148] uppercase tracking-wider">
                      Select Size:
                    </label>
                    <span className="text-[11px] text-[#F4DFA6] hover:underline cursor-pointer">
                      Size & Fit Guide
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono">
                    {sizeList.map(sz => {
                      const isAvailable =
                        !selectedProduct.availableSizes ||
                        selectedProduct.availableSizes.includes(sz);

                      return (
                        <button
                          key={sz}
                          disabled={!isAvailable}
                          onClick={() => setSelectedSize(sz)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                            !isAvailable
                              ? 'border-slate-800 text-slate-600 line-through cursor-not-allowed bg-slate-900/50'
                              : selectedSize === sz
                              ? 'bg-[#D6B36A] border-[#D6B36A] text-[#050505] shadow-glow-gold'
                              : 'bg-[#111113] border-[#D6B36A]/20 text-[#C8C2B5] hover:bg-[#151518] hover:text-white'
                          }`}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions: Quantity + Add to Cart + Wishlist */}
              <div className="mt-auto pt-4 border-t border-[#D6B36A]/15 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl bg-[#050505] border border-[#D6B36A]/20 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-[#111113] hover:bg-[#151518] text-white text-sm font-bold flex items-center justify-center font-mono"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-[#F7F4EE] font-mono">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-[#111113] hover:bg-[#151518] text-white text-sm font-bold flex items-center justify-center font-mono"
                    >
                      +
                    </button>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all font-mono uppercase tracking-wider ${
                      isOutOfStock
                        ? 'bg-[#151518] text-[#9D8148] cursor-not-allowed border border-slate-800'
                        : 'bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] shadow-glow-gold hover:brightness-110'
                    }`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {isOutOfStock
                        ? 'Out of Stock'
                        : `Add to Bag • ${formatPrice(selectedProduct.price * quantity)}`}
                    </span>
                  </motion.button>

                  <button
                    onClick={() => toggleWishlist(selectedProduct)}
                    className={`p-3.5 rounded-xl border transition-all ${
                      isFavorited
                        ? 'bg-rose-500 text-white border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]'
                        : 'bg-[#111113] border-[#D6B36A]/25 text-[#EFE9DD] hover:text-[#F4DFA6]'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setIsQuickViewOpen(false);
                    openProductDetail(selectedProduct);
                  }}
                  className="w-full text-center text-xs text-[#9D8148] hover:text-[#F4DFA6] transition-colors flex items-center justify-center gap-1.5 py-1 font-mono"
                >
                  <span>View comprehensive craftsmanship & material specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
