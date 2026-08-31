import React from 'react';
import { Sparkles, X, Tag, DollarSign, CloudRain, Briefcase, Palette, Check } from 'lucide-react';
import { ShoppingIntent, IntentField } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

interface IntentPreviewProps {
  intent: ShoppingIntent | null;
  onRemoveConstraint?: (field: IntentField, value?: string) => void;
  formatPrice?: (price: number) => string;
  className?: string;
}

export const IntentPreview: React.FC<IntentPreviewProps> = ({
  intent,
  onRemoveConstraint,
  formatPrice = (p) => `₹${p.toLocaleString('en-IN')}`,
  className = ''
}) => {
  if (!intent) return null;

  const chips: { label: string; field: IntentField; value?: string; icon: React.ReactNode; color: string }[] = [];

  if (intent.category) {
    chips.push({
      label: `Category: ${intent.category}`,
      field: 'category',
      icon: <Tag className="w-3 h-3" />,
      color: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300'
    });
  }

  if (intent.subcategory) {
    chips.push({
      label: `Subcategory: ${intent.subcategory}`,
      field: 'subcategory',
      icon: <Tag className="w-3 h-3" />,
      color: 'border-purple-500/40 bg-purple-500/10 text-purple-300'
    });
  }

  if (intent.maxPrice !== null && intent.maxPrice !== undefined) {
    chips.push({
      label: `Budget: Under ${formatPrice(intent.maxPrice)}`,
      field: 'maxPrice',
      icon: <DollarSign className="w-3 h-3" />,
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
    });
  }

  (intent.color || []).forEach(col => {
    chips.push({
      label: `Color: ${col}`,
      field: 'color',
      value: col,
      icon: <Palette className="w-3 h-3" />,
      color: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300'
    });
  });

  (intent.occasion || []).forEach(occ => {
    chips.push({
      label: `Occasion: ${occ}`,
      field: 'occasion',
      value: occ,
      icon: <Briefcase className="w-3 h-3" />,
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300'
    });
  });

  (intent.requirements || []).forEach(req => {
    chips.push({
      label: req,
      field: 'requirements',
      value: req,
      icon: req.toLowerCase().includes('waterproof') ? <CloudRain className="w-3 h-3" /> : <Check className="w-3 h-3" />,
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300'
    });
  });

  if (chips.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mr-1">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Parsed Discovery Intent:</span>
      </div>

      <AnimatePresence>
        {chips.map((chip, idx) => (
          <motion.span
            key={`${chip.field}-${chip.value || idx}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-md transition-all ${chip.color}`}
          >
            {chip.icon}
            <span>{chip.label}</span>
            {onRemoveConstraint && (
              <button
                type="button"
                onClick={() => onRemoveConstraint(chip.field, chip.value)}
                className="hover:bg-white/10 rounded-full p-0.5 transition-colors focus:outline-none"
                title={`Remove ${chip.label}`}
              >
                <X className="w-3 h-3 opacity-70 hover:opacity-100" />
              </button>
            )}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
};
