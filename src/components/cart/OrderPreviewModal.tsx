import React from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, Package, Truck } from 'lucide-react';
import { OrderPreview } from '../../types/cart';
import { useShop } from '../../context/ShopContext';

interface OrderPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  preview: OrderPreview | null;
  onConfirmOrder?: () => void;
}

export const OrderPreviewModal: React.FC<OrderPreviewModalProps> = ({
  isOpen,
  onClose,
  preview,
  onConfirmOrder
}) => {
  const { formatPrice } = useShop();

  if (!isOpen || !preview) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-900"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-900 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Order Preparation Preview</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                {preview.orderPreviewId}
              </span>
            </div>
            <p className="text-xs text-slate-500">Authoritative ERP-verified itemization & fulfillment</p>
          </div>
        </div>

        {/* Non-binding notice */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 mb-5 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 leading-relaxed">
            {preview.notice}
          </p>
        </div>

        {/* Itemized Line Items */}
        <div className="space-y-2.5 mb-6 max-h-56 overflow-y-auto pr-1">
          {preview.items.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between gap-3 text-xs shadow-2xs"
            >
              <div className="min-w-0">
                <h4 className="font-semibold text-slate-900 truncate">{item.name}</h4>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                  <span className="font-mono text-purple-600">{item.sku}</span>
                  <span>&bull;</span>
                  <span>{item.variant}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-700 font-medium mt-1">
                  <Truck className="w-3 h-3 text-emerald-600" />
                  <span>Ships from {item.warehouse}</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-slate-400 text-[11px] block">{item.quantity}x @ {formatPrice(item.unitPrice)}</span>
                <span className="font-bold text-sm text-slate-900">{formatPrice(item.totalPrice)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Order Breakdown Calculation */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs text-slate-600 mb-6">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-slate-900">{formatPrice(preview.pricing.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated GST</span>
            <span className="font-semibold text-slate-900">{formatPrice(preview.pricing.estimatedTax)}</span>
          </div>
          <div className="flex justify-between">
            <span>Express Delivery</span>
            <span className="text-emerald-700 font-semibold">{preview.pricing.deliveryFee === 0 ? 'FREE' : formatPrice(preview.pricing.deliveryFee)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
            <span>Estimated Grand Total</span>
            <span className="text-purple-700">{formatPrice(preview.pricing.grandTotal)}</span>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors"
          >
            Close Preview
          </button>
          {onConfirmOrder && (
            <button
              onClick={() => {
                onClose();
                onConfirmOrder();
              }}
              className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm"
            >
              Confirm & Place Order
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
