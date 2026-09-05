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
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsQuickViewOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden z-10 my-8 text-slate-900"
        >
          {/* Close Button */}
          <button
            onClick={() => setIsQuickViewOpen(false)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8">
            {/* Left: Product Images */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden flex items-center justify-center p-6">
                {selectedProduct.aiScore && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{selectedProduct.aiScore}% Match</span>
                    </span>
                  </div>
                )}

                <ProductImage
                  src={imagesList[activeImageIndex] || selectedProduct.thumbnail || ''}
                  alt={selectedProduct.name}
                  category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Thumbnails */}
              {imagesList.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {imagesList.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-14 h-14 rounded-xl border-2 overflow-hidden flex-shrink-0 bg-slate-50 p-1 transition-all ${
                        activeImageIndex === idx
                          ? 'border-purple-600 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
                    {selectedProduct.brand || selectedProduct.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{selectedProduct.rating?.toFixed(1) || '4.8'}</span>
                    <span className="text-slate-400">({selectedProduct.reviewCount || 150})</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                  {selectedProduct.name}
                </h2>

                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 mb-4">
                  {selectedProduct.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-slate-900">
                    {formatPrice(selectedProduct.price)}
                  </span>
                  {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(selectedProduct.originalPrice)}
                    </span>
                  )}
                  {discountVal > 0 && (
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {discountVal}% OFF
                    </span>
                  )}
                </div>

                {/* Color Selector */}
                {colorList.length > 0 && (
                  <div className="space-y-1.5 mb-3">
                    <label className="text-xs font-semibold text-slate-700">Color</label>
                    <div className="flex flex-wrap gap-2">
                      {colorList.map((col, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedColor(col)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                            selectedColor === col
                              ? 'bg-purple-600 text-white font-bold shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {col}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                {sizeList.length > 0 && (
                  <div className="space-y-1.5 mb-4">
                    <label className="text-xs font-semibold text-slate-700">Size</label>
                    <div className="flex flex-wrap gap-2">
                      {sizeList.map((sz, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedSize(sz)}
                          className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                            selectedSize === sz
                              ? 'bg-purple-600 text-white font-bold shadow-xs'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => toggleWishlist(selectedProduct)}
                  className={`p-3 rounded-xl border transition-colors ${
                    isFavorited
                      ? 'bg-rose-50 text-rose-500 border-rose-200'
                      : 'border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-slate-50'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm ${
                    isOutOfStock
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
