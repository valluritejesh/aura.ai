import React, { useState } from 'react';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types';
import { ProductViewer360 } from './ProductViewer360';
import { VariantDeck } from './VariantDeck';
import { CompleteTheLook } from './CompleteTheLook';
import { useShop } from '../../context/ShopContext';

interface ProductStudioProps {
  product: Product;
  onBack?: () => void;
  onSelectProduct?: (p: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

export const ProductStudio: React.FC<ProductStudioProps> = ({
  product,
  onBack,
  onSelectProduct,
  onAddToCartAnimation
}) => {
  const { setActiveTab } = useShop();

  const [selectedColor, setSelectedColor] = useState<string>(() => {
    if (product.colors && product.colors.length > 0) {
      const first = product.colors[0];
      return typeof first === 'string' ? first : first.name;
    }
    return 'Standard Obsidian';
  });

  const [selectedSize, setSelectedSize] = useState<string>(() => {
    if (product.availableSizes && product.availableSizes.length > 0) {
      return product.availableSizes[0];
    }
    if (product.sizes && product.sizes.length > 0) {
      const s = product.sizes[0];
      return typeof s === 'string' ? s : s.size;
    }
    return 'Standard';
  });

  const [selectedMaterial, setSelectedMaterial] = useState<string>(() => {
    if (product.materials && product.materials.length > 0) {
      return product.materials[0];
    }
    return product.material || 'Engineered Performance Composite';
  });

  const handleBack = () => {
    if (onBack) onBack();
    else setActiveTab('home');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8"
    >
      {/* Top Studio Breadcrumbs & Status Bar in Luxury Glass */}
      <div className="flex items-center justify-between pb-4 border-b border-[#D6B36A]/15">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B0B0D]/90 hover:bg-[#151518] border border-[#D6B36A]/20 text-xs font-mono text-[#EFE9DD] hover:text-[#F4DFA6] hover:border-[#D6B36A] transition-all shadow-hud-card"
        >
          <ArrowLeft className="w-4 h-4 text-[#D6B36A]" />
          <span>RETURN TO DISCOVERY FIELD</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D6B36A]/10 border border-[#D6B36A]/30 text-[11px] font-mono text-[#F4DFA6]">
            <Compass className="w-3.5 h-3.5 text-[#D6B36A] animate-spin-slow" />
            <span>AURA 3D PRODUCT STUDIO ACTIVE</span>
          </div>

          <div className="px-3.5 py-1 rounded-full bg-[#0B0B0D] border border-[#D6B36A]/20 text-[11px] font-mono text-[#9D8148]">
            SHOWROOM REF: <strong className="text-[#F7F4EE]">{product.productId}</strong>
          </div>
        </div>
      </div>

      {/* Main Studio Grid: Left 360 Turntable (7 Cols) + Right Variant Deck (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 360 Draggable Product Viewer */}
        <div className="lg:col-span-7">
          <ProductViewer360
            product={product}
            selectedColor={selectedColor}
            selectedMaterial={selectedMaterial}
          />
        </div>

        {/* Right Column: Surrounding HUD Variant & Config Deck */}
        <div className="lg:col-span-5">
          <VariantDeck
            product={product}
            selectedColor={selectedColor}
            selectedSize={selectedSize}
            selectedMaterial={selectedMaterial}
            onColorChange={setSelectedColor}
            onSizeChange={setSelectedSize}
            onMaterialChange={setSelectedMaterial}
            onAddToCartAnimation={onAddToCartAnimation}
          />
        </div>
      </div>

      {/* Semantic Description & Detailed Technical Breakdown in Obsidian Glass */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 shadow-luxury-card text-left">
        <h4 className="text-xs font-mono uppercase tracking-widest text-[#F4DFA6] font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
          <span>AURA CRAFTSMANSHIP & CURATION NOTES</span>
        </h4>
        <p className="text-sm sm:text-base text-[#EFE9DD] leading-relaxed font-sans mb-4">
          {product.semanticDescription || product.description}
        </p>

        {product.useCases && product.useCases.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-[#D6B36A]/12">
            <span className="text-[10px] font-mono uppercase text-[#9D8148] font-bold self-center mr-1">
              CURATED USE CASES:
            </span>
            {product.useCases.map((u, i) => (
              <span key={i} className="px-3 py-1 rounded-xl bg-[#111113] border border-[#D6B36A]/20 text-xs font-mono text-[#E7CB8A]">
                {u}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Connected Synergy: Complete The Look */}
      <CompleteTheLook
        currentProduct={product}
        onSelectProduct={p => {
          if (onSelectProduct) onSelectProduct(p);
        }}
        onAddToCartAnimation={onAddToCartAnimation}
      />
    </motion.div>
  );
};
