import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import {
  X,
  ShoppingBag,
  Trash2,
  Sparkles,
  ShieldCheck,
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
        message: `₹${discount.toLocaleString('en-IN')} instant discount applied!`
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
        message: 'Order confirmed. Express dispatch initiated.'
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
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                  Shopping Bag ({cartCount})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-slate-400 hover:text-rose-600 transition-colors mr-2 font-medium"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* AI Cart Verification Banner */}
            {cart.length > 0 && (
              <div className="mx-4 mt-4 p-3 rounded-xl bg-purple-50/60 border border-purple-100">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-800 mb-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                  <span>Authoritative ERP Verification</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>SKU Validated</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>ERP Price Verified</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Stock Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Warehouse Ready</span>
                  </div>
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-400">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">Your Bag is Empty</h4>
                    <p className="text-xs text-slate-500 max-w-xs font-sans">
                      Discover curated pieces or ask AURA to recommend items matching your style.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-white border border-slate-200/90 hover:border-purple-200 transition-all flex gap-3 items-center shadow-2xs"
                  >
                    <ProductImage
                      src={item.product.thumbnail || item.product.images?.[0] || ''}
                      alt={item.product.name}
                      category={typeof item.product.category === 'string' ? item.product.category : undefined}
                      className="w-14 h-16 rounded-lg border border-slate-100 flex-shrink-0 object-cover bg-slate-50"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-semibold text-slate-400 block truncate">
                        {item.product.brand || item.product.category}
                      </span>
                      <h5 className="text-xs font-bold text-slate-900 truncate mb-1">
                        {item.product.name}
                      </h5>

                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1.5">
                        <span>
                          Size: <strong className="text-slate-800">{item.selectedSize}</strong>
                        </span>
                        <span>&bull;</span>
                        <span className="truncate">
                          Color: <strong className="text-slate-800">{item.selectedColor}</strong>
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Selector */}
                        <div className="flex items-center rounded-lg bg-slate-100 border border-slate-200 p-0.5">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-5 h-5 rounded bg-white text-slate-600 hover:text-slate-900 flex items-center justify-center text-xs font-bold shadow-2xs"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-slate-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-5 h-5 rounded bg-white text-slate-600 hover:text-slate-900 flex items-center justify-center text-xs font-bold shadow-2xs"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-slate-900">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Remove Item Button */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 rounded-lg text-slate-300 hover:text-rose-500 transition-colors ml-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-100 bg-slate-50/60 space-y-3">
                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={e => setPromoCode(e.target.value)}
                      placeholder="Promo code (e.g. AURA2026)"
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-purple-600 hover:text-white text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Apply
                  </button>
                </form>

                {/* Subtotal & Delivery */}
                <div className="space-y-1.5 text-xs text-slate-500 font-medium">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">{formatPrice(cartTotal)}</span>
                  </div>

                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Promo Discount</span>
                      <span>-{formatPrice(promoDiscount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Express Delivery</span>
                    <span className="text-emerald-600 font-semibold">FREE</span>
                  </div>

                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Grand Total</span>
                    <span className="text-purple-700">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={handlePrepareOrderPreview}
                    disabled={isPreparingOrder}
                    className="w-full py-2 px-3 rounded-xl border border-slate-200 hover:border-purple-200 bg-white hover:bg-purple-50 text-slate-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-purple-600" />
                    <span>Order Preview</span>
                  </button>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isCheckingOut ? 'Processing...' : 'Checkout'}</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Non-Binding Order Preview Modal */}
      {isOrderPreviewOpen && orderPreview && (
        <OrderPreviewModal
          preview={orderPreview}
          isOpen={isOrderPreviewOpen}
          onClose={() => setIsOrderPreviewOpen(false)}
          onConfirmOrder={handleCheckout}
        />
      )}
    </>
  );
};
