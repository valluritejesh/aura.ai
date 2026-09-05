import React, { useState } from 'react';
import { ArrowLeft, Compass, Sparkles, Sliders } from 'lucide-react';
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
    return 'Standard';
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
    return product.material || 'Premium Composite';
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
      className="relative w-full max-w-5xl mx-auto space-y-6"
    >
      {/* Top Studio Breadcrumbs & Status Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-purple-700 transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 text-purple-600" />
          <span>Back to Discovery</span>
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-semibold text-purple-700">
            <Sliders className="w-3.5 h-3.5 text-purple-600" />
            <span>AURA Product Studio</span>
          </div>

          <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] text-slate-500 font-medium">
            SKU: <strong className="text-slate-900 font-mono">{product.productId}</strong>
          </div>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 360 Draggable Product Viewer */}
        <div className="lg:col-span-7">
          <ProductViewer360
            product={product}
            selectedColor={selectedColor}
            selectedMaterial={selectedMaterial}
          />
        </div>

        {/* Right Column: Variant & Config Deck */}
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

      {/* Semantic Description & Craftsmanship Breakdown */}
      <div className="clean-card p-6 text-left">
        <h4 className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-2 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Craftsmanship & Curation Insights</span>
        </h4>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans mb-4">
          {product.semanticDescription || product.description}
        </p>

        {product.useCases && product.useCases.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
            <span className="text-[10px] uppercase text-slate-400 font-bold mr-1">
              Curated For:
            </span>
            {product.useCases.map((u, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700">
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
