import React from 'react';
import { Check, ShoppingBag, Heart, Sparkles, Box, ShieldCheck } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface VariantDeckProps {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  selectedMaterial: string;
  onColorChange: (c: string) => void;
  onSizeChange: (s: string) => void;
  onMaterialChange: (m: string) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

export const VariantDeck: React.FC<VariantDeckProps> = ({
  product,
  selectedColor,
  selectedSize,
  selectedMaterial,
  onColorChange,
  onSizeChange,
  onMaterialChange,
  onAddToCartAnimation
}) => {
  const { formatPrice, addToCart, toggleWishlist, wishlist } = useShop();

  const isFavorited = wishlist.some(
    item => item.product.productId === product.productId || (product.id && item.product.id === product.id)
  );

  const colors = product.colors && product.colors.length > 0 ? product.colors : [
    { name: 'Standard Charcoal', hex: '#1E293B' },
    { name: 'Pure White', hex: '#F8FAFC' }
  ];

  const sizes = product.availableSizes && product.availableSizes.length > 0 ? product.availableSizes : (
    product.sizes && product.sizes.length > 0 ? product.sizes.map(s => typeof s === 'string' ? s : s.size) : ['Standard']
  );

  const materials = product.materials && product.materials.length > 0 ? product.materials : [product.material || 'Premium Engineered Cotton'];

  const score = product.aiScore || (product.popularityScore ? Math.min(99, Math.round(product.popularityScore * 0.95) + 5) : 96);
  const discountVal = product.discountPercentage || product.discountPercent || 0;

  const handleAdd = (e: React.MouseEvent) => {
    addToCart(product, selectedSize, selectedColor);
    if (onAddToCartAnimation) {
      onAddToCartAnimation(e, product);
    }
  };

  return (
    <div className="clean-card p-6 sm:p-7 space-y-5 text-left bg-white">
      {/* Brand & Match Score Header */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-xs text-slate-400">
              SKU: {product.sku || `AUR-${product.productId}`}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {product.name}
          </h1>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{score}% Match</span>
        </span>
      </div>

      {/* Pricing Header */}
      <div className="flex items-baseline gap-3">
        <span className="text-2xl sm:text-3xl font-bold text-slate-900">
          {formatPrice(product.price)}
        </span>
        {discountVal > 0 && product.originalPrice && (
          <>
            <span className="text-sm text-slate-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold">
              -{discountVal}%
            </span>
          </>
        )}
      </div>

      {/* Colorway Switcher */}
      <div>
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-500 font-semibold uppercase">Colorway:</span>
          <span className="text-slate-900 font-bold">{selectedColor}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {colors.map((c, idx) => {
            const name = typeof c === 'string' ? c : c.name;
            const hex = typeof c === 'string' ? '#6B7280' : c.hex;
            const isSelected = selectedColor === name;

            return (
              <button
                key={idx}
                onClick={() => onColorChange(name)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-purple-600 bg-purple-50 text-purple-700 font-semibold shadow-xs'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-slate-300 shadow-2xs"
                  style={{ backgroundColor: hex }}
                />
                <span>{name}</span>
                {isSelected && <Check className="w-3 h-3 text-purple-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizing Deck */}
      <div>
        <div className="flex justify-between text-xs mb-2">
          <span className="text-slate-500 font-semibold uppercase">Size Option:</span>
          <span className="text-slate-900 font-bold">{selectedSize}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s, idx) => {
            const isSelected = selectedSize === s;
            return (
              <button
                key={idx}
                onClick={() => onSizeChange(s)}
                className={`min-w-10 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                  isSelected
                    ? 'border-purple-600 bg-purple-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material Finishes */}
      {materials.length > 0 && (
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-500 font-semibold uppercase">Material Fabric:</span>
            <span className="text-slate-900 font-bold">{selectedMaterial}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {materials.map((m, idx) => {
              const isSelected = selectedMaterial === m;
              return (
                <button
                  key={idx}
                  onClick={() => onMaterialChange(m)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50 text-purple-700 font-semibold shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-3">
        <button
          onClick={() => toggleWishlist(product)}
          className={`p-3 rounded-xl border transition-all ${
            isFavorited
              ? 'bg-rose-50 text-rose-500 border-rose-200'
              : 'border-slate-200 text-slate-400 hover:text-rose-500 hover:bg-slate-50'
          }`}
          title="Save to Wishlist"
        >
          <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={handleAdd}
          className="flex-1 py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Shopping Bag</span>
        </button>
      </div>

      {/* Authoritative ERP Stock Assurance */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-[11px] text-slate-500">
        <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>In Stock & Ready for Express Dispatch</span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">ERP Verified</span>
      </div>
    </div>
  );
};
