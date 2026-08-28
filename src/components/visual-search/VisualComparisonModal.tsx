import React from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Check, ArrowRightLeft, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface VisualComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  uploadedImageUrl: string;
  matchedProduct: Product;
}

export const VisualComparisonModal: React.FC<VisualComparisonModalProps> = ({
  isOpen,
  onClose,
  uploadedImageUrl,
  matchedProduct
}) => {
  const { addToCart, formatPrice } = useShop();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-2xl rounded-3xl glass-panel bg-slate-950/95 border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-100"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan">
            <div className="w-full h-full bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white font-display">Visual Product Match</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {matchedProduct.aiScore ? `${matchedProduct.aiScore}% Visual Match` : 'Visual Match'}
              </span>
            </div>
            <p className="text-xs text-slate-400">Direct attribute and silhouette comparison</p>
          </div>
        </div>

        {/* Side-by-Side Visual Comparison Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Uploaded Reference Card */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-2">
              Your Reference Image
            </span>
            <div className="h-44 rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center mb-3">
              <img
                src={uploadedImageUrl}
                alt="Reference"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <span className="text-xs text-slate-300 font-semibold">User Reference</span>
          </div>

          {/* Matched Catalog Product Card */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-cyan-500/40 text-center relative overflow-hidden">
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/50 text-[10px] text-cyan-300 font-mono font-bold">
              {matchedProduct.aiScore || 94}% Match
            </div>
            <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block mb-2">
              Catalog Match
            </span>
            <div className="h-44 rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center mb-3">
              <img
                src={matchedProduct.thumbnail || matchedProduct.images?.[0]}
                alt={matchedProduct.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <span className="text-xs text-white font-bold block truncate">{matchedProduct.name}</span>
            <span className="text-sm font-black text-cyan-400 font-display">
              {formatPrice(matchedProduct.price)}
            </span>
          </div>
        </div>

        {/* Match Factors */}
        {matchedProduct.matchReasons && matchedProduct.matchReasons.length > 0 && (
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 block mb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              Why this piece was recommended:
            </span>
            <div className="space-y-1.5 text-xs text-slate-300">
              {matchedProduct.matchReasons.map((r, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-all"
          >
            Close Comparison
          </button>
          <button
            onClick={() => {
              addToCart(matchedProduct);
              onClose();
            }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white text-xs font-bold shadow-glow-cyan flex items-center justify-center gap-2 transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Bag ({formatPrice(matchedProduct.price)})</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
