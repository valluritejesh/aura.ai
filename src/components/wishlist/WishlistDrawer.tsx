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
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="w-screen max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Saved Items ({wishlist.length})
              </h3>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
            {wishlist.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12 space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-400">
                  <Heart className="w-7 h-7" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Your Wishlist is Empty</h4>
                <p className="text-xs text-slate-500 max-w-xs font-sans">
                  Save pieces you love to track availability, price adjustments, and AI match insights.
                </p>
                <button
                  onClick={() => setIsWishlistOpen(false)}
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition-all shadow-xs"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              wishlist.map(item => {
                const p = item.product;
                const pId = p.productId || p.id!;

                return (
                  <div
                    key={pId}
                    className="p-3.5 rounded-xl bg-white border border-slate-200/90 hover:border-purple-200 transition-all flex gap-3.5 items-start shadow-2xs"
                  >
                    <div
                      className="w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer border border-slate-100 bg-slate-50"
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
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-purple-600 block">
                        {p.brand || p.category}
                      </span>
                      <h5
                        className="text-xs font-bold text-slate-900 truncate mb-1 cursor-pointer hover:text-purple-600"
                        onClick={() => {
                          setIsWishlistOpen(false);
                          openQuickView(p);
                        }}
                      >
                        {p.name}
                      </h5>

                      <div className="text-xs font-bold text-slate-900 mb-2">
                        {formatPrice(p.price)}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            addToCart(p);
                            toggleWishlist(p);
                          }}
                          className="flex-1 py-1 px-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Move to Bag</span>
                        </button>

                        <button
                          onClick={() => toggleWishlist(p)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                          title="Remove from wishlist"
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
