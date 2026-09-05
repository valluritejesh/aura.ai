import React from 'react';
import { Sparkles, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck, Zap, HeartHandshake, Compass } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';

interface AuraInsightPanelProps {
  className?: string;
}

export const AuraInsightPanel: React.FC<AuraInsightPanelProps> = ({
  className = ''
}) => {
  const { currentShoppingIntent, activeIntent, filters } = useShop();
  const { setIsAssistantOpen } = useAI();

  // Extract real intent values or sensible defaults from latest search
  const rawQuery =
    filters.searchQuery ||
    activeIntent?.rawQuery ||
    'Phone for my mom. Good camera, simple to use, under 25k.';

  const category =
    currentShoppingIntent?.category ||
    activeIntent?.category ||
    (filters.categories && filters.categories[0]) ||
    'Smartphones & Mobile';

  const maxPriceVal =
    currentShoppingIntent?.maxPrice ||
    activeIntent?.budget ||
    (filters.priceRange && filters.priceRange[1] < 100000 ? filters.priceRange[1] : 25000);

  const budget = maxPriceVal ? `Up to ₹${maxPriceVal.toLocaleString('en-IN')}` : 'Up to ₹25,000';

  const priorities: string[] = [];
  if (currentShoppingIntent?.requirements && currentShoppingIntent.requirements.length > 0) {
    priorities.push(...currentShoppingIntent.requirements);
  }
  if (activeIntent?.waterproof) priorities.push('Waterproof');
  if (priorities.length === 0) {
    priorities.push('Good camera', 'Easy to use', 'High durability');
  }

  const occasion =
    currentShoppingIntent?.occasion?.[0] ||
    activeIntent?.occasion ||
    (filters.occasions && filters.occasions[0]) ||
    'Family Gift / Daily Use';

  return (
    <aside className={`w-80 bg-white border-l border-slate-200/80 p-5 flex flex-col justify-between select-none h-screen sticky top-0 overflow-y-auto ${className}`}>
      
      {/* Top: AURA Insight Card */}
      <div className="space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-slate-900 tracking-tight">
              AURA Insight
            </h2>
          </div>
          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Live Analysis
          </span>
        </div>

        {/* User Query Bubble */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-700 leading-relaxed font-sans relative">
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Current Query
          </div>
          <p className="italic text-slate-800 font-medium line-clamp-3">
            "{rawQuery}"
          </p>
        </div>

        {/* What I Understood Section */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
            <span>Here's what I understood:</span>
          </div>

          <div className="space-y-2.5 text-xs bg-purple-50/40 p-3.5 rounded-xl border border-purple-100">
            {/* Category */}
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Category
              </span>
              <span className="font-semibold text-slate-900 mt-0.5">
                {category}
              </span>
            </div>

            {/* Budget */}
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Budget
              </span>
              <span className="font-semibold text-purple-700 mt-0.5">
                {budget}
              </span>
            </div>

            {/* Priority */}
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Priority
              </span>
              <div className="flex flex-wrap gap-1 mt-1">
                {priorities.slice(0, 3).map((p, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-white border border-purple-200/80 text-[10px] font-medium text-slate-700 shadow-2xs"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* For / Occasion */}
            <div className="flex flex-col">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                For / Occasion
              </span>
              <span className="font-semibold text-slate-900 mt-0.5">
                {occasion}
              </span>
            </div>
          </div>
        </div>

        {/* Action: View Full Conversation */}
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-purple-600" />
          <span>View full conversation</span>
          <ArrowRight className="w-3 h-3 ml-0.5" />
        </button>

      </div>

      {/* Bottom: Why AURA Card */}
      <div className="pt-5 border-t border-slate-100">
        <h3 className="text-xs font-bold text-slate-900 mb-3 tracking-tight">
          Why AURA?
        </h3>

        <ul className="space-y-2 text-xs text-slate-600">
          <li className="flex items-start gap-2">
            <Zap className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
            <span>Understands natural language</span>
          </li>
          <li className="flex items-start gap-2">
            <Compass className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
            <span>Considers your unique context</span>
          </li>
          <li className="flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
            <span>Finds the best-matched pieces</span>
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-600 flex-shrink-0 mt-0.5" />
            <span>Explains reasons behind every match</span>
          </li>
        </ul>
      </div>

    </aside>
  );
};
