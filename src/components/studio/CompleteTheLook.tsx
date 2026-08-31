import React, { useEffect, useState } from 'react';
import { Sparkles, Plus } from 'lucide-react';
import { Product } from '../../types';
import { productService } from '../../services/ProductService';
import { useShop } from '../../context/ShopContext';

interface CompleteTheLookProps {
  currentProduct: Product;
  onSelectProduct: (p: Product) => void;
  onAddToCartAnimation?: (e: React.MouseEvent, product: Product) => void;
}

export const CompleteTheLook: React.FC<CompleteTheLookProps> = ({
  currentProduct,
  onSelectProduct,
  onAddToCartAnimation
}) => {
  const { formatPrice, addToCart } = useShop();
  const [complements, setComplements] = useState<{ product: Product; synergy: string }[]>([]);
  const [loading, setLoading] = useState(true);

  const SYNERGY_TAGS = ['COLOR HARMONY', 'STYLE SYNERGY', 'OCCASION MATCH', 'FUNCTIONAL COMPLEMENT'];

  useEffect(() => {
    const fetchComplements = async () => {
      setLoading(true);
      const all: Product[] = await productService.getProducts();
      const currentCat = currentProduct.category;
      const targetCats = ['Footwear', 'Bags & Accessories', 'Lifestyle', 'Fashion', 'Electronics'].filter(c => c !== currentCat);

      const items: { product: Product; synergy: string }[] = [];
      let tagIdx = 0;
      for (const cat of targetCats.slice(0, 3)) {
        const matching = all.filter((p: Product) => p.category === cat && p.productId !== currentProduct.productId);
        if (matching.length > 0) {
          items.push({
            product: matching[Math.floor(Math.random() * Math.min(5, matching.length))],
            synergy: SYNERGY_TAGS[tagIdx % SYNERGY_TAGS.length]
          });
          tagIdx++;
        }
      }
      setComplements(items);
      setLoading(false);
    };

    fetchComplements();
  }, [currentProduct.productId]);

  if (loading || complements.length === 0) return null;

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#0B0B0D]/90 border border-[#D6B36A]/20 shadow-luxury-card relative overflow-hidden text-left">
      {/* Background Gold Ambient Gradient */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#D6B36A]/10 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#D6B36A]/15">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#D6B36A] animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#F4DFA6]">
              AURA NEURAL STYLIST CONSTELLATION
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#F7F4EE] font-display">
            Complete The Look & Aesthetic Synergy
          </h3>
          <p className="text-xs text-[#9E988C] font-mono mt-0.5">
            AI-harmonized palette, silhouette proportions, and functional synergy.
          </p>
        </div>

        <span className="px-3.5 py-1 rounded-full bg-[#D6B36A]/10 border border-[#D6B36A]/30 text-[10px] font-mono text-[#F4DFA6] font-bold uppercase self-start sm:self-auto shadow-sm">
          3 Curated Synergies
        </span>
      </div>

      {/* Connected Synergy Product Constellation */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {complements.map(({ product: item, synergy }) => (
          <div
            key={item.productId || item.id}
            onClick={() => onSelectProduct(item)}
            className="group relative p-4 rounded-2xl bg-[#111113] hover:bg-[#151518] border border-[#D6B36A]/18 hover:border-[#D6B36A]/60 transition-all cursor-pointer shadow-luxury-card hover:shadow-glow-gold"
          >
            {/* Top Synergy Tag */}
            <div className="flex items-center justify-between mb-2.5">
              <span className="px-2.5 py-0.5 rounded-md bg-[#050505] border border-[#D6B36A]/30 text-[9px] font-mono text-[#F4DFA6] font-extrabold tracking-wider">
                {synergy}
              </span>
              <span className="text-[10px] font-mono text-[#9D8148] uppercase">
                {item.category}
              </span>
            </div>

            {/* Product Thumbnail */}
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#050505] mb-3 relative border border-[#D6B36A]/10">
              <img
                src={item.thumbnail || item.images?.[0]}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
              />
            </div>

            {/* Title & Brand */}
            <div className="text-[10px] font-mono text-[#D6B36A] uppercase font-bold truncate">
              {item.brand}
            </div>
            <div className="text-xs font-bold text-[#F7F4EE] group-hover:text-[#F4DFA6] transition-colors truncate mb-2.5">
              {item.name}
            </div>

            {/* Price & Add */}
            <div className="flex items-center justify-between pt-2.5 border-t border-[#D6B36A]/12">
              <div className="text-xs font-mono font-black text-[#F7F4EE]">
                {formatPrice(item.price)}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(item);
                  if (onAddToCartAnimation) {
                    onAddToCartAnimation(e, item);
                  }
                }}
                className="p-1.5 rounded-lg bg-[#050505] hover:bg-[#D6B36A] text-[#EFE9DD] hover:text-[#050505] border border-[#D6B36A]/20 hover:border-[#D6B36A] text-[10px] font-mono transition-all shadow-sm"
                title="Quick Add to Bag"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
