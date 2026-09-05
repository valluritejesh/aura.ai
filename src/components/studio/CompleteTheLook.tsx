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

  const SYNERGY_TAGS = ['Color Harmony', 'Style Synergy', 'Occasion Match', 'Functional Complement'];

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
    <div className="clean-card p-6 sm:p-7 text-left bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
              Complete The Look
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            AI-Harmonized Styling Synergies
          </h3>
        </div>

        <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold self-start sm:self-auto border border-purple-200">
          3 Complementary Pieces
        </span>
      </div>

      {/* Connected Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {complements.map(({ product: item, synergy }) => (
          <div
            key={item.productId || item.id}
            onClick={() => onSelectProduct(item)}
            className="clean-card p-3.5 flex flex-col justify-between cursor-pointer group hover:border-purple-300"
          >
            <div>
              {/* Synergy Tag */}
              <div className="flex items-center justify-between mb-2">
                <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 text-[10px] font-semibold">
                  {synergy}
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase">
                  {item.category}
                </span>
              </div>

              {/* Product Thumbnail */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-50 mb-2.5 flex items-center justify-center p-2 border border-slate-100">
                <img
                  src={item.thumbnail || item.images?.[0]}
                  alt={item.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-103 transition-transform"
                />
              </div>

              {/* Item Details */}
              <h4 className="text-xs font-bold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-1 mb-1">
                {item.name}
              </h4>
              <div className="text-xs font-bold text-slate-900">
                {formatPrice(item.price)}
              </div>
            </div>

            {/* Quick Add Button */}
            <button
              onClick={e => {
                e.stopPropagation();
                addToCart(item);
                if (onAddToCartAnimation) {
                  onAddToCartAnimation(e, item);
                }
              }}
              className="mt-3 w-full py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-purple-600 hover:text-white text-slate-700 text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Piece</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
