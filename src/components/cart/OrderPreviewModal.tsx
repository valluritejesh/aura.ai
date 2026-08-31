import React from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, Package, Truck } from 'lucide-react';
import { OrderPreview } from '../../types/cart';
import { useShop } from '../../context/ShopContext';

interface OrderPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderPreview: OrderPreview | null;
}

export const OrderPreviewModal: React.FC<OrderPreviewModalProps> = ({
  isOpen,
  onClose,
  orderPreview
}) => {
  const { formatPrice, addToast } = useShop();

  if (!isOpen || !orderPreview) return null;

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
        className="relative w-full max-w-xl rounded-3xl bg-[#0B0B0D]/95 border border-[#D6B36A]/30 shadow-2xl p-6 sm:p-8 z-10 my-8 text-[#F7F4EE]"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#111113] hover:bg-[#1C1C22] text-[#C8C2B5] hover:text-white transition-all border border-[#D6B36A]/20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D6B36A] via-[#F4DFA6] to-[#EFE9DD] p-0.5 shadow-glow-gold">
            <div className="w-full h-full bg-[#050505] rounded-[14px] flex items-center justify-center">
              <Package className="w-6 h-6 text-[#F4DFA6]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-[#F7F4EE] font-display">Order Preparation Preview</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6B36A]/10 text-[#F4DFA6] border border-[#D6B36A]/30 font-mono">
                {orderPreview.orderPreviewId}
              </span>
            </div>
            <p className="text-xs text-[#9D8148]">Authoritative ERP-verified itemization & fulfillment</p>
          </div>
        </div>

        {/* Non-binding notice */}
        <div className="p-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/20 mb-5 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#D6B36A] flex-shrink-0 mt-0.5" />
          <p className="text-xs text-[#C8C2B5] leading-relaxed">
            {orderPreview.notice}
          </p>
        </div>

        {/* Itemized Line Items */}
        <div className="space-y-3 mb-6 max-h-56 overflow-y-auto pr-1">
          {orderPreview.items.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-[#111113] border border-[#D6B36A]/15 flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <h4 className="font-semibold text-[#F7F4EE] truncate font-display">{item.name}</h4>
                <div className="flex items-center gap-2 text-[11px] text-[#9D8148] font-mono mt-0.5">
                  <span className="text-[#F4DFA6]">{item.sku}</span>
                  <span>&bull;</span>
                  <span>{item.variant}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 mt-1 font-mono">
                  <Truck className="w-3 h-3 text-emerald-400" />
                  <span>Ships from {item.warehouse}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-[#9D8148] text-[11px] font-mono block">{item.quantity}x @ {formatPrice(item.unitPrice)}</span>
                <span className="font-extrabold text-sm text-[#F7F4EE] font-mono">{formatPrice(item.totalPrice)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Order Breakdown Calculation */}
        <div className="p-4 rounded-2xl bg-[#050505] border border-[#D6B36A]/20 space-y-2 mb-6 text-xs text-[#C8C2B5] font-mono">
          <div className="flex justify-between">
            <span className="text-[#9E988C]">Subtotal ({orderPreview.items.length} items)</span>
            <span className="text-[#F7F4EE]">{formatPrice(orderPreview.pricing.subtotal)}</span>
          </div>
          {orderPreview.pricing.discount > 0 && (
            <div className="flex justify-between text-[#F4DFA6]">
              <span>Luxury Privilege Discount</span>
              <span>-{formatPrice(orderPreview.pricing.discount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-[#9E988C]">Delivery & Logistics</span>
            <span>{orderPreview.pricing.deliveryFee === 0 ? 'FREE Express' : formatPrice(orderPreview.pricing.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#9E988C]">Estimated Tax (18% GST Component)</span>
            <span>{formatPrice(orderPreview.pricing.estimatedTax)}</span>
          </div>
          <div className="pt-2 border-t border-[#D6B36A]/15 flex justify-between text-sm font-extrabold text-[#F7F4EE] font-display">
            <span>Grand Total</span>
            <span className="text-base text-[#F4DFA6] font-mono">{formatPrice(orderPreview.pricing.grandTotal)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-[#111113] hover:bg-[#151518] text-[#C8C2B5] text-xs font-semibold border border-[#D6B36A]/20 transition-all"
          >
            Modify Items
          </button>
          <button
            onClick={() => {
              addToast({
                type: 'success',
                title: 'Order Prepared',
                message: 'Your order preview is verified. Ready for secure private concierge payment.'
              });
              onClose();
            }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] text-xs font-extrabold shadow-glow-gold hover:brightness-110 transition-all"
          >
            Proceed to Payment
          </button>
        </div>
      </motion.div>
    </div>
  );
};
