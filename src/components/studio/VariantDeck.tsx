import React from 'react';
import { Check, ShoppingBag, Heart, Sparkles, Box, ShieldCheck } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';
import { MatchScoreGauge } from '../discovery/MatchScoreGauge';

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
    { name: 'Standard Obsidian', hex: '#111111' },
    { name: 'Pure Platinum', hex: '#E5E7EB' }
  ];

  const sizes = product.availableSizes && product.availableSizes.length > 0 ? product.availableSizes : (
    product.sizes && product.sizes.length > 0 ? product.sizes.map(s => typeof s === 'string' ? s : s.size) : ['Standard']
  );

  const materials = product.materials && product.materials.length > 0 ? product.materials : [product.material || 'Engineered Performance Composite'];

  const score = product.aiScore || (product.popularityScore ? Math.min(99, Math.round(product.popularityScore * 0.95) + 5) : 96);
  const discountVal = product.discountPercentage || product.discountPercent || 0;

  const handleAdd = (e: React.MouseEvent) => {
    addToCart(product, selectedSize, selectedColor);
    if (onAddToCartAnimation) {
      onAddToCartAnimation(e, product);
    }
  };

  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8 rounded-3xl bg-[#0B0B0D]/95 border border-[#D6B36A]/25 shadow-luxury-card text-left">
      {/* Brand & Match Score Header */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D6B36A]/15">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold text-[#D6B36A] uppercase tracking-widest">
              {product.brand}
            </span>
            <span className="text-[#9D8148]">&bull;</span>
            <span className="text-xs font-mono text-[#9E988C]">
              SKU: {product.sku || `AUR-${product.productId}`}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F7F4EE] font-display tracking-tight">
            {product.name}
          </h1>
        </div>

        <MatchScoreGauge score={score} size="md" />
      </div>

      {/* Pricing Header */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl sm:text-4xl font-black text-[#F7F4EE] font-mono">
          {formatPrice(product.price)}
        </span>
        {discountVal > 0 && product.originalPrice && (
          <>
            <span className="text-base text-[#9D8148] line-through font-mono">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D6B36A]/15 border border-[#D6B36A]/40 text-[#F4DFA6] font-mono text-xs font-bold">
              -{discountVal}%
            </span>
          </>
        )}
      </div>

      {/* Colorway Switcher */}
      <div>
        <div className="flex justify-between text-xs font-mono mb-2.5">
          <span className="text-[#9D8148] font-bold uppercase tracking-wider">COLORWAY FINISH:</span>
          <span className="text-[#F4DFA6] font-bold">{selectedColor}</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {colors.map((c: any) => {
            const colName = typeof c === 'string' ? c : c.name;
            const colHex = typeof c === 'string' ? '#333333' : c.hex;
            const isSelected = selectedColor === colName;
            return (
              <button
                key={colName}
                type="button"
                onClick={() => onColorChange(colName)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all text-xs font-mono ${
                  isSelected
                    ? 'bg-[#151518] border-[#D6B36A] text-[#F7F4EE] shadow-glow-gold'
                    : 'bg-[#111113] border-[#D6B36A]/20 text-[#C8C2B5] hover:border-[#D6B36A]/50'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                  style={{ backgroundColor: colHex }}
                />
                <span>{colName}</span>
                {isSelected && <Check className="w-3 h-3 text-[#D6B36A]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sizing Deck */}
      <div>
        <div className="flex justify-between text-xs font-mono mb-2.5">
          <span className="text-[#9D8148] font-bold uppercase tracking-wider">SELECT PROPORTION / SIZE:</span>
          <span className="text-[#F4DFA6] font-bold">{selectedSize}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s: string) => {
            const isSelected = selectedSize === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => onSizeChange(s)}
                className={`min-w-[44px] h-10 px-3 rounded-xl border font-mono text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-[#D6B36A] text-[#050505] border-[#D6B36A] shadow-glow-gold'
                    : 'bg-[#111113] border-[#D6B36A]/20 text-[#C8C2B5] hover:border-[#D6B36A]/50 hover:text-white'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Material & Craftsmanship */}
      {materials.length > 0 && (
        <div>
          <div className="flex justify-between text-xs font-mono mb-2.5">
            <span className="text-[#9D8148] font-bold uppercase tracking-wider">MATERIAL COMPOSITION:</span>
            <span className="text-[#EFE9DD] font-bold">{selectedMaterial}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {materials.map((m: string) => {
              const isSelected = selectedMaterial === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onMaterialChange(m)}
                  className={`px-3 py-1.5 rounded-xl border font-mono text-xs transition-all ${
                    isSelected
                      ? 'bg-[#151518] border-[#D6B36A] text-[#F4DFA6] shadow-sm'
                      : 'bg-[#111113] border-[#D6B36A]/20 text-[#9E988C] hover:text-[#EFE9DD]'
                  }`}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Inventory & Fulfillment Assurance */}
      <div className="p-3.5 rounded-2xl bg-[#050505] border border-[#D6B36A]/15 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-2 text-emerald-400">
          <ShieldCheck className="w-4 h-4 text-[#D6B36A]" />
          <span>Fulfillment Verified via Hyderabad Regional DC</span>
        </div>
        <span className="text-[#9D8148] uppercase text-[10px] font-bold">1-2 DAYS DISPATCH</span>
      </div>

      {/* Action Deck: Add to Bag + Wishlist */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={handleAdd}
          className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] font-extrabold text-sm tracking-wider uppercase shadow-glow-gold hover:brightness-110 flex items-center justify-center gap-2 transition-all"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO DISCOVERY BAG</span>
        </button>

        <button
          onClick={() => toggleWishlist(product)}
          className={`p-4 rounded-2xl border transition-all ${
            isFavorited
              ? 'bg-rose-500 text-white border-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)]'
              : 'bg-[#111113] border-[#D6B36A]/25 text-[#EFE9DD] hover:text-[#F4DFA6] hover:border-[#D6B36A]'
          }`}
          title="Save to Wishlist"
        >
          <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
        </button>
      </div>
    </div>
  );
};
