import React from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, Check, Package, MapPin, Truck, AlertCircle, ShoppingBag } from 'lucide-react';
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
        className="relative w-full max-w-xl rounded-3xl glass-panel bg-slate-950/95 border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-100"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-glow-cyan">
            <div className="w-full h-full bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <Package className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white font-display">Order Preparation Preview</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                {orderPreview.orderPreviewId}
              </span>
            </div>
            <p className="text-xs text-slate-400">Authoritative ERP-verified itemization & fulfillment</p>
          </div>
        </div>

        {/* Non-binding notice */}
        <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 mb-5 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            {orderPreview.notice}
          </p>
        </div>

        {/* Itemized Line Items */}
        <div className="space-y-3 mb-6 max-h-56 overflow-y-auto pr-1">
          {orderPreview.items.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <h4 className="font-semibold text-slate-200 truncate">{item.name}</h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                  <span className="font-mono text-cyan-400">{item.sku}</span>
                  <span>·</span>
                  <span>{item.variant}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 mt-1">
                  <Truck className="w-3 h-3 text-emerald-400" />
                  <span>Ships from {item.warehouse}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-slate-400 text-[11px] block">{item.quantity}x @ {formatPrice(item.unitPrice)}</span>
                <span className="font-bold text-sm text-white font-display">{formatPrice(item.totalPrice)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Order Breakdown Calculation */}
        <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2 mb-6 text-xs text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Subtotal ({orderPreview.items.length} items)</span>
            <span>{formatPrice(orderPreview.pricing.subtotal)}</span>
          </div>
          {orderPreview.pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-400">
              <span>Promotional Discount</span>
              <span>-{formatPrice(orderPreview.pricing.discount)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-400">Delivery & Logistics</span>
            <span>{orderPreview.pricing.deliveryFee === 0 ? 'FREE Express' : formatPrice(orderPreview.pricing.deliveryFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Estimated Tax (18% GST)</span>
            <span>{formatPrice(orderPreview.pricing.estimatedTax)}</span>
          </div>
          <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-white font-display">
            <span>Grand Total</span>
            <span className="text-base text-cyan-400">{formatPrice(orderPreview.pricing.grandTotal)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-800 transition-all"
          >
            Modify Items
          </button>
          <button
            onClick={() => {
              addToast({
                type: 'success',
                title: 'Order Prepared',
                message: 'Your order preview is ready. Ready for secure payment gateway checkout.'
              });
              onClose();
            }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs font-bold shadow-glow-cyan flex items-center justify-center gap-2 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Confirm & Proceed ({formatPrice(orderPreview.pricing.grandTotal)})</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
