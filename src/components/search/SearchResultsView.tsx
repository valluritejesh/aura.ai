import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';
import { ProductGrid } from '../product/ProductGrid';
import { FilterSidebar } from './FilterSidebar';
import { ActiveFilterChips } from './ActiveFilterChips';
import {
  Sparkles,
  SlidersHorizontal,
  Search,
  Grid3X3,
  LayoutGrid,
  X,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Cpu
} from 'lucide-react';
import { SortOption } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchResultsView: React.FC = () => {
  const {
    filteredProducts,
    filters,
    setFilters,
    currentShoppingIntent,
    isUnderstandingIntent,
    intentLoadingStep,
    agentResponse,
    agentExecutionTrace,
    suggestedFollowUps,
    removeIntentConstraint,
    applyNaturalLanguageSearch,
    formatPrice
  } = useShop();

  const { triggerStarterPrompt } = useAI();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState<'3' | '4'>('3');
  const [refineInput, setRefineInput] = useState('');
  const [isTraceExpanded, setIsTraceExpanded] = useState(false);

  const handleRefineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (refineInput.trim()) {
      await applyNaturalLanguageSearch(refineInput.trim());
      setRefineInput('');
    }
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, sortOption: e.target.value as SortOption }));
  };

  // Extract chip tokens for interactive removal
  const intent = currentShoppingIntent;
  const hasIntentChips =
    intent &&
    (intent.category ||
      intent.subcategory ||
      intent.requirements.length > 0 ||
      intent.color.length > 0 ||
      intent.size.length > 0 ||
      intent.occasion.length > 0 ||
      intent.style.length > 0 ||
      intent.maxPrice !== null ||
      intent.brand.length > 0 ||
      intent.material.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* AI Processing Banner */}
      <AnimatePresence>
        {isUnderstandingIntent && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 mb-6 rounded-2xl glass-panel bg-indigo-950/90 border border-cyan-500/50 text-cyan-300 text-sm flex items-center justify-between shadow-glow-cyan"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-cyan-400 animate-spin" />
              <span className="font-semibold">{intentLoadingStep || 'Understanding your request...'}</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">Agentic State Machine</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Intent Understanding Card */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-slate-950 border border-indigo-500/40 shadow-2xl mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-cyan-300 text-xs font-semibold border border-indigo-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Agentic Shopping Discovery</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
              {filters.searchQuery ? (
                <>
                  Results for <span className="text-cyan-400 italic">"{filters.searchQuery}"</span>
                </>
              ) : (
                'Intelligent Catalog Discovery'
              )}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 text-right">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                Ranked Matches
              </span>
              <span className="text-lg font-black text-cyan-400 font-display">
                {filteredProducts.length} Verified Pieces
              </span>
            </div>
          </div>
        </div>

        {/* Agent Grounded Natural Response */}
        {agentResponse && (
          <div className="mb-4 p-4 rounded-2xl bg-slate-900/80 border border-indigo-500/30 text-xs text-slate-200 leading-relaxed whitespace-pre-line">
            {agentResponse}
          </div>
        )}

        {/* Suggested Follow-Ups */}
        {suggestedFollowUps && suggestedFollowUps.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2 items-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Suggestions:
            </span>
            {suggestedFollowUps.map(sug => (
              <button
                key={sug}
                onClick={() => applyNaturalLanguageSearch(sug)}
                className="px-3 py-1 rounded-xl bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-500/30 text-cyan-300 text-xs transition-all hover:scale-[1.02]"
              >
                ✦ {sug}
              </button>
            ))}
          </div>
        )}

        {/* Interactive "Here's what I understood" Section with Editable Chips */}
        {hasIntentChips && intent && (
          <div className="pt-4 border-t border-indigo-500/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                ✦ Here's what I understood (Click × to remove any constraint):
              </span>
              {intent.confidence && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 font-semibold">
                  {(intent.confidence * 100).toFixed(0)}% Confidence
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {/* Category Chip */}
              {intent.category && (
                <button
                  onClick={() => removeIntentConstraint('category')}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-rose-950/80 text-indigo-200 hover:text-rose-200 border border-indigo-500/40 hover:border-rose-500/50 transition-all font-medium"
                  title="Remove category constraint"
                >
                  <span>Category: <strong>{intent.category}</strong></span>
                  <X className="w-3.5 h-3.5 text-indigo-300 group-hover:text-rose-400" />
                </button>
              )}

              {/* Subcategory Chip */}
              {intent.subcategory && (
                <button
                  onClick={() => removeIntentConstraint('subcategory')}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-rose-950/80 text-indigo-200 hover:text-rose-200 border border-indigo-500/40 hover:border-rose-500/50 transition-all font-medium"
                  title="Remove subcategory constraint"
                >
                  <span>Type: <strong>{intent.subcategory}</strong></span>
                  <X className="w-3.5 h-3.5 text-indigo-300 group-hover:text-rose-400" />
                </button>
              )}

              {/* Waterproof Chip */}
              {(intent.requirements.includes('waterproof') || intent.features.includes('waterproof')) && (
                <button
                  onClick={() => removeIntentConstraint('requirements', 'waterproof')}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-900/60 hover:bg-rose-950/80 text-cyan-200 hover:text-rose-200 border border-cyan-500/40 hover:border-rose-500/50 transition-all font-medium"
                  title="Remove waterproof requirement"
                >
                  <span>💧 Spec: <strong>Waterproof</strong></span>
                  <X className="w-3.5 h-3.5 text-cyan-300 group-hover:text-rose-400" />
                </button>
              )}

              {/* Colors Chips */}
              {intent.color.map(col => (
                <button
                  key={col}
                  onClick={() => removeIntentConstraint('color', col)}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-rose-950/80 text-indigo-200 hover:text-rose-200 border border-indigo-500/40 hover:border-rose-500/50 transition-all font-medium capitalize"
                  title="Remove color constraint"
                >
                  <span>🎨 Color: <strong>{col}</strong></span>
                  <X className="w-3.5 h-3.5 text-indigo-300 group-hover:text-rose-400" />
                </button>
              ))}

              {/* Sizes Chips */}
              {intent.size.map(sz => (
                <button
                  key={sz}
                  onClick={() => removeIntentConstraint('size', sz)}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-rose-950/80 text-indigo-200 hover:text-rose-200 border border-indigo-500/40 hover:border-rose-500/50 transition-all font-medium uppercase"
                  title="Remove size constraint"
                >
                  <span>📏 Size: <strong>{sz}</strong></span>
                  <X className="w-3.5 h-3.5 text-indigo-300 group-hover:text-rose-400" />
                </button>
              ))}

              {/* Occasions Chips */}
              {intent.occasion.map(occ => (
                <button
                  key={occ}
                  onClick={() => removeIntentConstraint('occasion', occ)}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-rose-950/80 text-indigo-200 hover:text-rose-200 border border-indigo-500/40 hover:border-rose-500/50 transition-all font-medium capitalize"
                  title="Remove occasion constraint"
                >
                  <span>🏷️ Occasion: <strong>{occ}</strong></span>
                  <X className="w-3.5 h-3.5 text-indigo-300 group-hover:text-rose-400" />
                </button>
              ))}

              {/* Style Chips */}
              {intent.style.map(st => (
                <button
                  key={st}
                  onClick={() => removeIntentConstraint('style', st)}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/80 text-slate-200 hover:text-rose-200 border border-slate-700 hover:border-rose-500/50 transition-all font-medium capitalize"
                  title="Remove style constraint"
                >
                  <span>✨ Style: <strong>{st}</strong></span>
                  <X className="w-3.5 h-3.5 text-slate-400 group-hover:text-rose-400" />
                </button>
              ))}

              {/* Price Ceiling Chip */}
              {intent.maxPrice !== null && (
                <button
                  onClick={() => removeIntentConstraint('maxPrice')}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900/60 hover:bg-rose-950/80 text-emerald-200 hover:text-rose-200 border border-emerald-500/40 hover:border-rose-500/50 transition-all font-medium"
                  title="Remove price ceiling"
                >
                  <span>💰 Budget: <strong>≤ {formatPrice(intent.maxPrice)}</strong></span>
                  <X className="w-3.5 h-3.5 text-emerald-300 group-hover:text-rose-400" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Expandable Agent Activity Trace ("How I found these") */}
        {agentExecutionTrace && agentExecutionTrace.length > 0 && (
          <div className="mt-4 pt-4 border-t border-indigo-500/20">
            <button
              onClick={() => setIsTraceExpanded(!isTraceExpanded)}
              className="w-full flex items-center justify-between text-xs font-semibold text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                How I Found These (Agent Activity Trace)
              </span>
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <span>{agentExecutionTrace.length} Steps Traversed</span>
                {isTraceExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </div>
            </button>

            <AnimatePresence>
              {isTraceExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 space-y-1.5 overflow-hidden"
                >
                  {agentExecutionTrace.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px]"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-[10px]">
                          ✓
                        </span>
                        <span className="font-mono text-slate-200 font-semibold">{step.node}</span>
                        {step.details && (
                          <span className="text-slate-400 text-[10px] hidden sm:inline">
                            {JSON.stringify(step.details).slice(0, 50)}...
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-cyan-400 text-[10px]">{step.durationMs}ms</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Refine Search Bar */}
      <div className="mb-6">
        <form onSubmit={handleRefineSubmit} className="relative">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-4" />
            <input
              type="text"
              value={refineInput}
              onChange={e => setRefineInput(e.target.value)}
              placeholder="Refine your query (e.g. 'Show only blazers in navy blue under ₹7,000' or 'Remove waterproof requirement')..."
              className="w-full pl-11 pr-28 py-3 rounded-2xl glass-input text-xs sm:text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-2 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-glow-indigo"
            >
              Refine AI
            </button>
          </div>
        </form>
      </div>

      {/* Active Filter Chips */}
      <ActiveFilterChips />

      {/* Main Results Grid + Sidebar */}
      <div className="flex gap-8 items-start">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <FilterSidebar />
        </div>

        {/* Product Grid Area */}
        <div className="flex-1 min-w-0">
          {/* Controls Bar */}
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl glass-panel text-xs font-semibold text-slate-200"
            >
              <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">Sort by:</span>
              <select
                value={filters.sortOption}
                onChange={handleSortChange}
                aria-label="Sort product results"
                className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="ai_match">AI Best Match (Ranked)</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Top Customer Rating</option>
                <option value="popularity">Most Popular</option>
                <option value="newest">Newest Arrivals</option>
              </select>

              <div className="hidden sm:flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
                <button
                  onClick={() => setGridColumns('3')}
                  className={`p-1.5 rounded-lg transition-all ${
                    gridColumns === '3' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="3 Columns"
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridColumns('4')}
                  className={`p-1.5 rounded-lg transition-all ${
                    gridColumns === '4' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="4 Columns"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Product Grid Component */}
          <ProductGrid products={filteredProducts} columns={gridColumns} />
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#0B0F17] border-l border-slate-800 p-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <h3 className="text-lg font-bold text-white">Filter & Refine</h3>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterSidebar isMobileDrawer={true} onCloseMobile={() => setIsMobileFilterOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
