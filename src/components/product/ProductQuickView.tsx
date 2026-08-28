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

      // Extract initial size
      const defaultSize =
        selectedProduct.availableSizes?.[0] ||
        (typeof selectedProduct.sizes?.[0] === 'string'
          ? selectedProduct.sizes[0]
          : (selectedProduct.sizes?.[0] as any)?.size) ||
        'Standard';
      setSelectedSize(defaultSize);

      // Extract initial color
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
          className="relative w-full max-w-4xl rounded-3xl glass-panel bg-slate-950/95 border border-slate-700/80 shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Close button */}
          <button
            onClick={() => setIsQuickViewOpen(false)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-all border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Column: Large Product Imagery */}
            <div className="p-6 bg-slate-950/60 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
              <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                <ProductImage
                  src={imagesList[activeImageIndex] || selectedProduct.thumbnail}
                  alt={selectedProduct.name}
                  category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
                  className="w-full h-full object-cover object-center"
                />

                {/* Match Score Badge */}
                {selectedProduct.aiScore && (
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full text-xs font-bold bg-slate-950/90 text-emerald-300 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1.5 shadow-glow-emerald">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{selectedProduct.aiScore}% AI Match</span>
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
                          ? 'border-indigo-500 shadow-glow-indigo scale-105'
                          : 'border-slate-800 opacity-60 hover:opacity-100'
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

            {/* Right Column: Brand, Product Name, Price, Rating, Color, Size, AI Rationale, Add to Cart */}
            <div className="p-6 sm:p-8 flex flex-col max-h-[85vh] overflow-y-auto">
              {/* Brand & Stock */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400">
                  {selectedProduct.brand}
                </span>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    isOutOfStock
                      ? 'badge-out-stock'
                      : selectedProduct.stockStatus === 'LOW_STOCK'
                      ? 'badge-low-stock'
                      : 'badge-in-stock'
                  }`}
                >
                  {isOutOfStock
                    ? 'Out of Stock'
                    : selectedProduct.stockStatus === 'LOW_STOCK'
                    ? `Only ${selectedProduct.inventory} left`
                    : 'In Stock — Ships Today'}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white font-display leading-tight mb-2">
                {selectedProduct.name}
              </h2>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-amber-400 text-sm">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 font-bold text-slate-100">{selectedProduct.rating}</span>
                </div>
                <span className="text-xs text-slate-400">({selectedProduct.reviewCount} customer reviews)</span>
                {selectedProduct.material && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-xs text-slate-300 font-medium">{selectedProduct.material}</span>
                  </>
                )}
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-5">
                <span className="text-2xl font-extrabold text-white font-display">
                  {formatPrice(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-sm text-slate-500 line-through">
                    {formatPrice(selectedProduct.originalPrice)}
                  </span>
                )}
                {discountVal > 0 && (
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    Save {discountVal}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                {selectedProduct.description}
              </p>

              {/* Why AI Recommends This */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/50 via-purple-950/30 to-slate-950/50 border border-indigo-500/40 mb-5">
                <div className="flex items-center gap-2 mb-2.5 text-indigo-300 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  Why AI recommends this
                </div>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {selectedProduct.matchReasons ? (
                    selectedProduct.matchReasons.slice(0, 4).map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{reason}</span>
                      </li>
                    ))
                  ) : (
                    <>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5" />
                        <span>Matches your specified budget & style criteria</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 mt-0.5" />
                        <span>Verified in-stock in your size with premium fabric</span>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              {/* Color Selection */}
              {colorList.length > 0 && (
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-300 mb-2 uppercase tracking-wider">
                    Color: <span className="text-white normal-case">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colorList.map(col => (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedColor === col
                            ? 'bg-indigo-600 border-indigo-500 text-white shadow-glow-indigo'
                            : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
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
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      Select Size:
                    </label>
                    <span className="text-[11px] text-indigo-400 hover:underline cursor-pointer">
                      Verified Fit Guide
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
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
                              ? 'bg-indigo-600 border-indigo-500 text-white shadow-glow-indigo'
                              : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-700'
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
              <div className="mt-auto pt-4 border-t border-slate-800 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl bg-slate-800 border border-slate-700 p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-sm font-bold flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-white">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-700 text-white text-sm font-bold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      isOutOfStock
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-glow-indigo'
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
                        ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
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
                  className="w-full text-center text-xs text-slate-400 hover:text-cyan-400 transition-colors flex items-center justify-center gap-1.5 py-1"
                >
                  <span>View comprehensive specifications & material care</span>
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
