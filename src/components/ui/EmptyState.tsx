import React from 'react';
import { Sparkles, RefreshCw, ShoppingBag } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
  suggestedQueries?: string[];
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No exact matches found',
  description = 'Try widening your budget, adjusting waterproof filters, or asking the AI Assistant to find close alternatives.',
  onReset,
  suggestedQueries = [
    'Waterproof linen blazer under 8000',
    'Coastal wedding shirts blue',
    'Travel duffel bag waterproof',
    'Merino wool blazer formal'
  ]
}) => {
  const { resetFilters, applyNaturalLanguageSearch } = useShop();

  const handleReset = onReset || resetFilters;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center max-w-lg mx-auto rounded-3xl glass-panel border border-slate-800/80 bg-slate-900/40 my-8">
      <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-5 shadow-glow-indigo">
        <Sparkles className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-slate-100 mb-2 font-display">{title}</h3>
      <p className="text-sm text-slate-400 mb-6 leading-relaxed">{description}</p>

      <div className="flex flex-wrap gap-2 justify-center mb-6 max-w-md">
        {suggestedQueries.map((q, idx) => (
          <button
            key={idx}
            onClick={() => applyNaturalLanguageSearch(q)}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-800/80 hover:bg-indigo-600/30 hover:border-indigo-500/50 border border-slate-700/60 text-slate-300 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-indigo-400" />
            {q}
          </button>
        ))}
      </div>

      <button
        onClick={handleReset}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition-all"
      >
        <RefreshCw className="w-4 h-4" />
        Reset All Filters
      </button>
    </div>
  );
};
