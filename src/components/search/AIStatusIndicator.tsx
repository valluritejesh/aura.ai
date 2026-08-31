import React from 'react';
import { Sparkles, Brain, Cpu, Search, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface AIStatusIndicatorProps {
  status?: 'idle' | 'analyzing' | 'intent_extracted' | 'searching' | 'ranking' | 'ready';
  loadingStep?: string;
  className?: string;
  isMinimal?: boolean;
}

export const AIStatusIndicator: React.FC<AIStatusIndicatorProps> = ({
  status = 'idle',
  loadingStep,
  className = '',
  isMinimal = false
}) => {
  if (status === 'idle' && !loadingStep) {
    return null;
  }

  if (isMinimal) {
    return (
      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-medium text-cyan-300 ${className}`}>
        <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
        <span>{loadingStep || 'AI Processing'}</span>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        className={`p-4 rounded-2xl glass-panel bg-gradient-to-r from-indigo-950/90 via-slate-900/90 to-cyan-950/90 border border-cyan-500/40 shadow-glow-cyan flex items-center justify-between gap-4 ${className}`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
                AURA Intent Engine
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <p className="text-sm font-medium text-slate-200 mt-0.5">
              {loadingStep || 'Interpreting natural language & traversing 1,000+ catalog nodes...'}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-950/50 px-3 py-1.5 rounded-lg border border-slate-800">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          <span>Semantic Graph Active</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
