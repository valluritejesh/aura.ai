import React, { useState } from 'react';
import { Sparkles, ArrowRight, UserCheck } from 'lucide-react';
import { StyleProfileModal } from '../profile/StyleProfileModal';

export const AIInsightCard: React.FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <>
      <div className="p-6 sm:p-8 rounded-3xl glass-panel bg-gradient-to-br from-indigo-950/60 via-slate-900/90 to-slate-950 border border-indigo-500/40 shadow-2xl relative overflow-hidden my-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>AI Style Insight</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light">
              You seem to prefer clean, minimal styles with neutral colors and mid-range pricing.
            </p>
          </div>

          <button
            onClick={() => setIsProfileOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600/80 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-glow-indigo self-start sm:self-auto flex-shrink-0"
          >
            <span>View your style profile</span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-300" />
          </button>
        </div>
      </div>

      <StyleProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
    </>
  );
};
