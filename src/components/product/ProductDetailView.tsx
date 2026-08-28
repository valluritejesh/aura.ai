import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';
import { ProductCard } from './ProductCard';
import { ProductImage } from '../ui/ProductImage';
import {
  ArrowLeft,
  Star,
  Heart,
  ShoppingBag,
  Sparkles,
  Truck,
  CheckCircle2,
  Check
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProduct,
    setActiveTab,
    addToCart,
    toggleWishlist,
    isInWishlist,
    formatPrice,
    products
  } = useShop();

  const { triggerStarterPrompt } = useAI();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [pinCode, setPinCode] = useState('560001');
  const [pinChecked, setPinChecked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-400">No product selected.</p>
        <button
          onClick={() => setActiveTab('home')}
          className="mt-4 px-6 py-2 rounded-xl bg-indigo-600 text-white font-medium"
        >
          Return to Discovery
        </button>
      </div>
    );
  }

  const pId = selectedProduct.productId || selectedProduct.id!;
  const isFavorited = isInWishlist(pId);
  const isOutOfStock = selectedProduct.stockStatus === 'OUT_OF_STOCK' || selectedProduct.inventory === 0;

  const imagesList =
    selectedProduct.images && selectedProduct.images.length > 0
      ? selectedProduct.images
      : [selectedProduct.thumbnail];

  // Similar AI Recommendations
  const similarProducts = products
    .filter(
      p =>
        (p.productId || p.id) !== pId &&
        (p.category === selectedProduct.category ||
          p.attributes?.waterproof === selectedProduct.attributes?.waterproof)
    )
    .slice(0, 4);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinCode.length === 6) {
      setPinChecked(true);
    }
  };

  const discountVal = selectedProduct.discountPercentage || selectedProduct.discountPercent || 0;

  const sizeList: string[] = (selectedProduct.sizes || []).map(s =>
    typeof s === 'string' ? s : (s as any).size || 'Standard'
  );

  const colorList: string[] = (selectedProduct.colors || []).map(c =>
    typeof c === 'string' ? c : (c as any).name || 'Standard'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => setActiveTab('home')}
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span>Home</span>
          <span>/</span>
          <span>{selectedProduct.category}</span>
          <span>/</span>
          <span className="text-slate-300 font-medium">{selectedProduct.name}</span>
        </div>
      </div>

      {/* Main Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Images (7 cols) */}
        <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
          {/* Thumbnails */}
          {imagesList.length > 1 && (
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-24 rounded-2xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                    activeImage === idx
                      ? 'border-indigo-500 shadow-glow-indigo scale-105'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <ProductImage
                    src={img}
                    alt="detail"
                    category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Hero Image */}
          <div className="relative flex-1 aspect-[4/5] rounded-3xl overflow-hidden bg-slate-950 border border-slate-800">
            <ProductImage
              src={imagesList[activeImage] || selectedProduct.thumbnail}
              alt={selectedProduct.name}
              category={typeof selectedProduct.category === 'string' ? selectedProduct.category : undefined}
              className="w-full h-full object-cover object-center"
            />
            {selectedProduct.aiScore && (
              <div className="absolute top-4 left-4 px-4 py-2 rounded-full text-xs font-bold bg-indigo-950/90 text-cyan-300 border border-indigo-500/40 backdrop-blur-xl shadow-glow-indigo flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>{selectedProduct.aiScore}% Match Score</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Buy Box & Specs (5 cols) */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
              {selectedProduct.brand}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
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
                ? `Low Stock — Only ${selectedProduct.inventory} remaining`
                : 'In Stock — Guaranteed Dispatch'}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white font-display leading-tight mb-3">
            {selectedProduct.name}
          </h1>

          <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center text-amber-400 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span className="ml-1 font-bold text-slate-100">{selectedProduct.rating}</span>
            </div>
            <span className="text-xs text-slate-400">({selectedProduct.reviewCount} reviews)</span>
            {selectedProduct.material && (
              <>
                <span className="text-slate-600">•</span>
                <span className="text-xs text-slate-300 font-medium">{selectedProduct.material}</span>
              </>
            )}
          </div>

          {/* Pricing Box */}
          <div className="p-5 rounded-2xl glass-panel bg-slate-950/70 border border-slate-800 mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-white font-display">
                {formatPrice(selectedProduct.price)}
              </span>
              {selectedProduct.originalPrice > selectedProduct.price && (
                <span className="text-base text-slate-500 line-through">
                  {formatPrice(selectedProduct.originalPrice)}
                </span>
              )}
              {discountVal > 0 && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {discountVal}% OFF
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">Inclusive of all taxes. Free express shipping.</p>
          </div>

          {/* AI Match Rationale Box */}
          {selectedProduct.matchReasons && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/50 via-purple-950/30 to-slate-950/50 border border-indigo-500/40 mb-6 shadow-glow-indigo">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  AI Match Criteria Breakdown
                </div>
                <button
                  onClick={() =>
                    triggerStarterPrompt(
                      `Tell me more about how ${selectedProduct.name} matches coastal wedding requirements.`
                    )
                  }
                  className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1"
                >
                  Ask AI Details
                </button>
              </div>

              <ul className="space-y-2 text-xs text-slate-200 mb-4">
                {selectedProduct.matchReasons.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              {selectedProduct.matchCriteria && (
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-indigo-500/20 text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Occasion Fit</span>
                      <span className="font-bold text-indigo-300">
                        {selectedProduct.matchCriteria.occasionMatch}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-500 h-full rounded-full"
                        style={{ width: `${selectedProduct.matchCriteria.occasionMatch}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Weatherproof Spec</span>
                      <span className="font-bold text-cyan-300">
                        {selectedProduct.matchCriteria.weatherMatch}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-cyan-400 h-full rounded-full"
                        style={{ width: `${selectedProduct.matchCriteria.weatherMatch}%` }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Color Picker */}
          {colorList.length > 0 && (
            <div className="mb-4">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider block mb-2">
                Select Color:
              </label>
              <div className="flex flex-wrap gap-2">
                {colorList.map(c => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      selectedColor === c
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-glow-indigo'
                        : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Picker */}
          {sizeList.length > 0 && (
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Select Size:
                </label>
                <span className="text-xs text-indigo-400 cursor-pointer">Size Guide</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {sizeList.map(sz => {
                  const isAvailable =
                    !selectedProduct.availableSizes ||
                    selectedProduct.availableSizes.includes(sz);

                  return (
                    <button
                      key={sz}
                      disabled={!isAvailable}
                      onClick={() => setSelectedSize(sz)}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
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

          {/* Add to Bag and Wishlist */}
          <div className="flex items-center gap-3 mb-6">
            <motion.button
              whileTap={{ scale: 0.98 }}
              disabled={isOutOfStock}
              onClick={() => addToCart(selectedProduct, selectedSize, selectedColor, quantity)}
              className={`flex-1 py-4 px-8 rounded-2xl font-bold text-base flex items-center justify-center gap-2.5 transition-all ${
                isOutOfStock
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-glow-indigo'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>
                {isOutOfStock
                  ? 'Out of Stock'
                  : `Add to Bag • ${formatPrice(selectedProduct.price * quantity)}`}
              </span>
            </motion.button>

            <button
              onClick={() => toggleWishlist(selectedProduct)}
              className={`p-4 rounded-2xl border transition-all ${
                isFavorited
                  ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              <Heart className={`w-6 h-6 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Delivery & Pincode Checker */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 mb-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 mb-2">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Delivery & Availability Check</span>
            </div>
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                type="text"
                value={pinCode}
                onChange={e => {
                  setPinCode(e.target.value);
                  setPinChecked(false);
                }}
                maxLength={6}
                placeholder="Enter 6-digit Pincode"
                className="flex-1 px-3 py-2 text-xs rounded-xl glass-input text-slate-100"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
              >
                Check
              </button>
            </form>
            {pinChecked && (
              <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1.5 font-medium">
                <Check className="w-3.5 h-3.5" />
                Delivery to {pinCode} guaranteed within 48 hours by Express Courier.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Deep Specification & Fabric Description */}
      <div className="mt-16 pt-12 border-t border-slate-800">
        <h3 className="text-2xl font-bold text-white font-display mb-6">
          Architectural Engineering & Material Specifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl glass-panel bg-slate-900/50 border border-slate-800">
            <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-wider mb-3">
              Design & Silhouette Rationale
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedProduct.description}
            </p>
          </div>

          <div className="p-6 rounded-2xl glass-panel bg-slate-900/50 border border-slate-800">
            <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-3">
              Key Proprietary Features
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {(selectedProduct.features || []).map((f, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Similar AI Recommendations Carousel */}
      {similarProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Coordinated Recommendations
              </span>
              <h3 className="text-2xl font-bold text-white font-display">
                You May Also Match With
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map(p => (
              <ProductCard key={p.productId || p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
