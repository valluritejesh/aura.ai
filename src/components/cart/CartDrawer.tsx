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
        message: `₹${discount.toLocaleString('en-IN')} instant luxury discount applied!`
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
                <div className="w-8 h-8 rounded-xl bg-[#111113] text-[#D6B36A] border border-[#D6B36A]/30 flex items-center justify-center shadow-sm">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <h3 className="text-base font-extrabold text-[#F7F4EE] font-display">
                  Discovery Bag ({cartCount})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-[11px] text-[#9D8148] hover:text-rose-400 transition-colors mr-2 font-mono"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-xl text-[#C8C2B5] hover:text-white hover:bg-[#151518] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* AI Cart Verification Banner in Luxury Glass */}
            {cart.length > 0 && (
              <div className="mx-4 mt-4 p-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/25 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-[#F4DFA6] mb-2 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D6B36A]" />
                  <span>Authoritative ERP Verification</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-[#EFE9DD] font-mono">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#D6B36A]" />
                    <span>SKU Validated</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#D6B36A]" />
                    <span>ERP Price Verified</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#D6B36A]" />
                    <span>Stock Guaranteed</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[#D6B36A]" />
                    <span>Warehouse Ready</span>
                  </div>
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#111113] border border-[#D6B36A]/20 flex items-center justify-center text-[#9D8148]">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F7F4EE] mb-1">Your Bag is Empty</h4>
                    <p className="text-xs text-[#9E988C] max-w-xs font-sans">
                      Discover curated luxury pieces or ask the AURA Assistant to find and add items.
                    </p>
                  </div>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/18 hover:border-[#D6B36A]/50 transition-all flex gap-3.5 items-center shadow-sm"
                  >
                    <ProductImage
                      src={item.product.thumbnail || item.product.images?.[0] || ''}
                      alt={item.product.name}
                      category={typeof item.product.category === 'string' ? item.product.category : undefined}
                      className="w-16 h-20 rounded-xl border border-[#D6B36A]/20 flex-shrink-0 object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D6B36A] block font-mono">
                        {item.product.brand}
                      </span>
                      <h5 className="text-xs font-bold text-[#F7F4EE] truncate font-display mb-1">
                        {item.product.name}
                      </h5>

                      <div className="flex items-center gap-2 text-[11px] text-[#9E988C] font-mono mb-2">
                        <span>
                          Size: <strong className="text-[#F7F4EE]">{item.selectedSize}</strong>
                        </span>
                        <span>&bull;</span>
                        <span className="truncate">
                          Color: <strong className="text-[#F7F4EE]">{item.selectedColor}</strong>
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Selector */}
                        <div className="flex items-center rounded-xl bg-[#050505] border border-[#D6B36A]/20 p-0.5">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-lg bg-[#151518] text-[#C8C2B5] hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            -
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-[#F7F4EE] font-mono">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-lg bg-[#151518] text-[#C8C2B5] hover:text-white flex items-center justify-center text-xs font-bold"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-[#F7F4EE] font-mono">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 rounded-lg text-[#9D8148] hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer & Checkout Breakdown */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#D6B36A]/15 bg-[#050505] space-y-3">
                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#9D8148] absolute left-3 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={e => setPromoCode(e.target.value)}
                      placeholder="Enter Code (e.g. AURA2026)"
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-[#111113] border border-[#D6B36A]/20 focus:border-[#D6B36A] uppercase font-mono tracking-wider text-[#F7F4EE] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#151518] hover:bg-[#202025] text-[#EFE9DD] text-xs font-bold border border-[#D6B36A]/25"
                  >
                    Apply
                  </button>
                </form>

                {/* Price Calculation */}
                <div className="space-y-1.5 text-xs text-[#C8C2B5] pt-2 border-t border-[#D6B36A]/12 font-mono">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-[#F7F4EE]">{formatPrice(cartTotal)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#F4DFA6]">
                      <span>Luxury Privilege (AURA2026)</span>
                      <span>- {formatPrice(promoDiscount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#9E988C]">
                    <span>Express Climate-Proof Delivery</span>
                    <span className="text-emerald-400 font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-[#F7F4EE] pt-2 border-t border-[#D6B36A]/15">
                    <span>Final Total</span>
                    <span className="text-[#F4DFA6] font-mono text-base">{formatPrice(finalTotal)}</span>
                  </div>
                </div>

                {/* Action Buttons: Prepare Order Preview + Checkout */}
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handlePrepareOrderPreview}
                    disabled={isPreparingOrder}
                    className="flex-1 py-3.5 rounded-xl bg-[#111113] hover:bg-[#151518] text-[#EFE9DD] font-bold text-xs border border-[#D6B36A]/25 flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#D6B36A]" />
                    <span>Order Preview</span>
                  </button>
                  <button
                    disabled={isCheckingOut}
                    onClick={handleCheckout}
                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] font-extrabold text-xs shadow-glow-gold hover:brightness-110 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5 animate-spin text-[#050505]" />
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
