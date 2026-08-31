import React from 'react';
import { useShop } from '../../context/ShopContext';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductImage } from '../ui/ProductImage';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    openQuickView,
    formatPrice
  } = useShop();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsWishlistOpen(false)}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md bg-[#0B0B0D] border-l border-[#D6B36A]/20 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#D6B36A]/15 bg-[#050505]/90 backdrop-blur-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <h3 className="text-base font-extrabold text-[#F7F4EE] font-display">
                Saved Curations ({wishlist.length})
              </h3>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 rounded-xl text-[#C8C2B5] hover:text-white hover:bg-[#151518] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-[#111113] border border-[#D6B36A]/20 flex items-center justify-center text-[#9D8148] mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-[#F7F4EE] font-display mb-1">Your wishlist is empty</h4>
                <p className="text-xs text-[#9E988C] max-w-xs mb-6 font-sans">
                  Save pieces you love to track price adjustments and AI match revisions.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] text-xs font-bold font-mono tracking-wider uppercase transition-all shadow-glow-gold hover:brightness-110"
                >
                  Explore Showroom
                </button>
              </div>
            ) : (
              wishlist.map(item => {
                const p = item.product;
                const pId = p.productId || p.id!;

                return (
                  <div
                    key={pId}
                    className="p-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/18 hover:border-[#D6B36A]/50 transition-all flex gap-3.5 items-start shadow-sm"
                  >
                    <div
                      className="w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer border border-[#D6B36A]/20"
                      onClick={() => {
                        setIsWishlistOpen(false);
                        openQuickView(p);
                      }}
                    >
                      <ProductImage
                        src={p.thumbnail || p.images?.[0] || ''}
                        alt={p.name}
                        category={typeof p.category === 'string' ? p.category : undefined}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D6B36A] block font-mono">
                        {p.brand}
                      </span>
                      <h5
                        onClick={() => {
                          setIsWishlistOpen(false);
                          openQuickView(p);
                        }}
                        className="text-xs font-bold text-[#F7F4EE] truncate font-display mb-1 cursor-pointer hover:text-[#F4DFA6]"
                      >
                        {p.name}
                      </h5>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-black text-[#F4DFA6] font-mono">
                          {formatPrice(p.price)}
                        </span>
                        {p.aiScore && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D6B36A]/15 text-[#F4DFA6] border border-[#D6B36A]/30 font-bold font-mono">
                            {p.aiScore}% Match
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            addToCart(p);
                            toggleWishlist(p);
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm font-mono"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Move to Bag</span>
                        </button>

                        <button
                          onClick={() => toggleWishlist(p)}
                          className="p-1.5 rounded-lg bg-[#151518] hover:bg-[#202025] text-[#9D8148] hover:text-rose-400 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
