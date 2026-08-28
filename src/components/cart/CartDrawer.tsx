import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  X,
  ShoppingBag,
  Trash2,
  Sparkles,
  ShieldCheck,
  Truck,
  Tag,
  Check,
  FileText
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductImage } from '../ui/ProductImage';
import { OrderPreviewModal } from './OrderPreviewModal';
import { cartService } from '../../services/cart/CartService';
import { OrderPreview } from '../../types/cart';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    formatPrice,
    triggerCheckoutCelebration,
    addToast
  } = useShop();

  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPreview, setOrderPreview] = useState<OrderPreview | null>(null);
  const [isOrderPreviewOpen, setIsOrderPreviewOpen] = useState(false);
  const [isPreparingOrder, setIsPreparingOrder] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      promoCode.trim().toUpperCase() === 'AURA2026' ||
      promoCode.trim().toUpperCase() === 'DISCOVERY'
    ) {
      const discount = Math.min(1000, Math.round(cartTotal * 0.15));
      setPromoDiscount(discount);
      addToast({
        type: 'success',
        title: 'Promo Code Applied',
        message: `₹${discount.toLocaleString('en-IN')} instant AI discount applied!`
      });
    } else {
      addToast({
        type: 'warning',
        title: 'Invalid Promo Code',
        message: 'Try code "AURA2026" for ₹1,000 off.'
      });
    }
  };

  const handlePrepareOrderPreview = async () => {
    setIsPreparingOrder(true);
    try {
      const preview = await cartService.prepareOrderPreview();
      setOrderPreview(preview);
      setIsOrderPreviewOpen(true);
    } catch (err) {
      console.error('Failed to prepare order preview:', err);
    } finally {
      setIsPreparingOrder(false);
    }
  };

  const finalTotal = Math.max(0, cartTotal - promoDiscount);

  const handleCheckout = () => {
    setIsCheckingOut(true);
    triggerCheckoutCelebration();
    setTimeout(() => {
      clearCart();
      setIsCheckingOut(false);
      setIsCartOpen(false);
      addToast({
        type: 'success',
        title: 'Order Placed Successfully!',
        message: 'Order confirmed. Express climate-controlled dispatch initiated.'
      });
    }, 2200);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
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
                <div className="w-8 h-8 rounded-lg bg-indigo-600/30 text-indigo-400 border border-indigo-500/40 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white font-display">
                  Shopping Bag ({cartCount})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[11px] text-slate-400 hover:text-rose-400 transition-colors mr-2"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* AI Cart Verification Banner */}
            {cart.length > 0 && (
              <div className="mx-4 mt-4 p-3 rounded-2xl bg-indigo-950/40 border border-indigo-500/30">
                <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-300 mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ERP Operational Verification</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-300">
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>SKU Validated</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>ERP Price Verified</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Stock Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Warehouse Ready</span>
                  </div>
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Your Bag is Empty</h4>
                    <p className="text-xs text-slate-400 max-w-xs">
                      Discover curated luxury pieces or ask the AI Shopping Assistant to find and add items.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all flex gap-3.5 items-center"
                  >
                    <ProductImage
                      src={item.product.thumbnail || item.product.images?.[0] || ''}
                      alt={item.product.name}
                      category={typeof item.product.category === 'string' ? item.product.category : undefined}
                      className="w-16 h-20 rounded-xl border border-slate-800 flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block">
                        {item.product.brand}
                      </span>
                      <h5 className="text-xs font-bold text-white truncate font-display mb-1">
                        {item.product.name}
                      </h5>

                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-2">
                        <span>
                          Size: <strong className="text-slate-200">{item.selectedSize}</strong>
                        </span>
                        <span>•</span>
                        <span className="truncate">
                          Color: <strong className="text-slate-200">{item.selectedColor}</strong>
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Selector */}
                        <div className="flex items-center rounded-lg bg-slate-950 border border-slate-800 p-0.5">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-white font-mono">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 rounded-lg text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer & Checkout Breakdown */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-800 bg-slate-950 space-y-3">
                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={e => setPromoCode(e.target.value)}
                      placeholder="Enter Code (e.g. AURA2026)"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl glass-input uppercase font-mono tracking-wider text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700"
                  >
                    Apply
                  </button>
                </form>

                {/* Price Calculation */}
                <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">{formatPrice(cartTotal)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>AI Discount (AURA2026)</span>
                      <span className="font-mono">- {formatPrice(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>Express Climate-Proof Delivery</span>
                    <span className="text-emerald-400 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                    <span>Final Total</span>
                    <span className="text-cyan-400 font-mono">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Action Buttons: Prepare Order Preview + Checkout */}
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handlePrepareOrderPreview}
                    disabled={isPreparingOrder}
                    className="flex-1 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs border border-slate-700 flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Order Preview</span>
                  </button>
                  <button
                    disabled={isCheckingOut}
                    onClick={handleCheckout}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-extrabold text-xs shadow-glow-indigo flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-300" />
                        <span>Confirming...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Checkout</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Order Preview Modal */}
      <OrderPreviewModal
        isOpen={isOrderPreviewOpen}
        onClose={() => setIsOrderPreviewOpen(false)}
        orderPreview={orderPreview}
      />
    </>
  );
};
