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
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md bg-[#0B0F17] border-l border-slate-800 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 bg-slate-950/80 backdrop-blur-xl flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <h3 className="text-base font-bold text-white font-display">
                Saved Wishlist ({wishlist.length})
              </h3>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-4">
                  <Heart className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white font-display mb-1">Your wishlist is empty</h4>
                <p className="text-xs text-slate-400 max-w-xs mb-6">
                  Save pieces you love to track price drops and AI match revisions.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlist.map(item => {
                const p = item.product;
                const pId = p.productId || p.id!;

                return (
                  <div
                    key={pId}
                    className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800/80 flex gap-3.5 items-start"
                  >
                    <div
                      className="w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer"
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
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                        {p.brand}
                      </span>
                      <h5
                        onClick={() => {
                          setIsWishlistOpen(false);
                          openQuickView(p);
                        }}
                        className="text-xs font-bold text-white truncate font-display mb-1 cursor-pointer hover:text-cyan-300"
                      >
                        {p.name}
                      </h5>

                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-black text-cyan-300 font-mono">
                          {formatPrice(p.price)}
                        </span>
                        {p.aiScore && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold">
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
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Move to Bag</span>
                        </button>

                        <button
                          onClick={() => toggleWishlist(p)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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
