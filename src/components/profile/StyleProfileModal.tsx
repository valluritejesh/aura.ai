import React from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, Trash2, Shield, Tag, TrendingUp, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface StyleProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StyleProfileModal: React.FC<StyleProfileModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, resetUserProfile, formatPrice } = useShop();

  if (!isOpen) return null;

  const topStyles = Object.entries(userProfile.preferredStyles || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const topCategories = Object.entries(userProfile.preferredCategories || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const topBrands = Object.entries(userProfile.preferredBrands || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const topColors = Object.entries(userProfile.preferredColors || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const hasHistory = userProfile.totalInteractions > 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg rounded-3xl glass-panel bg-slate-950/95 border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-100"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-0.5 shadow-glow-indigo">
            <div className="w-full h-full bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white font-display">User Taste Profile</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {hasHistory ? `${userProfile.totalInteractions} Interactions` : 'Cold Start'}
              </span>
            </div>
            <p className="text-xs text-slate-400">Autonomous taste preferences & shopping memory</p>
          </div>
        </div>

        {/* Profile Insights Summary */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-slate-900/40 border border-indigo-500/30 mb-6">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Learned Style & Price Affinity
            </div>
            {hasHistory && (
              <span className="text-emerald-400 font-mono text-[11px] normal-case">
                Avg: {formatPrice(userProfile.typicalPrice)}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {hasHistory
              ? `Your taste profile currently reflects affinity for ${topStyles.map(s => s[0]).join(', ') || 'curated'} aesthetics, ${topCategories.map(c => c[0]).join(', ') || 'editorial'} categories, and demonstrated price tier of ${formatPrice(userProfile.typicalPrice)}.`
              : 'As you browse, wishlist, and bag items, your style profile autonomously learns your aesthetic, colorway, and budget affinities.'}
          </p>
        </div>

        {/* Dynamic Affinity Signals */}
        {hasHistory ? (
          <div className="space-y-4 text-xs mb-6">
            {topStyles.length > 0 && (
              <div>
                <label className="block font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-indigo-400" />
                  Top Style Affinities
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {topStyles.map(([style, score]) => (
                    <span
                      key={style}
                      className="px-2.5 py-1 rounded-lg bg-indigo-950/60 border border-indigo-500/30 text-indigo-200 text-[11px] flex items-center gap-1"
                    >
                      <Check className="w-3 h-3 text-cyan-400" />
                      {style} <span className="text-slate-400 text-[10px]">({Math.round(score * 100)}%)</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {topBrands.length > 0 && (
              <div>
                <label className="block font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-indigo-400" />
                  Preferred Brands
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {topBrands.map(([brand, score]) => (
                    <span
                      key={brand}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-200 text-[11px]"
                    >
                      {brand} <span className="text-slate-400 text-[10px]">({Math.round(score * 100)}%)</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {topColors.length > 0 && (
              <div>
                <label className="block font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Color Preferences
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {topColors.map(([color, score]) => (
                    <span
                      key={color}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300 text-[11px] capitalize"
                    >
                      {color} <span className="text-slate-500 text-[10px]">({Math.round(score * 100)}%)</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-slate-400 text-xs mb-6">
            No behavioral interactions recorded yet. Search results will use 100% global ranking.
          </div>
        )}

        {/* Privacy Note */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/40 border border-slate-800/80 text-[11px] text-slate-400 mb-6">
          <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>Privacy Guaranteed: No private credentials or payment details are stored.</span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {hasHistory && (
            <button
              onClick={() => {
                resetUserProfile();
              }}
              className="py-3 px-4 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs font-semibold border border-rose-800/50 flex items-center gap-1.5 transition-all"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Taste Profile</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-glow-indigo transition-all text-center"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
