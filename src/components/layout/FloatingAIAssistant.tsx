import React, { useState } from 'react';
import { useAI } from '../../context/AIContext';
import { Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingAIAssistant: React.FC = () => {
  const { setIsAssistantOpen } = useAI();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Tooltip on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="absolute bottom-full right-0 mb-3 px-3.5 py-1.5 rounded-xl glass-panel bg-slate-950/95 border border-indigo-500/40 text-xs font-bold text-slate-100 shadow-2xl backdrop-blur-xl whitespace-nowrap pointer-events-none"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ask AI Shopping Assistant</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button with Pulse & Expansion */}
      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsAssistantOpen(true)}
        className="group relative flex items-center gap-3 px-4 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold text-xs shadow-glow-indigo border border-white/20 backdrop-blur-xl transition-all duration-300"
      >
        <div className="relative">
          <Sparkles className="w-5 h-5 text-cyan-200 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
        </div>

        <span className="font-display tracking-wide max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs">
          Ask AI Assistant
        </span>
      </motion.button>
    </div>
  );
};
